"use client";

import { Circle, Plus } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";

const priceRanges = [
  { displayName: "Dưới 200.000đ", max: 200000, min: undefined },
  { displayName: "200.000đ - 400.000đ", max: 400000, min: 200000 },
  { displayName: "400.000đ - 500.000đ", max: 500000, min: 400000 },
  { displayName: "500.000đ - 700.000đ", max: 700000, min: 500000 },
  { displayName: "Trên 700.000đ", max: undefined, min: 700000 },
];

export default function PriceFilter({ slug }) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ defaultValues: { max: "", min: "" } });

  // Bộ lọc giá chỉ hiển thị trên trang có hỗ trợ lọc (danh mục / tìm kiếm)
  const isSearchPage = pathname.startsWith("/search");
  const enabled = Boolean(slug) || isSearchPage;

  const currentMin = searchParams.get("min");
  const currentMax = searchParams.get("max");
  const hasActiveFilter = currentMin !== null || currentMax !== null;

  const buildHref = (range) => {
    // Giữ nguyên các tham số hiện có (sort, search...) chỉ thay min/max,
    // đồng thời đưa về trang 1 khi đổi bộ lọc giá.
    const params = new URLSearchParams(searchParams.toString());
    params.delete("page");
    if (range.min !== undefined) params.set("min", String(range.min));
    else params.delete("min");
    if (range.max !== undefined) params.set("max", String(range.max));
    else params.delete("max");
    const query = params.toString();
    return query ? `${pathname}?${query}` : pathname;
  };

  // Đặt lại bộ lọc: xóa min, max, sort và page — giữ nguyên search
  const clearHref = (() => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("min");
    params.delete("max");
    params.delete("sort");
    params.delete("page");
    const query = params.toString();
    return query ? `${pathname}?${query}` : pathname;
  })();

  const isActive = (range) => {
    const rangeMin = range.min !== undefined ? String(range.min) : null;
    const rangeMax = range.max !== undefined ? String(range.max) : null;
    return rangeMin === currentMin && rangeMax === currentMax;
  };

  const onSubmit = (data) => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("page");

    const min = typeof data.min === "string" ? data.min.trim() : "";
    const max = typeof data.max === "string" ? data.max.trim() : "";

    if (min) params.set("min", min);
    else params.delete("min");
    if (max) params.set("max", max);
    else params.delete("max");

    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname);
    reset();
  };

  if (!enabled) return null;

  return (
    <div className="flex flex-col gap-2.5 min-[400px]:gap-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1">
          <h3 className="font-semibold text-slate-900 text-sm dark:text-slate-100">
            Khoảng giá
          </h3>
          <Plus className="h-4 w-4 text-slate-500" />
        </div>
        <Link
          className={`text-xs transition-colors ${
            hasActiveFilter
              ? "font-medium text-lime-600 hover:text-lime-700"
              : "text-slate-400 hover:text-lime-600"
          }`}
          href={clearHref}
        >
          Xóa lọc
        </Link>
      </div>

      <ul className="flex flex-col gap-1">
        {priceRanges.map((range) => (
          <li key={range.displayName}>
            <Link
              className={`-mx-2 flex min-w-0 items-center gap-2 rounded-md px-2 py-1 text-sm leading-snug transition-colors ${
                isActive(range)
                  ? "bg-slate-800 font-medium text-lime-400"
                  : "text-slate-600 hover:text-lime-600 dark:text-slate-400"
              }`}
              href={buildHref(range)}
            >
              <Circle
                aria-hidden
                className={`h-2.5 w-2.5 shrink-0 ${
                  isActive(range) ? "fill-current" : "opacity-30"
                }`}
              />
              <span className="min-w-0 break-words">{range.displayName}</span>
            </Link>
          </li>
        ))}
      </ul>

      {/* Ẩn biểu mẫu nhập giá tùy chỉnh trên trang tìm kiếm */}
      {!isSearchPage && (
        <form
          className="flex flex-col gap-2 border-slate-200 border-t pt-3 dark:border-slate-700"
          onSubmit={handleSubmit(onSubmit)}
        >
          <p className="text-slate-500 text-xs dark:text-slate-400">
            Khoảng giá tùy chỉnh
          </p>
          {/* Dưới 320px: input giữ bề rộng tối thiểu, nút Lọc tự xuống dòng */}
          <div className="flex flex-wrap items-center gap-1.5 min-[400px]:gap-2">
            <input
              aria-label="Giá tối thiểu"
              className="min-w-[5.5rem] grow basis-0 rounded-md border border-gray-300 bg-gray-50 px-2 py-1.5 text-sm outline-none focus:border-lime-500 focus:ring-1 focus:ring-lime-500 dark:border-gray-600 dark:bg-slate-700 dark:text-slate-100"
              placeholder="Từ"
              type="number"
              {...register("min")}
            />
            <input
              aria-label="Giá tối đa"
              className="min-w-[5.5rem] grow basis-0 rounded-md border border-gray-300 bg-gray-50 px-2 py-1.5 text-sm outline-none focus:border-lime-500 focus:ring-1 focus:ring-lime-500 dark:border-gray-600 dark:bg-slate-700 dark:text-slate-100"
              placeholder="Đến"
              type="number"
              {...register("max")}
            />
            <button
              className="shrink-0 rounded-md bg-lime-500 px-2.5 py-1.5 text-sm text-white hover:bg-lime-600 min-[400px]:px-3"
              type="submit"
            >
              Lọc
            </button>
          </div>
          {errors.min || errors.max ? (
            <p className="text-red-500 text-xs">Vui lòng nhập giá hợp lệ.</p>
          ) : null}
        </form>
      )}
    </div>
  );
}
