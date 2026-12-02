import type {
  OrderWithPayment,
  CreatedOrder,
  CreateOrderBody,
} from "@/types/orders";
import { request } from "./api";

export function postOrder(body: CreateOrderBody) {
  return request<CreatedOrder>("/orders", {
    method: "POST",
    body: JSON.stringify(body),
  });
}

export function getOrder(id: number) {
  return request<OrderWithPayment>(`/orders/${id}`, {
    cache: "no-store",
  });
}

export function simulatePayment(id: number) {
  return request<OrderWithPayment>(`/orders/${id}/simulate-payment`, {
    method: "POST",
  });
}

export function getOrders() {
  return request<OrderWithPayment[]>("/orders", {
    cache: "no-store",
  });
}
