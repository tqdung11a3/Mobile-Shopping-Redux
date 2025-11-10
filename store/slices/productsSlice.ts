import { createSlice, PayloadAction, createSelector } from "@reduxjs/toolkit";
import type { Product } from "@/services/products.service";

type LoadState = "idle" | "pending" | "succeeded" | "failed";

type State = {
  items: Product[];
  byId: Record<number, Product | undefined>;
  loading: LoadState;
  error: string | null;
};

const initialState: State = {
  items: [],
  byId: {},
  loading: "idle",
  error: null,
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    // requests
    fetchProductsRequested(state) {
      state.loading = "pending";
      state.error = null;
    },
    fetchProductsFailed(state, action: PayloadAction<string>) {
      state.loading = "failed";
      state.error = action.payload;
    },
    fetchProductsSucceeded(state, action: PayloadAction<Product[]>) {
      state.loading = "succeeded";
      state.error = null;
      state.items = action.payload;
      for (const p of action.payload) state.byId[p.id] = p;
    },

    fetchProductByIdRequested(_state, _a: PayloadAction<{ id: number }>) {},
    fetchProductByIdFailed(state, action: PayloadAction<string>) {
      state.loading = "failed";
      state.error = action.payload;
    },
    fetchProductByIdSucceeded(state, action: PayloadAction<Product>) {
      state.loading = "succeeded";
      state.error = null;
      const p = action.payload;
      state.byId[p.id] = p;
    },
  },
});

export const {
  fetchProductsRequested,
  fetchProductsFailed,
  fetchProductsSucceeded,
  fetchProductByIdRequested,
  fetchProductByIdFailed,
  fetchProductByIdSucceeded,
} = productsSlice.actions;

export default productsSlice.reducer;

// selectors
export const selectProducts = (s: any) => (s.products as State).items;
export const selectProductsLoading = (s: any) => (s.products as State).loading;
export const selectProductsError = (s: any) => (s.products as State).error;

export const makeSelectProductById = (id: number) =>
  createSelector(
    (s: any) => (s.products as State).byId,
    (byId) => byId[id]
  );
