import { ajax } from "rxjs/ajax";
import type { AjaxResponse, AjaxRequest } from "rxjs/ajax";
import { Observable } from "rxjs";

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE?.replace(/\/+$/, "") ||
  "https://dummyjson.com";

const defaultHeaders: Record<string, string> = {
  "Content-Type": "application/json",
};

function buildUrl(path: string) {
  if (/^https?:\/\//i.test(path)) return path;
  return `${BASE_URL}/${path.replace(/^\/+/, "")}`;
}

/** GET JSON */
export function getJSON<T>(path: string, headers?: Record<string, string>) {
  return ajax.getJSON<T>(buildUrl(path), { ...defaultHeaders, ...headers });
}

/** POST JSON */
export function postJSON<T>(
  path: string,
  body?: unknown,
  headers?: Record<string, string>,
  extra?: Partial<AjaxRequest>
): Observable<AjaxResponse<T>> {
  return ajax<T>({
    url: buildUrl(path),
    method: "POST",
    headers: { ...defaultHeaders, ...headers },
    body,
    withCredentials: extra?.withCredentials,
    timeout: extra?.timeout,
    crossDomain: extra?.crossDomain,
  });
}

/** PUT JSON */
export function putJSON<T>(
  path: string,
  body?: unknown,
  headers?: Record<string, string>,
  extra?: Partial<AjaxRequest>
): Observable<AjaxResponse<T>> {
  return ajax<T>({
    url: buildUrl(path),
    method: "PUT",
    headers: { ...defaultHeaders, ...headers },
    body,
    withCredentials: extra?.withCredentials,
    timeout: extra?.timeout,
    crossDomain: extra?.crossDomain,
  });
}

/** DELETE */
export function deleteJSON<T>(
  path: string,
  headers?: Record<string, string>,
  extra?: Partial<AjaxRequest>
): Observable<AjaxResponse<T>> {
  return ajax<T>({
    url: buildUrl(path),
    method: "DELETE",
    headers: { ...defaultHeaders, ...headers },
    withCredentials: extra?.withCredentials,
    timeout: extra?.timeout,
    crossDomain: extra?.crossDomain,
  });
}
