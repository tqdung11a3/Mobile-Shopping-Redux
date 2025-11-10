import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { Filters } from "@/types";

interface CatalogState {
  filters: Filters;
}

const initialState: CatalogState = {
  filters: {},
};

const catalogSlice = createSlice({
  name: "catalog",
  initialState,
  reducers: {
    setFilters(state, action: PayloadAction<Filters>) {
      state.filters = action.payload;
    },
    resetFilters(state) {
      state.filters = {};
    },
  },
});

export const { setFilters, resetFilters } = catalogSlice.actions;
export default catalogSlice.reducer;
