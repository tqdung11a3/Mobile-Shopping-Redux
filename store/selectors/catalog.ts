import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "@/store/store";

// Lấy filters thô từ store
export const selectFilters = (s: RootState) => s.catalog.filters;

// Đã bật filter hay chưa
export const selectHasActiveFilter = createSelector(selectFilters, (f) => {
  return (
    f.priceMin != null ||
    f.priceMax != null ||
    f.ratingMin != null ||
    f.ratingMax != null
  );
});
