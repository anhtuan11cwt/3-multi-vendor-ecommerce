import { NextResponse } from "next/server";
import db from "@/lib/db";
import { trainingApiSchema } from "@/lib/validations/training";

const DEFAULT_PAGE_SIZE = 6;

export async function GET(request) {
  try {
    const { searchParams } = request.nextUrl;
    const catId = searchParams.get("catId");
    const searchTerm = searchParams.get("search");

    // Phân trang thống nhất cho mọi trường hợp truy vấn
    const requestedPage = Math.max(
      1,
      Number.parseInt(searchParams.get("page"), 10) || 1,
    );
    const pageSize = Math.max(
      1,
      Number.parseInt(searchParams.get("pageSize"), 10) || DEFAULT_PAGE_SIZE,
    );

    const where = {};
    if (catId) where.categoryId = catId;
    if (searchTerm) {
      // Tìm theo tiêu đề, không phân biệt chữ hoa / chữ thường
      where.title = {
        contains: searchTerm,
        mode: "insensitive",
      };
    }

    const total = await db.training.count({ where });

    // API tự động giới hạn về trang hợp lệ khi page vượt quá tổng số trang
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    const page = Math.min(requestedPage, totalPages);

    const items = await db.training.findMany({
      include: { category: { select: { id: true, slug: true, title: true } } },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * pageSize,
      take: pageSize,
      where,
    });

    return NextResponse.json({ items, page, pageSize, total });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const parsed = trainingApiSchema.safeParse(body);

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

    let { title, slug, isActive, imageUrl, description, content, categoryId } =
      parsed.data;

    let existingTraining = await db.training.findUnique({
      where: { slug },
    });

    let counter = 1;
    const baseSlug = slug;
    while (existingTraining) {
      slug = `${baseSlug}-${counter}`;
      existingTraining = await db.training.findUnique({
        where: { slug },
      });
      counter++;
    }

    const newTraining = await db.training.create({
      data: {
        categoryId: categoryId || null,
        content: content || null,
        description: description || null,
        imageUrl: imageUrl || null,
        isActive,
        slug,
        title,
      },
    });

    console.log("Đã tạo bài đào tạo:", newTraining);

    return NextResponse.json(newTraining, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      {
        error: error.message,
        message: "Tạo bài đào tạo thất bại",
        status: 500,
      },
      { status: 500 },
    );
  }
}
