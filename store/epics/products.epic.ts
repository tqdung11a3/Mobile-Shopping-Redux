import { ofType, combineEpics } from "redux-observable";
import { mergeMap, map, catchError, of } from "rxjs";
import {
  fetchProductsRequested,
  fetchProductsSucceeded,
  fetchProductsFailed,
  fetchProductByIdRequested,
  fetchProductByIdSucceeded,
  fetchProductByIdFailed,
} from "@/store/slices/productsSlice";
import {
  fetchProductsApi,
  fetchProductByIdApi,
} from "@/services/products.service";

const fetchProductsEpic = (action$: any) =>
  action$.pipe(
    ofType(fetchProductsRequested.type),
    mergeMap(() =>
      fetchProductsApi().pipe(
        map((res) => fetchProductsSucceeded(res.products ?? [])),
        catchError((err) =>
          of(
            fetchProductsFailed(
              err?.response?.message || "Load products failed"
            )
          )
        )
      )
    )
  );

const fetchProductByIdEpic = (action$: any) =>
  action$.pipe(
    ofType(fetchProductByIdRequested.type),
    mergeMap((action: ReturnType<typeof fetchProductByIdRequested>) =>
      fetchProductByIdApi(action.payload.id).pipe(
        map((p) => fetchProductByIdSucceeded(p)),
        catchError((err) =>
          of(
            fetchProductByIdFailed(
              err?.response?.message || "Load product failed"
            )
          )
        )
      )
    )
  );

export const productsEpic = combineEpics(
  fetchProductsEpic,
  fetchProductByIdEpic
);
