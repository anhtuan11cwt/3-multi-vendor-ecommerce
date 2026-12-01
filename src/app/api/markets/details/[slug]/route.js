import { NextResponse } from "next/server";
import db from "@/lib/db";

// Lấy chi tiết chợ theo slug (route [id] vẫn giữ nguyên cho CRUD/xóa)
export async function GET(_request, { params }) {
  try {
    const { slug } = await params;

    const market = await db.market.findUnique({
      where: { slug },
    });

    if (!market) {
      return NextResponse.json(
        {
          message: "Không tìm thấy chợ",
          status: 404,
        },
        { status: 404 },
      );
    }

    return NextResponse.json(market);
  } catch (error) {
    return NextResponse.json(
      {
        error: error.message,
        message: "Không thể lấy chợ",
        status: 500,
      },
      { status: 500 },
    );
  }
}
