import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { CartItem } from "@/types/cart";

/** Kiểu state giỏ hàng */
type CartState = {
  items: CartItem[];
};

const initialState: CartState = {
  items: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    /** Thêm sản phẩm vào giỏ (cộng dồn quantity nếu đã tồn tại) */
    addItem(state, action: PayloadAction<CartItem>) {
      const { id, quantity = 1 } = action.payload;
      const idx = state.items.findIndex((x) => x.id === id);
      if (idx >= 0) {
        state.items[idx].quantity = Math.max(
          1,
          state.items[idx].quantity + quantity
        );
      } else {
        state.items.push({
          ...action.payload,
          quantity: Math.max(1, quantity),
        });
      }
    },

    /** Đổi số lượng; nếu <= 0 thì xóa */
    changeQty(state, action: PayloadAction<{ id: number; quantity: number }>) {
      const { id, quantity } = action.payload;
      const idx = state.items.findIndex((x) => x.id === id);
      if (idx >= 0) {
        if (quantity <= 0) state.items.splice(idx, 1);
        else state.items[idx].quantity = Math.max(1, quantity);
      }
    },

    /** Xóa 1 item theo id */
    removeItem(state, action: PayloadAction<number>) {
      state.items = state.items.filter((x) => x.id !== action.payload);
    },

    /** Xóa toàn bộ giỏ */
    clearCart(state) {
      state.items = [];
    },
  },
});

export const { addItem, changeQty, removeItem, clearCart } = cartSlice.actions;

export default cartSlice.reducer;
