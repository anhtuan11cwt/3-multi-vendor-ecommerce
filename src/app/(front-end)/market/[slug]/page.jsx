import Image from "next/image";
import { notFound } from "next/navigation";
import Filter from "@/components/front-end/filters/filter";
import { getData } from "@/lib/getData";

export default async function MarketPage({ params, searchParams }) {
  const { slug } = await params;
  const { page } = await searchParams;
  const currentPage = Number.parseInt(page, 10) || 1;

  const markets = await getData("markets");
  const market = markets.find((item) => item.slug === slug);

  if (!market) {
    notFound();
  }

  const categories = await getData("categories");
  const marketCategoryIds = new Set(market.categoryIds || []);
  const products = categories
    .filter((category) => marketCategoryIds.has(category.id))
    .flatMap((category) => category.products || []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 rounded-lg bg-white p-3 shadow-sm sm:flex-row sm:items-center min-[400px]:gap-4 min-[400px]:p-4 dark:bg-slate-900">
        {market.imageUrl && (
          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg sm:h-24 sm:w-24 min-[400px]:h-16 min-[400px]:w-16">
            <Image
              alt={market.title}
              className="object-cover"
              fill
              sizes="96px"
              src={market.imageUrl}
            />
          </div>
        )}
        <div>
          <h1 className="font-bold text-slate-900 text-xl dark:text-slate-100">
            {market.title}
          </h1>
          {market.description && (
            <p className="mt-1 text-slate-600 text-sm dark:text-slate-400">
              {market.description}
            </p>
          )}
        </div>
      </div>

      <Filter
        currentPage={currentPage}
        label={market.title}
        products={products}
      />
    </div>
  );
}
