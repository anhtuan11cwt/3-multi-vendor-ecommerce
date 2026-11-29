import ProductCard from "@/components/front-end/ProductCard";
import { getData } from "@/lib/getData";
import Paginate from "./paginate";

export default async function FilteredProducts({
  products,
  searchQuery,
  currentPage = 1,
  pageSize = 3,
  totalProductCount,
}) {
  const list = Array.isArray(products) ? products : await getData("products");
  const total = Number.isFinite(totalProductCount)
    ? totalProductCount
    : list.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const page = Math.min(Math.max(1, currentPage), totalPages);

  // Cắt danh sách đã lọc đầy đủ theo trang hiện tại
  const start = (page - 1) * pageSize;
  const pageItems = list.slice(start, start + pageSize);

  return (
    <div className="py-6 min-[400px]:py-8">
      {list.length === 0 ? (
        <p className="py-12 text-center text-slate-500 text-sm dark:text-slate-400">
          {searchQuery
            ? `Không tìm thấy sản phẩm nào cho "${searchQuery}".`
            : "Chưa có sản phẩm nào."}
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 min-[400px]:gap-3">
          {pageItems.map((product, index) => (
            <ProductCard key={product.id || index} product={product} />
          ))}
        </div>
      )}

      <div className="flex items-center justify-center py-6 min-[400px]:py-8">
        <Paginate currentPage={page} totalPages={totalPages} />
      </div>
    </div>
  );
}
