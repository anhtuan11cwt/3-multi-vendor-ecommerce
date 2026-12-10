import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import db from "@/lib/db";
import { ticketCreateSchema } from "@/lib/validations/support";

// Danh sách yêu cầu hỗ trợ: nông dân thấy của mình, quản trị viên thấy toàn bộ
export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { message: "Vui lòng đăng nhập", status: 401 },
        { status: 401 },
      );
    }

    const isAdmin = session.user.role === "ADMIN";

    const tickets = await db.supportTicket.findMany({
      include: {
        _count: { select: { messages: true } },
        user: { select: { email: true, name: true } },
      },
      orderBy: { updatedAt: "desc" },
      where: isAdmin ? {} : { userId: session.user.id },
    });

    return NextResponse.json({
      data: tickets,
      message: "Lấy danh sách yêu cầu hỗ trợ thành công",
    });
  } catch (error) {
    console.log("Lỗi lấy danh sách yêu cầu hỗ trợ:", error);
    return NextResponse.json(
      {
        error: error.message,
        message: "Không thể lấy danh sách yêu cầu hỗ trợ",
        status: 500,
      },
      { status: 500 },
    );
  }
}

// Nông dân tạo yêu cầu mới (kèm tin nhắn đầu tiên)
export async function POST(request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { message: "Vui lòng đăng nhập", status: 401 },
        { status: 401 },
      );
    }

    if (session.user.role !== "FARMER") {
      return NextResponse.json(
        { message: "Chỉ nông dân mới được gửi yêu cầu hỗ trợ", status: 403 },
        { status: 403 },
      );
    }

    const body = await request.json();
    const parsed = ticketCreateSchema.safeParse(body);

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

    const { message, subject } = parsed.data;

    // Yêu cầu hỗ trợ + tin nhắn đầu tiên ghi trong cùng một giao dịch
    const ticket = await db.$transaction(async (tx) => {
      const created = await tx.supportTicket.create({
        data: {
          subject,
          userId: session.user.id,
        },
      });

      await tx.supportMessage.create({
        data: {
          content: message,
          senderId: session.user.id,
          senderName: session.user.name || "Nông dân",
          senderRole: session.user.role,
          ticketId: created.id,
        },
      });

      return created;
    });

    console.log("Đã tạo yêu cầu hỗ trợ:", ticket.id);

    return NextResponse.json(
      {
        data: ticket,
        message: "Gửi yêu cầu hỗ trợ thành công",
        status: 201,
      },
      { status: 201 },
    );
  } catch (error) {
    console.log("Lỗi tạo yêu cầu hỗ trợ:", error);
    return NextResponse.json(
      {
        error: error.message,
        message: "Không thể gửi yêu cầu hỗ trợ",
        status: 500,
      },
      { status: 500 },
    );
  }
}
