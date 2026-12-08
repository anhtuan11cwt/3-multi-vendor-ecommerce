import { NextResponse } from "next/server";
import db from "@/lib/db";

// Danh mục đang có ít nhất 1 bài viết — dùng cho chips lọc trang /blogs
// (Endpoint /api/categories kèm toàn bộ products nên quá nặng cho việc này)
export async function GET() {
  try {
    const categories = await db.category.findMany({
      orderBy: { title: "asc" },
      select: {
        _count: { select: { trainings: true } },
        id: true,
        slug: true,
        title: true,
      },
      where: { trainings: { some: {} } },
    });

    return NextResponse.json(categories);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
