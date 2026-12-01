import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/front-end/Breadcrumb";
import Filter, { PAGE_SIZE } from "@/components/front-end/filters/filter";
import SafeImage from "@/components/front-end/SafeImage";
import { getData } from "@/lib/getData";

const MIN_PRODUCTS_PER_CATEGORY = 4;

async function getMarket(slug) {
  try {
    const market = await getData(`markets/details/${slug}`);
    if (!market || market.message || !market.slug) return null;
    return market;
  } catch {
    return null;
  }
}

export default async function MarketPage({ params, searchParams }) {
  const { slug } = await params;
  const { page: pageParam } = await searchParams;
  const requestedPage = Number.parseInt(pageParam, 10) || 1;

  const market = await getMarket(slug);

  if (!market) {
    notFound();
  }

  const categories = await getData("categories");
  const marketCategoryIds = market.categoryIds || [];

  // Chỉ giữ danh mục của chợ, còn tồn tại trong DB và có đủ sản phẩm.
  // Danh mục đã bị xóa sẽ tự động biến mất vì không có trong mảng categories.
  const marketCategories = (Array.isArray(categories) ? categories : []).filter(
    (category) =>
      marketCategoryIds.includes(category.id) &&
      (category.products?.length || 0) >= MIN_PRODUCTS_PER_CATEGORY,
  );

  const allProducts = (Array.isArray(categories) ? categories : [])
    .filter((category) => marketCategoryIds.includes(category.id))
    .flatMap((category) => category.products || []);

  // Trang chợ không gọi api/products nên tự phân trang tại đây
  const totalProductCount = allProducts.length;
  const totalPages = Math.max(1, Math.ceil(totalProductCount / PAGE_SIZE));
  const page = Math.min(Math.max(1, requestedPage), totalPages);
  const start = (page - 1) * PAGE_SIZE;
  const products = allProducts.slice(start, start + PAGE_SIZE);

  return (
    <div className="space-y-4 min-[400px]:space-y-6">
      <Breadcrumb items={{ [slug]: market.title }} />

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
          <h1 className="break-words font-bold text-lg text-slate-900 min-[400px]:text-xl dark:text-slate-100">
            {market.title}
          </h1>
          {market.description && (
            <p className="mt-1 break-words text-slate-600 text-sm dark:text-slate-400">
              {market.description}
            </p>
          )}
        </div>
      </div>

      {marketCategories.length > 0 && (
        <section>
          <h2 className="mb-3 font-bold text-lg text-slate-800 sm:mb-4 sm:text-xl dark:text-slate-100">
            Danh mục của chợ
          </h2>
          <div className="grid grid-cols-2 gap-2 min-[1024px]:grid-cols-4 min-[640px]:grid-cols-3 min-[400px]:gap-3 min-[640px]:gap-4">
            {marketCategories.map((category) => (
              <Link
                className="group overflow-hidden rounded-xl border border-slate-200 bg-white transition-all hover:border-lime-400 hover:shadow-md dark:border-slate-700 dark:bg-slate-800 dark:hover:border-lime-600"
                href={`/category/${category.slug}`}
                key={category.id}
              >
                <div className="relative aspect-video w-full overflow-hidden bg-slate-100 dark:bg-slate-700">
                  <SafeImage
                    alt={category.title}
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    fallbackClassName="absolute inset-0"
                    fallbackLabel="Không có ảnh"
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    src={category.imageUrl}
                  />
                </div>
                <div className="min-w-0 p-2 min-[400px]:p-3">
                  <h3 className="break-words font-medium text-slate-800 text-sm min-[400px]:text-base dark:text-slate-100">
                    {category.title}
                  </h3>
                  <p className="mt-1 text-slate-500 text-xs dark:text-slate-400">
                    {category.products.length} sản phẩm
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <Filter
        currentPage={page}
        label={market.title}
        products={products}
        totalProductCount={totalProductCount}
      />
    </div>
  );
}
