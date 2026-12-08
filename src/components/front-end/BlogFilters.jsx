"use client";

import { Search } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

// Bộ lọc trang /blogs: thanh tìm kiếm + chips danh mục + thông tin kết quả
// Mọi tham số (search, catId, page) đều nằm trên URL → chia sẻ được, SEO tốt
export default function BlogFilters({
  categories = [],
  resultInfo = "",
  searchQuery = "",
  selectedCategoryId = "",
}) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();

  const [value, setValue] = useState(searchQuery);

  // Đồng bộ input khi URL đổi từ nguồn khác (back/forward, chips)
  // — điều chỉnh ngay trong render thay vì useEffect (tránh cascade render)
  const [prevQuery, setPrevQuery] = useState(searchQuery);
  if (prevQuery !== searchQuery) {
    setPrevQuery(searchQuery);
    setValue(searchQuery);
  }

  function buildHref({ catId, search, page }) {
    const params = new URLSearchParams(searchParams.toString());
    if (catId) params.set("catId", catId);
    else params.delete("catId");
    if (search) params.set("search", search);
    else params.delete("search");
    if (page && page > 1) params.set("page", String(page));
    else params.delete("page");
    const query = params.toString();
    return query ? `${pathname}?${query}` : pathname;
  }

  // Submit form: tìm kiếm với danh mục đang chọn, reset về trang 1
  function handleSearch(event) {
    event.preventDefault();
    const term = value.trim();
    router.push(buildHref({ catId: selectedCategoryId, search: term }));
  }

  return (
    <div className="mb-4 flex flex-col gap-3 min-[400px]:mb-6 min-[400px]:gap-4">
      <form
        className="flex w-full min-w-0 items-center gap-1.5 min-[400px]:gap-2"
        onSubmit={handleSearch}
      >
        <div className="relative flex min-w-0 flex-1 items-center">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3 h-4 w-4 text-slate-400"
          />
          <input
            aria-label="Tìm kiếm bài viết"
            className="w-full min-w-0 rounded-md border border-slate-300 bg-white py-2 pr-3 pl-9 text-slate-800 text-sm outline-none focus:border-lime-500 focus:ring-1 focus:ring-lime-500 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-400"
            onChange={(event) => setValue(event.target.value)}
            placeholder="Tìm kiếm bài viết..."
            type="search"
            value={value}
          />
        </div>
        <button
          className="shrink-0 rounded-md bg-lime-500 px-3 py-2 font-medium text-sm text-white transition-colors hover:bg-lime-600 min-[400px]:px-4"
          type="submit"
        >
          Tìm
        </button>
      </form>

      <div className="flex flex-wrap items-center gap-1.5 min-[400px]:gap-2">
        <button
          aria-current={!selectedCategoryId ? "page" : undefined}
          className={`rounded-full border px-2.5 py-1 text-sm transition-colors min-[400px]:px-3 ${
            !selectedCategoryId
              ? "border-lime-500 bg-slate-900 text-lime-400"
              : "border-slate-300 text-slate-600 hover:border-lime-500 hover:text-lime-600 dark:border-slate-600 dark:text-slate-300 dark:hover:border-lime-500 dark:hover:text-lime-400"
          }`}
          onClick={() => router.push(buildHref({ search: searchQuery }))}
          type="button"
        >
          Tất cả
        </button>
        {categories.map((category) => {
          const isActive = category.id === selectedCategoryId;
          return (
            <button
              aria-current={isActive ? "page" : undefined}
              className={`rounded-full border px-2.5 py-1 text-sm transition-colors min-[400px]:px-3 ${
                isActive
                  ? "border-lime-500 bg-slate-900 text-lime-400"
                  : "border-slate-300 text-slate-600 hover:border-lime-500 hover:text-lime-600 dark:border-slate-600 dark:text-slate-300 dark:hover:border-lime-500 dark:hover:text-lime-400"
              }`}
              key={category.id}
              onClick={() =>
                router.push(
                  buildHref({ catId: category.id, search: searchQuery }),
                )
              }
              type="button"
            >
              {category.title}
            </button>
          );
        })}
      </div>

      {resultInfo && (
        <p className="text-slate-500 text-sm dark:text-slate-400">
          {resultInfo}
        </p>
      )}
    </div>
  );
}
