"use client";

import { ShoppingCart } from "lucide-react";
import { useDispatch } from "react-redux";
import { toast } from "sonner";
import { addToCart } from "@/store/cartSlice";

export default function AddToCartButton({ product, quantity = 1 }) {
  const dispatch = useDispatch();

  function handleAddToCart() {
    dispatch(
      addToCart({
        id: product.id,
        imageUrl: product.imageUrl,
        price: product.salePrice || product.productPrice,
        quantity,
        slug: product.slug,
        title: product.title,
        vendorId: product.farmer?.userId,
      }),
    );
    toast.success("Đã thêm vào giỏ hàng!");
  }

  return (
    <button
      className="flex w-full items-center justify-center gap-2 rounded-lg bg-lime-600 px-4 py-2.5 font-medium text-white transition-colors hover:bg-lime-700 sm:w-auto sm:flex-1 min-[400px]:px-6 min-[400px]:py-3 dark:bg-lime-600 dark:hover:bg-lime-700"
      onClick={handleAddToCart}
      type="button"
    >
      <ShoppingCart size={18} />
      <span>Thêm vào giỏ hàng</span>
    </button>
  );
}
