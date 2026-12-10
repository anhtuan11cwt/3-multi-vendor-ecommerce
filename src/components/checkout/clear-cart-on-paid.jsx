"use client";

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { clearCart } from "@/store/cartSlice";
import { resetCheckout } from "@/store/checkoutSlice";

/**
 * Xóa giỏ hàng + form checkout sau khi thanh toán Stripe thành công.
 * Chỉ chạy MỘT LẦN cho mỗi đơn (sessionStorage) để refresh trang xác nhận
 * không xóa mất giỏ hàng mới thêm của khách.
 */
export default function ClearCartOnPaid({ orderId }) {
  const dispatch = useDispatch();

  useEffect(() => {
    if (!orderId) return;

    const key = `order-paid-cart-cleared-${orderId}`;
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");

    dispatch(clearCart());
    dispatch(resetCheckout());
  }, [dispatch, orderId]);

  return null;
}
