import { Suspense } from "react";
import PageBreadcrumb from "@/components/front-end/Breadcrumb";
import Breadcrumb from "./breadcrumb";
import FilteredProducts from "./filtered-products";
import Filters from "./filters";
import Sorting from "./sorting";

export const PAGE_SIZE = 3;

export default function Filter({
  category,
  label = "Sản phẩm",
  products,
  searchQuery,
  currentPage = 1,
}) {
  const title = category?.title ?? label;
  const slug = category?.slug ?? null;
  // Danh sách đã lọc đầy đủ (chưa cắt theo trang) → dùng để đếm tổng
  const list = Array.isArray(products)
    ? products
    : Array.isArray(category?.products)
      ? category.products
      : [];

  const totalProductCount = list.length;
  const totalPages = Math.max(1, Math.ceil(totalProductCount / PAGE_SIZE));
  const page = Math.min(Math.max(1, currentPage), totalPages);

  const startRange = totalProductCount === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;
  const endRange = Math.min(page * PAGE_SIZE, totalProductCount);
  const resultInfo =
    totalProductCount === 0
      ? null
      : `Hiển thị ${startRange}–${endRange} / ${totalProductCount} kết quả`;

  return (
    <div className="space-y-3 min-[400px]:space-y-4 min-[640px]:space-y-6">
      {slug ? (
        <PageBreadcrumb items={{ [slug]: title }} />
      ) : (
        <Breadcrumb label={title} />
      )}

      <Suspense
        fallback={
          <div className="h-12 rounded-lg bg-white min-[400px]:h-14 dark:bg-slate-900" />
        }
      >
        <Sorting label={title} resultInfo={resultInfo} slug={slug} />
      </Suspense>

      <div className="grid grid-cols-12 gap-2 sm:gap-4 min-[400px]:gap-3">
        <aside className="col-span-12 md:col-span-3 min-[400px]:col-span-12">
          <Suspense
            fallback={
              <div className="h-32 rounded-lg bg-white min-[400px]:h-40 dark:bg-slate-900" />
            }
          >
            <Filters slug={slug} />
          </Suspense>
        </aside>
        <section className="col-span-12 md:col-span-9 min-[400px]:col-span-12">
          <FilteredProducts
            currentPage={page}
            pageSize={PAGE_SIZE}
            products={list}
            searchQuery={searchQuery}
            totalProductCount={totalProductCount}
          />
        </section>
      </div>
    </div>
  );
}
