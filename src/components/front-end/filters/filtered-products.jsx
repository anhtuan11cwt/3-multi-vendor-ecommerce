import ProductCard from "@/components/front-end/ProductCard";
import Paginate from "./paginate";

// Danh sách sản phẩm đã được phân trang từ phía máy chủ — hiển thị nguyên trang
export default function FilteredProducts({
  products,
  searchQuery,
  currentPage = 1,
  totalPages = 1,
}) {
  const list = Array.isArray(products) ? products : [];

  return (
    <div className="py-6 min-[400px]:py-8">
      {list.length === 0 ? (
        <p className="break-words px-3 py-12 text-center text-slate-500 text-sm dark:text-slate-400">
          {searchQuery
            ? `Không tìm thấy sản phẩm nào cho "${searchQuery}".`
            : "Chưa có sản phẩm nào."}
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 min-[400px]:gap-3">
          {list.map((product, index) => (
            <ProductCard key={product.id || index} product={product} />
          ))}
        </div>
      )}

      <div className="flex items-center justify-center py-6 min-[400px]:py-8">
        <Paginate currentPage={currentPage} totalPages={totalPages} />
      </div>
    </div>
  );
}
