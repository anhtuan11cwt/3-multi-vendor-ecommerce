"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

export default function Sorting({ label = "Sản phẩm", resultInfo, slug }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Sắp xếp khả dụng trên trang danh mục và trang tìm kiếm
  const enabled = Boolean(slug) || pathname.startsWith("/search");

  const buildHref = (sort) => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("page");
    if (sort) params.set("sort", sort);
    else params.delete("sort");
    const query = params.toString();
    return query ? `${pathname}?${query}` : pathname;
  };

  const sortingLinks = enabled
    ? [
        // Mặc định (không có tham số sort): giá tăng dần
        { sort: null, title: "Giá: Thấp đến cao" },
        { sort: "desc", title: "Giá: Cao đến thấp" },
        { sort: "title", title: "Tên: A đến Z" },
      ]
    : [];

  const currentSort = searchParams.get("sort");

  const isActive = (link) => {
    if (link.sort === "title") return currentSort === "title";
    if (link.sort === "desc") return currentSort === "desc";
    // Không có sort (hoặc sort=asc / giá trị lạ) → giá tăng dần
    return currentSort !== "title" && currentSort !== "desc";
  };

  return (
    <div className="flex flex-col gap-2 bg-white px-3 py-3 sm:flex-row sm:items-center sm:justify-between min-[400px]:gap-3 min-[400px]:px-4 min-[400px]:py-4 dark:bg-slate-900">
      <div className="min-w-0">
        <h2 className="min-w-0 break-words font-medium text-base text-slate-900 sm:text-xl min-[400px]:text-lg dark:text-slate-100">
          {label}
        </h2>
        {resultInfo && (
          <p className="mt-0.5 break-words text-slate-500 text-xs dark:text-slate-400">
            {resultInfo}
          </p>
        )}
      </div>
      {sortingLinks.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 min-[400px]:gap-3">
          <p className="shrink-0 text-slate-500 text-xs min-[400px]:text-sm dark:text-slate-400">
            Sắp xếp theo
          </p>
          {sortingLinks.map((link) => (
            <Link
              className={`border px-1.5 py-1 text-[13px] leading-tight transition-colors min-[400px]:px-2 min-[400px]:text-sm ${
                isActive(link)
                  ? "border-lime-500 bg-slate-800 text-lime-400"
                  : "border-slate-500 text-slate-700 hover:border-lime-500 hover:text-lime-600 dark:text-slate-300"
              }`}
              href={buildHref(link.sort)}
              key={link.title}
            >
              {link.title}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
