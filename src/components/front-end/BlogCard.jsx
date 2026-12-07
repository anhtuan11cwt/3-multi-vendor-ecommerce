import { MoveRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { convertIsoDateToNormalDate } from "@/lib/convert-iso-date-to-normal-date";
import { getData } from "@/lib/getData";

export default async function BlogCard({ training }) {
  const { title, slug, imageUrl, createdAt, categoryId } = training;

  let categoryTitle = "";
  if (categoryId) {
    try {
      const category = await getData(`categories/${categoryId}`);
      categoryTitle = category?.title ?? "";
    } catch {
      categoryTitle = "";
    }
  }

  const normalDate = convertIsoDateToNormalDate(createdAt);
  const href = `/blogs/${slug}`;

  return (
    <article className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-md dark:border-slate-600 dark:bg-slate-800">
      <Link className="block overflow-hidden" href={href}>
        <Image
          alt={title}
          className="h-48 w-full object-cover transition-transform duration-300 hover:scale-105"
          height={192}
          src={imageUrl}
          width={400}
        />
      </Link>
      <div className="p-3 min-[400px]:p-4">
        <div className="mb-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-slate-500 text-xs dark:text-slate-400">
          {categoryTitle && (
            <span className="font-medium text-lime-600 dark:text-lime-500">
              {categoryTitle}
            </span>
          )}
          {normalDate && <span>{normalDate}</span>}
        </div>
        <h2 className="mb-3 line-clamp-2 font-bold text-base text-slate-800 min-[400px]:text-lg dark:text-slate-200">
          <Link href={href}>{title}</Link>
        </h2>
        <Link
          className="inline-flex items-center gap-2 font-medium text-lime-600 text-sm transition-colors hover:text-lime-500 dark:text-lime-400"
          href={href}
        >
          Đọc tiếp
          <MoveRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
