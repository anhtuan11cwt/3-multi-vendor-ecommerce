import { MoveRight } from "lucide-react";
import Link from "next/link";
import BlogCard from "./BlogCard";

export default async function CommunityTrainings({
  title = "Đào tạo cộng đồng",
  trainings = [],
  showSeeAll = false,
}) {
  const items = Array.isArray(trainings) ? trainings : [];

  return (
    <section className="rounded-md bg-slate-100 py-10 shadow-lg max-[319px]:py-6 min-[400px]:py-16 dark:bg-slate-700">
      <div className="mx-auto w-full max-w-7xl px-3 max-[319px]:px-2.5 sm:px-6 lg:px-8 min-[400px]:px-4">
        {(title || showSeeAll) && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 min-[400px]:mb-8">
            {/* Ẩn tiêu đề khi trang đã có <h1> riêng (trang /blogs) */}
            {title && (
              <h2 className="font-bold text-slate-800 text-xl min-[400px]:text-2xl dark:text-slate-100">
                {title}
              </h2>
            )}
            {showSeeAll && (
              <Link
                className="inline-flex shrink-0 items-center gap-2 rounded-md bg-slate-900 px-4 py-2.5 font-medium text-slate-50 text-sm transition-all hover:bg-slate-800 min-[400px]:px-5 min-[400px]:py-3 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-600"
                href="/blogs"
              >
                Xem tất cả
                <MoveRight className="h-4 w-4" />
              </Link>
            )}
          </div>
        )}
        <div className="grid grid-cols-1 gap-4 max-[319px]:gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {items.map((training) => (
            <BlogCard key={training.id} training={training} />
          ))}
        </div>
      </div>
    </section>
  );
}
