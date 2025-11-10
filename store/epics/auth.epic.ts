import { ofType, combineEpics } from "redux-observable";
import { of, concat } from "rxjs";
import { map, catchError, exhaustMap, switchMap } from "rxjs/operators";

import {
  loginRequested,
  profileRequested,
  setLoading,
  loginFailed,
  profileSuccess,
} from "@/store/slices/authSlice";
import { loginApi, fetchUserApi } from "@/services/auth.service";

/**
 * LOGIN:
 * - exhaustMap: Nếu đang login, click lần nữa sẽ bị bỏ qua (tránh đúp request).
 * - loginApi nên trả Observable<{ id: number }>.
 */
const loginEpic = (action$: any) =>
  action$.pipe(
    ofType(loginRequested.type),
    exhaustMap((action: ReturnType<typeof loginRequested>) => {
      const { username, password } = action.payload;

      // Phát tín hiệu loading trước khi gọi API
      return concat(
        of(setLoading("pending")),
        loginApi({ username, password }).pipe(
          switchMap((res: any) => {
            // Nếu service chưa map sẵn, lấy từ res.response.id
            const id = res?.id ?? res?.response?.id;
            if (!id) {
              return of(
                loginFailed(
                  "Login thành công nhưng không nhận được id người dùng."
                )
              );
            }
            // Chuyển sang bước lấy profile
            return of(profileRequested({ id }));
          }),
          catchError((err) =>
            of(
              loginFailed(
                err?.response?.message || err?.message || "Login failed"
              )
            )
          )
        )
      );
    })
  );

/**
 * FETCH PROFILE:
 * - switchMap: nếu có yêu cầu lấy profile mới, hủy yêu cầu cũ.
 * - fetchUserApi nên trả Observable<User> (ajax.getJSON).
 * - Map đầy đủ field cho AuthUser để trang Profile hiển thị.
 */
const profileEpic = (action$: any) =>
  action$.pipe(
    ofType(profileRequested.type),
    switchMap((action: ReturnType<typeof profileRequested>) =>
      fetchUserApi(action.payload.id).pipe(
        map((profile: any) => {
          // Chuẩn hoá dữ liệu từ DummyJSON
          const user = {
            id: profile?.id,
            username: profile?.username,
            email: profile?.email,
            image: profile?.image,

            // Các trường bổ sung mà Profile cần
            birthDate: profile?.birthDate ?? "", // "YYYY-MM-DD"
            gender: profile?.gender ?? "",

            address: {
              address: profile?.address?.address,
              city: profile?.address?.city,
              state: profile?.address?.state,
            },

            company: {
              address: {
                address: profile?.company?.address?.address,
                city: profile?.company?.address?.city,
                state: profile?.company?.address?.state,
              },
            },
          };

          return profileSuccess(user);
        }),
        catchError((err) =>
          of(
            loginFailed(
              err?.response?.message || err?.message || "Fetch profile failed"
            )
          )
        )
      )
    )
  );

export const authEpic = combineEpics(loginEpic, profileEpic);
