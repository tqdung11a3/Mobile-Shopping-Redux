import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "@/store/store";

export const selectProductsState = (s: RootState) => s.products;

export const selectProducts = createSelector(
  selectProductsState,
  (p) => p.items
);

export const selectProductsLoading = createSelector(
  selectProductsState,
  (p) => p.loading
);

export const selectProductsError = createSelector(
  selectProductsState,
  (p) => p.error
);

export const makeSelectProductById = (id: number) =>
  createSelector(selectProductsState, (p) => p.byId[id]);
