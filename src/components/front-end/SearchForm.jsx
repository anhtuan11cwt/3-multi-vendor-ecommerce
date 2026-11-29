"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

export default function SearchForm({ className = "" }) {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ defaultValues: { searchTerm: "" } });

  const handleSearch = (data) => {
    const term =
      typeof data.searchTerm === "string" ? data.searchTerm.trim() : "";
    if (!term) return;
    router.push(`/search?search=${encodeURIComponent(term)}`);
    reset();
  };

  return (
    <form className={className} onSubmit={handleSubmit(handleSearch)}>
      <div className="relative flex min-w-0 flex-1 items-center">
        <input
          aria-label="Tìm kiếm sản phẩm"
          className="w-full min-w-0 rounded-md border border-gray-300 bg-gray-50 py-2 pr-10 pl-3 text-sm outline-none focus:border-lime-500 focus:ring-1 focus:ring-lime-500 dark:border-gray-600 dark:bg-slate-700 dark:text-slate-100 dark:placeholder:text-slate-400"
          placeholder="Tìm kiếm sản phẩm, danh mục..."
          type="text"
          {...register("searchTerm", { required: true })}
        />
        <button
          className="absolute right-0 flex items-center justify-center rounded-r-md bg-lime-500 px-3 py-2 text-white hover:bg-lime-600"
          type="submit"
        >
          <Search size={16} />
          <span className="sr-only">Tìm kiếm</span>
        </button>
      </div>
      {errors.searchTerm && (
        <span className="sr-only" role="alert">
          Vui lòng nhập từ khóa tìm kiếm
        </span>
      )}
    </form>
  );
}
