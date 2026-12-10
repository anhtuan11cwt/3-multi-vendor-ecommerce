import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import db from "@/lib/db";
import { getStripe } from "@/lib/stripe";
import { orderApiSchema } from "@/lib/validations/checkout";

const ORDER_NUMBER_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

function generateOrderNumber(length = 8) {
  let result = "";
  for (let i = 0; i < length; i++) {
    result += ORDER_NUMBER_CHARS.charAt(
      Math.floor(Math.random() * ORDER_NUMBER_CHARS.length),
    );
  }
  return result;
}

/**
 * Xác định vendorId (User ID của farmer) cho từng sản phẩm trong đơn hàng.
 * - Ưu tiên vendorId gửi từ giỏ hàng.
 * - Với giỏ hàng cũ chưa có vendorId: tra product -> farmer -> userId.
 * Trả về Map<productId, vendorId>. Nếu không tra được -> throw (rollback toàn transaction).
 */
async function resolveVendorIds(tx, items) {
  const vendorIdByProductId = new Map();
  const missingProductIds = [];

  for (const item of items) {
    if (item.vendorId) {
      vendorIdByProductId.set(String(item.id), item.vendorId);
    } else {
      missingProductIds.push(String(item.id));
    }
  }

  if (missingProductIds.length === 0) {
    return vendorIdByProductId;
  }

  const products = await tx.product.findMany({
    select: { farmer: { select: { userId: true } }, id: true },
    where: { id: { in: missingProductIds } },
  });

  for (const product of products) {
    if (product.farmer?.userId) {
      vendorIdByProductId.set(String(product.id), product.farmer.userId);
    }
  }

  return vendorIdByProductId;
}

