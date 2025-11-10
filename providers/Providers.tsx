"use client";

import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { Toaster } from "react-hot-toast";
import { store, persistor } from "@/store/store";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      {/* PersistGate sẽ đợi rehydrate xong rồi mới render children */}
      <PersistGate loading={null} persistor={persistor}>
        {children}
        <Toaster position="top-right" />
      </PersistGate>
    </Provider>
  );
}
