// src/store/store.ts
import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { createEpicMiddleware } from "redux-observable";

import cart from "./slices/cartSlice";
import catalog from "./slices/catalogSlice";
import auth from "./slices/authSlice";
import products from "./slices/productsSlice";
import { rootEpic } from "./rootEpic";

// redux-persist
import {
  persistReducer,
  persistStore,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import storage from "redux-persist/lib/storage"; // Web: localStorage

// 1) Gộp reducer gốc
const rootReducer = combineReducers({
  cart,
  catalog,
  auth,
  products,
});

// 2) Cấu hình persist
const persistConfig = {
  key: "root",
  storage,
  whitelist: ["cart", "catalog"],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

// 3) Khởi tạo epic middleware
const epicMiddleware = createEpicMiddleware();

// 4) Tạo store
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefault) =>
    getDefault({
      thunk: false, // dùng redux-observable thay cho thunk
      serializableCheck: {
        // Bỏ qua các action đặc biệt của redux-persist
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(epicMiddleware),
  devTools: process.env.NODE_ENV !== "production",
});

// 5) Chạy root epic
epicMiddleware.run(rootEpic);

// 6) Tạo persistor để dùng với <PersistGate>
export const persistor = persistStore(store);

// Types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
