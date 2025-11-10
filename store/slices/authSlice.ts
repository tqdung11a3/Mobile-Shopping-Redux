import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type Address = {
  address?: string;
  city?: string;
  state?: string;
};

export type Company = {
  address?: Address;
};

export type AuthUser = {
  id: number;
  username: string;
  email?: string;
  image?: string;
  birthDate?: string;
  gender?: string;
  address?: Address;
  company?: Company;
};

type State = {
  loading: "idle" | "pending" | "succeeded" | "failed";
  error: string | null;
  user: AuthUser | null;
};

// Initial State
const initialState: State = {
  loading: "idle",
  error: null,
  user: null,
};

// Slice
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    // ---- ACTIONS cho redux-observable (epics sẽ lắng nghe) ----
    loginRequested(
      _state,
      _action: PayloadAction<{
        username: string;
        password: string;
        remember?: boolean;
      }>
    ) {},
    // Sau khi login API trả { id }, epic sẽ dispatch action này
    profileRequested(_state, _action: PayloadAction<{ id: number }>) {},

    // ---- MUTATIONS (epic gọi sau khi có kết quả) ----
    setLoading(state, action: PayloadAction<State["loading"]>) {
      state.loading = action.payload;
    },
    loginFailed(state, action: PayloadAction<string>) {
      state.loading = "failed";
      state.error = action.payload;
    },
    profileSuccess(state, action: PayloadAction<AuthUser>) {
      state.loading = "succeeded";
      state.error = null;
      state.user = action.payload;
    },
    logout(state) {
      state.user = null;
      state.loading = "idle";
      state.error = null;
    },
    clearError(state) {
      state.error = null;
    },
  },
});

export const {
  loginRequested,
  profileRequested,
  setLoading,
  loginFailed,
  profileSuccess,
  logout,
  clearError,
} = authSlice.actions;

export default authSlice.reducer;

// Selectors
export type { State as AuthState };

export const selectAuthUser = (s: any) => (s.auth as State).user;
export const selectAuthLoading = (s: any) => (s.auth as State).loading;
export const selectAuthError = (s: any) => (s.auth as State).error;
