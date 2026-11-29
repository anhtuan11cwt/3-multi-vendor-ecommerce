import { ChevronRight, Home } from "lucide-react";
import Link from "next/link";

// Breadcrumb cùng phong cách với components/front-end/Breadcrumb.jsx
// (dùng cho trang Search/Market không có slug danh mục)
export default function Breadcrumb({ label = "Trang chủ" }) {
  return (
    <nav className="mb-3 flex flex-wrap items-center gap-1 text-[12px] text-slate-500 min-[400px]:mb-4 min-[640px]:mb-6 min-[400px]:text-sm dark:text-slate-400">
      <span className="flex items-center gap-1 min-[400px]:gap-1.5">
        <Link
          className="flex items-center gap-1 transition-colors hover:text-lime-600 dark:hover:text-lime-400"
          href="/"
        >
          <Home className="h-3.5 w-3.5 min-[400px]:h-4 min-[400px]:w-4" />
          <span className="hidden min-[400px]:inline">Trang chủ</span>
        </Link>
        <ChevronRight className="h-3.5 w-3.5 shrink-0 min-[400px]:h-4 min-[400px]:w-4" />
      </span>
      <span className="min-w-0 break-words font-medium text-slate-700 dark:text-slate-200">
        {label}
      </span>
    </nav>
  );
}
