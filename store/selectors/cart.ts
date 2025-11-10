import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "@/store/store";
import type { CartItem } from "@/types/cart";

/** Lấy danh sách item trong giỏ */
export const selectCartItems = (s: RootState) => s.cart.items as CartItem[];

/** Tổng số lượng (hiển thị badge trên Header) */
export const selectCartCount = createSelector(selectCartItems, (items) =>
  items.reduce((sum, it) => sum + it.quantity, 0)
);

/** Tạm tính (subtotal) */
export const selectCartSubtotal = createSelector(selectCartItems, (items) =>
  items.reduce((sum, it) => sum + it.price * it.quantity, 0)
);
