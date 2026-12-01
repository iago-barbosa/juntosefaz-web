import type { CatalogProduct } from "@/types/products";
import { request } from "./api";

export function getProducts() {
  return request<CatalogProduct[]>("/products", { cache: "no-store" });
}

export function getProduct(id: number) {
  return request<CatalogProduct>(`/products/${id}`, { cache: "no-store" });
}
