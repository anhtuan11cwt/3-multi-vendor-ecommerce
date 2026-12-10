import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import db from "@/lib/db";
import { withdrawalReviewSchema } from "@/lib/validations/wallet";

const OBJECT_ID_REGEX = /^[0-9a-fA-F]{24}$/;

// Quản trị viên duyệt / từ chối yêu cầu rút tiền
export async function PATCH(request, { params }) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { message: "Vui lòng đăng nhập", status: 401 },
        { status: 401 },
      );
    }

    if (session.user.role !== "ADMIN") {
      return NextResponse.json(
        { message: "Chỉ quản trị viên mới được duyệt rút tiền", status: 403 },
        { status: 403 },
      );
    }

    const { id } = await params;

    if (!OBJECT_ID_REGEX.test(id)) {
      return NextResponse.json(
        { message: "Không tìm thấy yêu cầu rút tiền", status: 404 },
        { status: 404 },
      );
    }

    const body = await request.json();
    const parsed = withdrawalReviewSchema.safeParse(body);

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

    const existing = await db.withdrawalRequest.findUnique({
      where: { id },
    });

    if (!existing) {
      return NextResponse.json(
        { message: "Không tìm thấy yêu cầu rút tiền", status: 404 },
        { status: 404 },
      );
    }

    if (existing.status !== "PENDING") {
      return NextResponse.json(
        {
          message: "Yêu cầu này đã được xử lý trước đó",
          status: 409,
        },
        { status: 409 },
      );
    }

    const updated = await db.withdrawalRequest.update({
      data: {
        note: parsed.data.note || existing.note,
        status: parsed.data.status,
      },
      where: { id },
    });

    console.log("Đã xử lý yêu cầu rút tiền:", updated.id, updated.status);

    return NextResponse.json({
      data: updated,
      message:
        parsed.data.status === "APPROVED"
          ? "Đã phê duyệt yêu cầu rút tiền"
          : "Đã từ chối yêu cầu rút tiền",
    });
  } catch (error) {
    console.log("Lỗi xử lý yêu cầu rút tiền:", error);
    return NextResponse.json(
      {
        error: error.message,
        message: "Không thể xử lý yêu cầu rút tiền",
        status: 500,
      },
      { status: 500 },
    );
  }
}
