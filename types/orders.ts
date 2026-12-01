import type { PaymentStatus } from "./payments";

export type OrderStatus = "pending" | "paid" | "canceled";

export type CreatedOrder = {
  orderId: number;
  subtotalCents: number;
  shippingCents: number;
  totalCents: number;
  pixCode: string;
  expiresAt?: string;
};

export type OrderItemInput = {
  productId: number;
  quantity: number;
};

export type CreateOrderBody = {
  items: OrderItemInput[];
  address: string;
  zipCode: string;
};

export type OrderWithPayment = {
  id: number;
  order_status: OrderStatus;
  subtotal_cents: number;
  shipping_cents: number;
  total_cents: number;
  created_at: string;
  payment_status: PaymentStatus | null;
  pix_copy_paste: string | null;
  pix_expires_at: string | null;
};
