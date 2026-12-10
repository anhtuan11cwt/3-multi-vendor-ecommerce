import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import db from "@/lib/db";
import { withdrawalSchema } from "@/lib/validations/wallet";
import { computeFarmerWallet } from "@/lib/wallet";

// Nông dân gửi yêu cầu rút tiền — số khả dụng đã trừ các yêu cầu
// đang PENDING nên không thể rút trùng.
export async function POST(request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { message: "Vui lòng đăng nhập để rút tiền", status: 401 },
        { status: 401 },
      );
    }

    if (session.user.role !== "FARMER") {
      return NextResponse.json(
        { message: "Chỉ nông dân mới được rút tiền", status: 403 },
        { status: 403 },
      );
    }

    const body = await request.json();
    const parsed = withdrawalSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          errors: parsed.error.flatten().fieldErrors,
          message: "Dữ liệu không hợp lệ",
          status: 400,
        },
        { status: 400 },
      );
    }

    const amount = Math.round(parsed.data.amount * 100) / 100;
    const wallet = await computeFarmerWallet(session.user.id);

    if (amount > wallet.availableBalance) {
      return NextResponse.json(
        {
          message: `Số tiền vượt quá số dư khả dụng (${wallet.availableBalance.toLocaleString("vi-VN")}đ)`,
          status: 400,
        },
        { status: 400 },
      );
    }

    const withdrawal = await db.withdrawalRequest.create({
      data: {
        amount,
        note: parsed.data.note || null,
        userId: session.user.id,
      },
    });

    console.log("Đã tạo yêu cầu rút tiền:", withdrawal.id);

    return NextResponse.json(
      {
        data: withdrawal,
        message: "Gửi yêu cầu rút tiền thành công",
        status: 201,
      },
      { status: 201 },
    );
  } catch (error) {
    console.log("Lỗi tạo yêu cầu rút tiền:", error);
    return NextResponse.json(
      {
        error: error.message,
        message: "Không thể gửi yêu cầu rút tiền",
        status: 500,
      },
      { status: 500 },
    );
  }
}
