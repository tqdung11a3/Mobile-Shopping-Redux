import { getJSON } from "./api";
import { Observable } from "rxjs";

export type Product = {
  id: number;
  title: string;
  price: number;
  description?: string;
  rating?: number;
  thumbnail?: string;
  images?: string[];
};

export type ProductsResponse = { products: Product[] };

export const fetchProductsApi = (): Observable<ProductsResponse> =>
  getJSON<ProductsResponse>("/products/category/smartphones");

export const fetchProductByIdApi = (id: number): Observable<Product> =>
  getJSON<Product>(`/products/category/smartphones/${id}`);
