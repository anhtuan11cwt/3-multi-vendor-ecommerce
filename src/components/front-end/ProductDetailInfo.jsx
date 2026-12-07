import AddToCartButton from "@/components/front-end/AddToCartButton";
import ProductShareButton from "@/components/front-end/ProductShareButton";

export default function ProductDetailInfo({ product }) {
  const discountPercent =
    product.salePrice && product.productPrice
      ? Math.round(
          ((product.productPrice - product.salePrice) / product.productPrice) *
            100,
        )
      : 0;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-lg text-slate-800 min-[400px]:text-xl dark:text-slate-100">
          {product.title}
        </h2>
      </div>

      {product.description && (
        <p className="text-slate-600 dark:text-slate-300">
          {product.description}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-slate-200 border-b pb-4 dark:border-slate-700">
        {product.sku && (
          <span className="text-slate-500 text-sm dark:text-slate-400">
            SKU: {product.sku}
          </span>
        )}
        {product.productStock != null && (
          <span className="rounded-full bg-lime-100 px-4 py-1.5 font-medium text-lime-800 text-sm dark:bg-lime-900 dark:text-lime-200">
            Tồn kho: {product.productStock}
          </span>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-slate-200 border-b pb-4 dark:border-slate-700">
        <div className="flex flex-wrap items-center gap-2 min-[400px]:gap-4">
          <span className="font-bold text-lime-600 text-xl min-[400px]:text-2xl dark:text-lime-400">
            {product.salePrice
              ? product.salePrice.toLocaleString("vi-VN")
              : product.productPrice.toLocaleString("vi-VN")}
            đ
          </span>
          {product.salePrice && (
            <span className="text-slate-400 text-sm line-through">
              {product.productPrice.toLocaleString("vi-VN")}đ
            </span>
          )}
        </div>
        {discountPercent > 0 && (
          <span className="flex items-center gap-1 rounded-full bg-red-100 px-3 py-1 font-medium text-red-600 text-sm dark:bg-red-900 dark:text-red-300">
            <span className="text-xs">🏷</span>-{discountPercent}%
          </span>
        )}
      </div>

      <div className="border-slate-200 border-b pb-4 dark:border-slate-700">
        <AddToCartButton product={product} />
      </div>

      <div className="flex items-center gap-3">
        <ProductShareButton product={product} />
      </div>
    </div>
  );
}
