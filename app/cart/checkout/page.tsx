"use client";

import { EmptyCart } from "@/components/EmptyCart/EmptyCart";
import { LoadingScreen } from "@/components/LoadingScreen/LoadingScreen";
import { useCartContext } from "@/context/CartContext";
import { ApiError } from "@/lib/api/api";
import { postOrder } from "@/lib/api/order";
import { maskZip } from "@/lib/maskZip";
import { fetchAddressByZip } from "@/lib/viaCep";
import { useRouter } from "next/navigation";
import { FormEvent, useRef, useState } from "react";
import { getShipping } from "@/lib/api/shipping";
import { formatPrice } from "@/lib/format";

type AddressForm = {
  zipCode: string;
  street: string;
  number: string;
  complement: string;
  neighborhood: string;
  city: string;
  state: string;
};

const emptyForm: AddressForm = {
  zipCode: "",
  street: "",
  number: "",
  complement: "",
  neighborhood: "",
  city: "",
  state: "",
};

function buildAddress(address: AddressForm) {
  const complement = address.complement.trim()
    ? ` - ${address.complement.trim()}`
    : "";
  const neighborhood = address.neighborhood.trim()
    ? `, ${address.neighborhood.trim()}`
    : "";
  return `${address.street.trim()}, ${address.number.trim()}${complement}${neighborhood}, ${address.city.trim()}/${address.state.trim()}`;
}

const commonInputClass =
  "rounded-lg border border-border px-4 py-3 text-base focus-visible:outline-2 focus-visible:outline-primary read-only:bg-background";
const commonLabelClass = "text-sm font-medium text-foreground";

