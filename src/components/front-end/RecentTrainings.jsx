import Image from "next/image";
import Link from "next/link";

export default function RecentTrainings({ recentTrainings = [] }) {
  const items = Array.isArray(recentTrainings) ? recentTrainings : [];

  if (items.length === 0) return null;

  return (
    <aside className="rounded-md bg-slate-100 p-3 shadow-lg max-[319px]:p-2.5 min-[400px]:p-4 dark:bg-slate-700">
      <h3 className="mb-4 font-bold text-base text-slate-800 min-[400px]:text-lg dark:text-slate-200">
        Bài viết liên quan
      </h3>
      <div className="flex flex-col gap-4">
        {items.map((training) => (
          <Link
            className="flex flex-col gap-2"
            href={`/blogs/${training.slug}`}
            key={training.id}
          >
            {training.imageUrl && (
              <Image
                alt={training.title}
                className="h-32 w-full rounded-md object-cover max-[319px]:h-24"
                height={128}
                sizes="(min-width: 1024px) 25vw, 100vw"
                src={training.imageUrl}
                width={320}
              />
            )}
            <h4 className="line-clamp-2 font-medium text-slate-800 text-sm dark:text-slate-200">
              {training.title}
            </h4>
          </Link>
        ))}
      </div>
    </aside>
  );
}
