import { Suspense } from "react";
import BlogFilters from "@/components/front-end/BlogFilters";
import Breadcrumb from "@/components/front-end/Breadcrumb";
import CommunityTrainings from "@/components/front-end/CommunityTrainings";
import Paginate from "@/components/front-end/filters/paginate";
import { getData } from "@/lib/getData";

// Số bài mỗi trang (2 hàng × 3 cột theo lưới hiện tại)
export const PAGE_SIZE = 6;

function capitalize(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export default async function BlogsPage({ searchParams }) {
  const { search = "", catId = "", page } = await searchParams;

  const query = typeof search === "string" ? search.trim() : "";
  const categoryId = typeof catId === "string" ? catId.trim() : "";
  const requestedPage = Number.parseInt(page, 10) || 1;

  // Ghép tham số tích lũy: từ khóa + lọc danh mục + phân trang
  const apiQuery = new URLSearchParams();
  if (query) apiQuery.set("search", query);
  if (categoryId) apiQuery.set("catId", categoryId);
  apiQuery.set("page", String(requestedPage));
  apiQuery.set("pageSize", String(PAGE_SIZE));

  const [trainingsData, categoriesData] = await Promise.all([
    getData(`trainings?${apiQuery}`),
    getData("trainings/categories"),
  ]);

  const items = Array.isArray(trainingsData?.items) ? trainingsData.items : [];
  const total = Number.isFinite(trainingsData?.total)
    ? trainingsData.total
    : items.length;
  // API tự động giới hạn về trang hợp lệ khi page vượt quá tổng số trang
  const currentPage = Number.isFinite(trainingsData?.page)
    ? trainingsData.page
    : requestedPage;
  const categories = Array.isArray(categoriesData) ? categoriesData : [];

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const startRange = total === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1;
  const endRange = Math.min(currentPage * PAGE_SIZE, total);
  const resultInfo =
    total === 0
      ? query
        ? `Không tìm thấy bài viết nào cho "${query}".`
        : "Chưa có bài viết nào."
      : `Hiển thị ${startRange}–${endRange} / ${total} bài viết`;

  const selectedCategory = categories.find(
    (category) => category.id === categoryId,
  );
  const title = query
    ? `Kết quả tìm kiếm — ${capitalize(query)}`
    : selectedCategory
      ? `Bài viết: ${selectedCategory.title}`
      : "Đọc tất cả bài viết";

  return (
    <div className="mx-auto w-full max-w-7xl px-3 py-6 max-[319px]:px-2.5 max-[319px]:py-4 sm:px-6 lg:px-8 min-[400px]:px-4 min-[400px]:py-8">
      <Breadcrumb label="Blog" />

      <h1 className="mb-4 break-words font-bold text-slate-800 text-xl min-[400px]:mb-6 min-[400px]:text-2xl dark:text-slate-100">
        {title}
      </h1>

      <Suspense
        fallback={
          <div className="mb-4 h-24 rounded-lg bg-white min-[400px]:mb-6 dark:bg-slate-900" />
        }
      >
        <BlogFilters
          categories={categories}
          resultInfo={resultInfo}
          searchQuery={query}
          selectedCategoryId={categoryId}
        />
      </Suspense>

      {items.length > 0 ? (
        // Đã có <h1> ở trên → ẩn tiêu đề section
        <CommunityTrainings title={null} trainings={items} />
      ) : null}

      <div className="flex items-center justify-center py-6 max-[319px]:py-4 min-[400px]:py-8">
        <Suspense
          fallback={
            <div className="h-10 rounded-md bg-white dark:bg-slate-900" />
          }
        >
          <Paginate currentPage={currentPage} totalPages={totalPages} />
        </Suspense>
      </div>
    </div>
  );
}
