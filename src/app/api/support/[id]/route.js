import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import db from "@/lib/db";
import { ticketStatusSchema } from "@/lib/validations/support";

const OBJECT_ID_REGEX = /^[0-9a-fA-F]{24}$/;

// Tải yêu cầu hỗ trợ + kiểm tra quyền: chủ yêu cầu hoặc quản trị viên
async function loadAuthorizedTicket(id, session) {
  const ticket = await db.supportTicket.findUnique({
    include: {
      messages: { orderBy: { createdAt: "asc" } },
      user: { select: { email: true, name: true } },
    },
    where: { id },
  });

  if (!ticket) return null;

  const isOwner = ticket.userId === session.user.id;
  const isAdmin = session.user.role === "ADMIN";
  if (!isOwner && !isAdmin) return null;

  return ticket;
}

// Chi tiết yêu cầu hỗ trợ: toàn bộ tin nhắn theo thứ tự thời gian
export async function GET(_request, { params }) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { message: "Vui lòng đăng nhập", status: 401 },
        { status: 401 },
      );
    }

    const { id } = await params;

    if (!OBJECT_ID_REGEX.test(id)) {
      return NextResponse.json(
        { message: "Không tìm thấy yêu cầu hỗ trợ", status: 404 },
        { status: 404 },
      );
    }

    const ticket = await loadAuthorizedTicket(id, session);

    if (!ticket) {
      return NextResponse.json(
        { message: "Không tìm thấy yêu cầu hỗ trợ", status: 404 },
        { status: 404 },
      );
    }

    return NextResponse.json({ data: ticket });
  } catch (error) {
    console.log("Lỗi lấy chi tiết yêu cầu hỗ trợ:", error);
    return NextResponse.json(
      {
        error: error.message,
        message: "Không thể lấy chi tiết yêu cầu hỗ trợ",
        status: 500,
      },
      { status: 500 },
    );
  }
}

// Đóng / mở yêu cầu hỗ trợ (chủ yêu cầu hoặc quản trị viên)
export async function PATCH(request, { params }) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { message: "Vui lòng đăng nhập", status: 401 },
        { status: 401 },
      );
    }

    const { id } = await params;

    if (!OBJECT_ID_REGEX.test(id)) {
      return NextResponse.json(
        { message: "Không tìm thấy yêu cầu hỗ trợ", status: 404 },
        { status: 404 },
      );
    }

    const ticket = await loadAuthorizedTicket(id, session);

    if (!ticket) {
      return NextResponse.json(
        { message: "Không tìm thấy yêu cầu hỗ trợ", status: 404 },
        { status: 404 },
      );
    }

    const body = await request.json();
    const parsed = ticketStatusSchema.safeParse(body);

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

    const updated = await db.supportTicket.update({
      data: { status: parsed.data.status },
      where: { id },
    });

    return NextResponse.json({
      data: updated,
      message:
        parsed.data.status === "CLOSED"
          ? "Đã đóng yêu cầu hỗ trợ"
          : "Đã mở lại yêu cầu hỗ trợ",
    });
  } catch (error) {
    console.log("Lỗi cập nhật yêu cầu hỗ trợ:", error);
    return NextResponse.json(
      {
        error: error.message,
        message: "Không thể cập nhật yêu cầu hỗ trợ",
        status: 500,
      },
      { status: 500 },
    );
  }
}