export async function POST(request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        {
          message: "Vui lòng đăng nhập để tạo đơn hàng",
          status: 401,
        },
        { status: 401 },
      );
    }

    const userId = session.user.id;

    const body = await request.json();
    const parsed = orderApiSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          errors: parsed.error.flatten().fieldErrors,
          message: "Dữ liệu đơn hàng không hợp lệ",
          status: 400,
        },
        { status: 400 },
      );
    }

    const {
      items,
      subtotal: _clientSubtotal,
      shippingCost,
      total: _clientTotal,
      ...customerInfo
    } = parsed.data;

    // Tính lại giá từ DB theo productId — không tin giá client gửi
    // (chống gửi giá sai; giá thực = salePrice || productPrice như giỏ hàng).
    const productIds = [...new Set(items.map((item) => String(item.id)))];
    const products = await db.product.findMany({
      select: { id: true, productPrice: true, salePrice: true },
      where: { id: { in: productIds } },
    });
    const priceByProductId = new Map(
      products.map((product) => [
        String(product.id),
        Number(product.salePrice || product.productPrice),
      ]),
    );

    const missingItems = items.filter(
      (item) => !priceByProductId.has(String(item.id)),
    );

    if (missingItems.length > 0) {
      return NextResponse.json(
        {
          message: `Sản phẩm không còn tồn tại: ${missingItems
            .map((item) => item.title)
            .join(", ")}`,
          status: 400,
        },
        { status: 400 },
      );
    }

    const pricedItems = items.map((item) => ({
      ...item,
      price: priceByProductId.get(String(item.id)),
    }));

    const shippingCostValue = Number(shippingCost);
    const subtotal = pricedItems.reduce(
      (sum, item) => sum + item.price * Number(item.quantity),
      0,
    );
    const total = subtotal + shippingCostValue;

    // Gộp toàn bộ thao tác ghi vào một transaction nguyên tử:
    // nếu bất kỳ bước nào lỗi thì toàn bộ được rollback (không còn đơn hàng thiếu chi tiết).
    const result = await db.$transaction(async (tx) => {
      const newOrder = await tx.order.create({
        data: {
          ...customerInfo,
          orderNumber: generateOrderNumber(8),
          province: customerInfo.province ?? "",
          shippingCost: shippingCostValue,
          subtotal,
          total,
          userId,
          ward: customerInfo.ward ?? "",
        },
      });

      const vendorIdByProductId = await resolveVendorIds(tx, pricedItems);

      for (const item of pricedItems) {
        if (!vendorIdByProductId.has(String(item.id))) {
          throw new Error(
            `Không xác định được nhà cung cấp cho sản phẩm "${item.title}"`,
          );
        }
      }

      await tx.orderItem.createMany({
        data: pricedItems.map((item) => ({
          imageUrl: item.imageUrl ?? null,
          orderId: newOrder.id,
          price: item.price,
          productId: item.id,
          quantity: Number(item.quantity),
          title: item.title,
          vendorId: vendorIdByProductId.get(String(item.id)),
        })),
      });

      const createdOrderItems = await tx.orderItem.findMany({
        orderBy: { createdAt: "asc" },
        where: { orderId: newOrder.id },
      });

      // Tạo một bản ghi Sale cho từng sản phẩm (mỗi vendor tự có doanh số riêng)
      const sales = await Promise.all(
        pricedItems.map((item) =>
          tx.sale.create({
            data: {
              orderId: newOrder.id,
              productId: item.id,
              productImage: item.imageUrl ?? null,
              productPrice: item.price,
              productQuantity: Number(item.quantity),
              productTitle: item.title,
              total: item.price * Number(item.quantity),
              vendorId: vendorIdByProductId.get(String(item.id)),
            },
          }),
        ),
      );

      return { createdOrderItems, newOrder, sales };
    });

    console.log("Đơn hàng đã tạo:", result.newOrder);
    console.log("Chi tiết sản phẩm:", result.createdOrderItems);
    console.log("Doanh số đã tạo:", result.sales);

    // Thanh toán online: tạo Stripe Checkout Session rồi redirect client tới
    // trang checkout của Stripe (dự án học tập — không webhook, xác nhận
    // thanh toán bằng cách retrieve session khi khách quay về trang xác nhận).
    let checkoutUrl = null;

    if (customerInfo.paymentMethod === "credit-card") {
      const stripe = getStripe();
      const baseUrl =
        process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

      const lineItems = pricedItems.map((item) => ({
        price_data: {
          currency: "vnd",
          product_data: { name: item.title ?? "Sản phẩm" },
          // VND là zero-decimal trên Stripe: amount = số đồng nguyên
          unit_amount: Math.round(item.price),
        },
        quantity: Number(item.quantity),
      }));

      if (shippingCostValue > 0) {
        lineItems.push({
          price_data: {
            currency: "vnd",
            product_data: { name: "Phí vận chuyển" },
            unit_amount: Math.round(shippingCostValue),
          },
          quantity: 1,
        });
      }

      const checkoutSession = await stripe.checkout.sessions.create({
        cancel_url: `${baseUrl}/checkout?payment=cancelled`,
        customer_email: customerInfo.email,
        line_items: lineItems,
        metadata: {
          orderId: result.newOrder.id,
          orderNumber: result.newOrder.orderNumber ?? "",
        },
        mode: "payment",
        // payment_method_types đã bị Stripe gỡ (changelog 09/30/2026) —
        // mặc định dùng các phương thức cấu hình trong Dashboard (card)
        success_url: `${baseUrl}/order-confirmation/${result.newOrder.id}?session_id={CHECKOUT_SESSION_ID}`,
      });

      await db.order.update({
        data: { stripeSessionId: checkoutSession.id },
        where: { id: result.newOrder.id },
      });

      checkoutUrl = checkoutSession.url;
    }

    return NextResponse.json(
      {
        data: result.newOrder,
        message: "Tạo đơn hàng thành công",
        orderItems: result.createdOrderItems,
        sales: result.sales,
        status: 200,
        url: checkoutUrl,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Lỗi tạo đơn hàng:", error);
    return NextResponse.json(
      {
        error: error.message,
        message: "Xử lý đơn hàng thất bại",
        status: 500,
      },
      { status: 500 },
    );
  }
}

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        {
          message: "Vui lòng đăng nhập để xem đơn hàng",
          status: 401,
        },
        { status: 401 },
      );
    }

    const orders = await db.order.findMany({
      include: { orderItems: true },
      orderBy: { createdAt: "desc" },
      where: { userId: session.user.id },
    });

    return NextResponse.json(
      {
        data: orders,
        message: "Lấy danh sách đơn hàng thành công",
        status: 200,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Lỗi lấy danh sách đơn hàng:", error);
    return NextResponse.json(
      {
        error: error.message,
        message: "Lấy danh sách đơn hàng thất bại",
        status: 500,
      },
      { status: 500 },
    );
  }
}
