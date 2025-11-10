import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "@/store/store";
import type { AuthUser } from "@/types/auth";

/** Selector gốc */
export const selectAuthState = (s: RootState) => s.auth;

/** User & trạng thái đăng nhập */
export const selectAuthUser = createSelector(
  selectAuthState,
  (auth) => auth.user
);

export const selectIsLoggedIn = createSelector(selectAuthUser, (u) =>
  Boolean(u)
);

/** Các field cơ bản */
export const selectUsername = createSelector(
  selectAuthState,
  (auth) => auth.user?.username ?? ""
);

export const selectUsernameUpper = createSelector(selectUsername, (name) =>
  name.toUpperCase()
);

export const selectAvatar = createSelector(
  selectAuthState,
  (auth) => auth.user?.image ?? "/avatar-placeholder.png"
);

export const selectEmail = createSelector(
  selectAuthState,
  (auth) => auth.user?.email ?? "user@gmail.com"
);

export const selectBirthDate = createSelector(
  selectAuthState,
  (auth) => (auth.user as any)?.birthDate ?? ""
);

export const selectGenderPretty = createSelector(selectAuthState, (auth) => {
  const g = (auth.user as any)?.gender as string | undefined;
  return (g?.[0]?.toUpperCase() ?? "M") === "M" ? "Male" : "Female";
});

/** Ghép chuỗi địa chỉ */
function joinAddress(addr?: AuthUser["address"]) {
  return addr?.address && addr?.city && addr?.state
    ? `${addr.address}, ${addr.city}, ${addr.state}`
    : "(no data)";
}

export const selectCompanyAddressStr = createSelector(selectAuthState, (auth) =>
  joinAddress((auth.user as any)?.company?.address)
);

export const selectHomeAddressStr = createSelector(selectAuthState, (auth) =>
  joinAddress((auth.user as any)?.address)
);

/** ViewModel cho trang Profile */
export const selectProfileVM = createSelector(
  [
    selectIsLoggedIn,
    selectUsernameUpper,
    selectEmail,
    selectAvatar,
    selectBirthDate,
    selectGenderPretty,
    selectCompanyAddressStr,
    selectHomeAddressStr,
  ],
  (
    loggedIn,
    usernameUpper,
    email,
    avatar,
    birthDate,
    gender,
    companyAddr,
    homeAddr
  ) => ({
    loggedIn,
    usernameUpper,
    email,
    avatar,
    birthDate,
    gender,
    companyAddr,
    homeAddr,
  })
);
