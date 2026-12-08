import { NextResponse } from "next/server";
import db from "@/lib/db";

export async function GET(_request, { params }) {
  try {
    const { slug } = await params;
    const training = await db.training.findUnique({
      include: { category: { select: { id: true, slug: true, title: true } } },
      where: { slug },
    });

    if (!training) {
      return NextResponse.json(
        {
          message: "Không tìm thấy bài đào tạo",
          status: 404,
        },
        { status: 404 },
      );
    }

    return NextResponse.json(training);
  } catch (error) {
    return NextResponse.json(
      {
        error: error.message,
        message: "Không thể lấy bài đào tạo",
        status: 500,
      },
      { status: 500 },
    );
  }
}
