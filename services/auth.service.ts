import { getJSON, postJSON } from "./api";
import { map } from "rxjs/operators";
import { Observable } from "rxjs";

export type LoginPayload = { username: string; password: string };

export const loginApi = (data: LoginPayload): Observable<{ id: number }> =>
  postJSON<{ id: number }>("/auth/login", data).pipe(
    map((res) => res.response)
  );

export const fetchUserApi = (id: number): Observable<any> =>
  getJSON(`/users/${id}`);