export default function CheckoutPage() {
  const router = useRouter();
  const { products, subtotalCents, clear, loaded } = useCartContext();
  const [form, setForm] = useState<AddressForm>(emptyForm);
  const [zipStatus, setZipStatus] = useState<
    "idle" | "loading" | "found" | "notFound" | "failed"
  >("idle");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const numberRef = useRef<HTMLInputElement>(null);
  const [shippingCents, setShippingCents] = useState<number | null>(null);
  const [shippingError, setShippingError] = useState<string | null>(null);
  const [streetLocked, setStreetLocked] = useState(false);

  if (!loaded) return <LoadingScreen />;
  if (products.length === 0) return <EmptyCart />;

  function updateField(field: keyof AddressForm, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function loadShipping(zip: string) {
    setShippingError(null);
    try {
      const { shippingFeeCents } = await getShipping(zip, subtotalCents);
      setShippingCents(shippingFeeCents);
    } catch (err) {
      setShippingCents(null);
      setShippingError(
        err instanceof ApiError && err.status === 400
          ? "Ainda não entregamos nesse CEP."
          : "Não foi possível calcular o frete.",
      );
    }
  }

  async function handleZipChange(value: string) {
    const masked = maskZip(value);
    updateField("zipCode", masked);

    if (masked.replace(/\D/g, "").length !== 8) {
      setZipStatus("idle");
      setShippingCents(null);
      setStreetLocked(false);
      setShippingError(null);
      return;
    }

    loadShipping(masked);
    setZipStatus("loading");
    try {
      const found = await fetchAddressByZip(masked);
      if (!found) {
        setStreetLocked(false);
        setZipStatus("notFound");
        return;
      }
      setForm((prev) => ({ ...prev, ...found }));
      setStreetLocked(!!found.street);
      setZipStatus("found");
      numberRef.current?.focus();
    } catch {
      setZipStatus("failed");
      setStreetLocked(false);
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    if (form.zipCode.replace(/\D/g, "").length !== 8)
      return setError("CEP deve ter 8 digitos.");
    if (zipStatus === "notFound") return setError("CEP não encontrado.");
    if (shippingCents === null)
      return setError(shippingError ?? "Informe um CEP válido.");
    if (!form.street.trim()) return setError("Informe a rua.");
    if (!form.number.trim()) return setError("Informe o número.");
    if (!form.city.trim() || !form.state.trim())
      return setError("Informe cidade e UF.");

    setSubmitting(true);
    try {
      const order = await postOrder({
        items: products.map((p) => ({
          productId: p.productId,
          quantity: p.quantity,
        })),
        address: buildAddress(form),
        zipCode: form.zipCode,
      });
      router.push(`/orders/${order.orderId}`);
      clear();
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : "Não foi possivel criar o pedido",
      );
      setSubmitting(false);
    }
  }

  return (
    <main className="mx-auto max-w-2xl p-4">
      <h1 className="mb-6 text-2xl font-bold">Entrega</h1>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="flex flex-col gap-4 rounded-xl border border-border bg-surface p-4 shadow-card"
      >
        <div className="flex flex-col gap-1">
          <label htmlFor="zipCode" className="text-sm font-medium">
            CEP
          </label>
          <input
            id="zipCode"
            inputMode="numeric"
            autoComplete="postal-code"
            placeholder="00000-000"
            value={form.zipCode}
            onChange={(e) => handleZipChange(e.target.value)}
            aria-describedby="zip-status"
            className={commonInputClass}
          />
          <p id="zip-status" aria-live="polite" className={commonLabelClass}>
            {zipStatus === "loading" && "Buscando endereço..."}
            {zipStatus === "notFound" && (
              <span className="text-danger">CEP não encontrado.</span>
            )}
            {zipStatus === "failed" &&
              "Não foi possível buscar o CEP. Preencha o endereço manualmente."}
          </p>
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="street" className={commonLabelClass}>
            Rua
          </label>
          <input
            id="street"
            value={form.street}
            onChange={(e) => updateField("street", e.target.value)}
            readOnly={streetLocked}
            className={commonInputClass}
          />
        </div>

        <div className="grid grid-cols-[120px_1fr] gap-3">
          <div className="flex flex-col gap-1">
            <label htmlFor="number" className={commonLabelClass}>
              Número
            </label>
            <input
              id="number"
              ref={numberRef}
              value={form.number}
              onChange={(e) => updateField("number", e.target.value)}
              className={commonInputClass}
            />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="complement" className={commonLabelClass}>
              Complemento (opcional)
            </label>
            <input
              id="complement"
              value={form.complement}
              onChange={(e) => updateField("complement", e.target.value)}
              className={commonInputClass}
            />
          </div>
        </div>

        <div className="grid grid-cols-[1fr_90px] gap-4">
          <div className="flex flex-col gap-1">
            <label htmlFor="city" className={commonLabelClass}>
              Cidade
            </label>
            <input
              id="city"
              value={form.city}
              onChange={(e) => updateField("city", e.target.value)}
              className={commonInputClass}
            />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="state" className={commonLabelClass}>
              Estado
            </label>
            <input
              id="state"
              value={form.state}
              onChange={(e) => updateField("state", e.target.value)}
              className={commonInputClass}
            />
          </div>
        </div>

        {error && (
          <p
            role="alert"
            className="rounded-lg bg-danger-bg px-3 py-2 text-sm text-danger"
          >
            {error}
          </p>
        )}

        <div className="flex flex-col gap-2 border-t border-border pt-4">
          <div className="flex justify-between">
            <span className="text-muted">Subtotal</span>
            <span>{formatPrice(subtotalCents)}</span>
          </div>
          <div className="flex justify-between" aria-live="polite">
            <span className="text-muted">Frete</span>
            <span>
              {shippingError ? (
                <span className="text-danger">Indisponível</span>
              ) : shippingCents === null ? (
                "Informe o CEP"
              ) : shippingCents === 0 ? (
                <span className="font-semibold text-success">Grátis</span>
              ) : (
                formatPrice(shippingCents)
              )}
            </span>
          </div>
          <div className="flex justify-between text-lg font-bold">
            <span>Total</span>
            <span className="text-primary">
              {formatPrice(subtotalCents + (shippingCents ?? 0))}
            </span>
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting || zipStatus === "loading"}
          className="rounded-lg bg-primary px-6 py-3 font-semibold text-white hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
        >
          {submitting ? "Gerando Pix..." : "Gerar Pix"}
        </button>
      </form>
    </main>
  );
}
