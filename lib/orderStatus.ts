import type { OrderWithPayment } from "@/types/orders";

export const statusInfo = {
  pending: {
    label: "Aguardando pagamento",
    className: "bg-warning-bg text-warning",
  },
  paid: { label: "Pago", className: "bg-success-bg text-success" },
  expired: { label: "Pix expirado", className: "bg-danger-bg text-danger" },
  failed: {
    label: "Pagamento recusado",
    className: "bg-danger-bg text-danger",
  },
} as const;

export type ViewStatus = keyof typeof statusInfo;

export function getViewStatus(order: OrderWithPayment): ViewStatus {
  if (order.order_status === "paid") return "paid";
  if (order.payment_status === "failed") return "failed";

  const expired =
    order.payment_status === "expired" ||
    (order.pix_expires_at !== null &&
      new Date(order.pix_expires_at) < new Date());
  return expired ? "expired" : "pending";
}
