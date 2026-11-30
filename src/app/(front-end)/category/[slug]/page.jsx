import { notFound } from "next/navigation";
import Filter, { PAGE_SIZE } from "@/components/front-end/filters/filter";
import { getData } from "@/lib/getData";

export default async function CategoryPage({ params, searchParams }) {
  const { slug } = await params;
  const { sort, min, max, page } = await searchParams;

  const requestedPage = Number.parseInt(page, 10) || 1;

  const category = await getData(`categories/filter/${slug}`);

  if (!category?.id) {
    notFound();
  }

  // Ghép tham số một cách tích lũy để không tham số nào bị ghi đè
  const query = new URLSearchParams();
  if (sort) query.set("sort", sort);
  if (min) query.set("min", min);
  if (max) query.set("max", max);
  query.set("page", String(requestedPage));
  query.set("pageSize", String(PAGE_SIZE));

  const data = await getData(`products?catId=${category.id}&${query}`);

  const items = Array.isArray(data?.items) ? data.items : [];
  const total = Number.isFinite(data?.total) ? data.total : items.length;
  // API tự động giới hạn về trang hợp lệ khi page vượt quá tổng số trang
  const currentPage = Number.isFinite(data?.page) ? data.page : requestedPage;

  return (
    <div>
      <h1 className="sr-only">{category.title}</h1>
      <Filter
        category={category}
        currentPage={currentPage}
        label={category.title}
        products={items}
        totalProductCount={total}
      />
    </div>
  );
}
