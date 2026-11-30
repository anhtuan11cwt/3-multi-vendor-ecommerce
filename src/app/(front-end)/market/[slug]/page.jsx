import Image from "next/image";
import { notFound } from "next/navigation";
import Filter, { PAGE_SIZE } from "@/components/front-end/filters/filter";
import { getData } from "@/lib/getData";

export default async function MarketPage({ params, searchParams }) {
  const { slug } = await params;
  const { page: pageParam } = await searchParams;
  const requestedPage = Number.parseInt(pageParam, 10) || 1;

  const markets = await getData("markets");
  const market = markets.find((item) => item.slug === slug);

  if (!market) {
    notFound();
  }

  const categories = await getData("categories");
  const marketCategoryIds = new Set(market.categoryIds || []);
  const allProducts = categories
    .filter((category) => marketCategoryIds.has(category.id))
    .flatMap((category) => category.products || []);

  // Trang chợ không gọi api/products nên tự phân trang tại đây
  const totalProductCount = allProducts.length;
  const totalPages = Math.max(1, Math.ceil(totalProductCount / PAGE_SIZE));
  const page = Math.min(Math.max(1, requestedPage), totalPages);
  const start = (page - 1) * PAGE_SIZE;
  const products = allProducts.slice(start, start + PAGE_SIZE);

  return (
    <div className="space-y-4 min-[400px]:space-y-6">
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
        <div className="min-w-0">
          <h1 className="break-words font-bold text-slate-900 text-xl dark:text-slate-100">
            {market.title}
          </h1>
          {market.description && (
            <p className="mt-1 break-words text-slate-600 text-sm dark:text-slate-400">
              {market.description}
            </p>
          )}
        </div>
      </div>

      <Filter
        currentPage={page}
        label={market.title}
        products={products}
        totalProductCount={totalProductCount}
      />
    </div>
  );
}
