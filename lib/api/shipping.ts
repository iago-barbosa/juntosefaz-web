import { request } from "./api";

type ShippingEstimate = { shippingFeeCents: number };

export function getShipping(zipCode: string, subtotalCents: number) {
  const params = new URLSearchParams({
    zipCode: zipCode.replace(/\D/g, ""),
    subtotalCents: String(subtotalCents),
  });

  return request<ShippingEstimate>(`/shipping?${params}`, {
    cache: "no-store",
  });
}
