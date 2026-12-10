import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import db from "@/lib/db";
import { ticketReplySchema } from "@/lib/validations/support";

const OBJECT_ID_REGEX = /^[0-9a-fA-F]{24}$/;

/**
 * Thêm tin nhắn vào yêu cầu hỗ trợ (trả lời):
 * - Quản trị viên trả lời → yêu cầu chuyển ANSWERED (chờ nông dân phản hồi)
 * - Nông dân trả lời → yêu cầu chuyển OPEN (chờ quản trị viên)
 * - Yêu cầu CLOSED giữ nguyên trạng thái (mở lại phải dùng PATCH)
 */
export async function POST(request, { params }) {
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

    const ticket = await db.supportTicket.findUnique({
      where: { id },
    });

    if (!ticket) {
      return NextResponse.json(
        { message: "Không tìm thấy yêu cầu hỗ trợ", status: 404 },
        { status: 404 },
      );
    }

    const isOwner = ticket.userId === session.user.id;
    const isAdmin = session.user.role === "ADMIN";

    if (!isOwner && !isAdmin) {
      return NextResponse.json(
        { message: "Không tìm thấy yêu cầu hỗ trợ", status: 404 },
        { status: 404 },
      );
    }

    const body = await request.json();
    const parsed = ticketReplySchema.safeParse(body);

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

    const message = await db.$transaction(async (tx) => {
      const created = await tx.supportMessage.create({
        data: {
          content: parsed.data.content,
          senderId: session.user.id,
          senderName:
            session.user.name || (isAdmin ? "Quản trị viên" : "Nông dân"),
          senderRole: session.user.role,
          ticketId: ticket.id,
        },
      });

      // Đánh dấu đã trả lời / chờ trả lời — trừ khi yêu cầu đang đóng
      if (ticket.status !== "CLOSED") {
        await tx.supportTicket.update({
          data: { status: isAdmin ? "ANSWERED" : "OPEN" },
          where: { id: ticket.id },
        });
      }

      return created;
    });

    console.log("Đã thêm tin nhắn vào yêu cầu:", message.id);

    return NextResponse.json(
      {
        data: message,
        message: "Gửi tin nhắn thành công",
        status: 201,
      },
      { status: 201 },
    );
  } catch (error) {
    console.log("Lỗi gửi tin nhắn yêu cầu hỗ trợ:", error);
    return NextResponse.json(
      {
        error: error.message,
        message: "Không thể gửi tin nhắn",
        status: 500,
      },
      { status: 500 },
    );
  }
}
