"use client";

import { LoadingScreen } from "@/components/LoadingScreen/LoadingScreen";
import { ApiError } from "@/lib/api/api";
import { getOrder, simulatePayment } from "@/lib/api/order";
import { formatPrice } from "@/lib/format";
import type { OrderWithPayment } from "@/types/orders";
import Link from "next/link";
import { useParams } from "next/navigation";
import { QRCodeSVG } from "qrcode.react";
import { useEffect, useState } from "react";

const POLLING_MS = 3000;

const statusInfo = {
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

type ViewStatus = keyof typeof statusInfo;

function getViewStatus(order: OrderWithPayment): ViewStatus {
  if (order.order_status === "paid") return "paid";
  if (order.payment_status === "failed") return "failed";

  const expired =
    order.payment_status === "expired" ||
    (order.pix_expires_at !== null &&
      new Date(order.pix_expires_at) < new Date());
  return expired ? "expired" : "pending";
}

export default function OrderPage() {
  const { id } = useParams<{ id: string }>();
  const orderId = Number(id);

  const [order, setOrder] = useState<OrderWithPayment | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [simulating, setSimulating] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!Number.isInteger(orderId) || orderId <= 0) {
      setNotFound(true);
      return;
    }

    getOrder(orderId)
      .then(setOrder)
      .catch((err) => {
        if (err instanceof ApiError && err.status === 404) setNotFound(true);
        else setLoadError("Não foi possível carregar o pedido.");
      });
  }, [orderId]);

  const viewStatus = order ? getViewStatus(order) : null;

  useEffect(() => {
    if (viewStatus !== "pending") return;

    const timer = setInterval(() => {
      getOrder(orderId)
        .then(setOrder)
        .catch(() => {});
    }, POLLING_MS);

    return () => clearInterval(timer);
  }, [viewStatus, orderId]);

  async function handleSimulate() {
    setActionError(null);
    setSimulating(true);
    try {
      const updated = await simulatePayment(orderId);
      setOrder(updated);
    } catch (err) {
      setActionError(
        err instanceof ApiError
          ? err.message
          : "Não foi possível simular o pagamento.",
      );
    } finally {
      setSimulating(false);
    }
  }

  async function handleCopy() {
    if (!order?.pix_copy_paste) return;
    try {
      await navigator.clipboard.writeText(order.pix_copy_paste);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setActionError(
        "Não foi possível copiar. Selecione o código manualmente.",
      );
    }
  }

  if (notFound) {
    return (
      <main className="mx-auto flex max-w-6xl flex-col items-center gap-3 p-8 text-center">
        <h1 className="text-3xl font-bold text-primary">
          Pedido não encontrado
        </h1>
        <Link
          href="/"
          className="rounded-lg bg-primary px-6 py-3 font-semibold text-white hover:bg-primary-hover"
        >
          Ver produtos
        </Link>
      </main>
    );
  }

  if (loadError) {
    return (
      <main className="mx-auto max-w-xl p-8 text-center text-danger">
        {loadError}
      </main>
    );
  }

  if (!order || !viewStatus)
    return <LoadingScreen label="Carregando pedido..." />;

  const status = statusInfo[viewStatus];

  return (
    <main className="mx-auto w-full max-w-2xl p-4">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Pedido #{order.id}</h1>
        <span
          aria-live="polite"
          className={`rounded-full px-3 py-1 text-sm font-semibold ${status.className}`}
        >
          {status.label}
        </span>
      </div>

      <div className="flex flex-col gap-6 rounded-xl border border-border bg-surface p-5 shadow-card">
        {viewStatus === "pending" && order.pix_copy_paste && (
          <section className="flex flex-col items-center gap-4 text-center">
            <h2 className="text-lg font-semibold">Pague com Pix</h2>

            <div className="rounded-lg border border-border bg-white p-3">
              <QRCodeSVG value={order.pix_copy_paste} size={180} />
            </div>

            {order.pix_expires_at && (
              <p className="text-sm text-muted">
                Válido até{" "}
                {new Date(order.pix_expires_at).toLocaleTimeString("pt-BR", {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            )}

            <div className="flex w-full flex-col gap-2">
              <p className="break-all rounded-lg bg-background p-3 text-left font-mono text-xs">
                {order.pix_copy_paste}
              </p>
              <button
                type="button"
                onClick={handleCopy}
                className="rounded-lg border border-primary px-4 py-2 font-semibold text-primary hover:bg-background"
              >
                {copied ? "Copiado" : "Copiar código Pix"}
              </button>
            </div>

            <button
              type="button"
              onClick={handleSimulate}
              disabled={simulating}
              className="cursor-pointer w-full rounded-lg bg-primary px-6 py-3 font-semibold text-white hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
            >
              {simulating ? "Simulando..." : "Simular pagamento (sandbox)"}
            </button>
            <p className="text-xs text-muted">
              A página atualiza sozinha quando o pagamento for confirmado.
            </p>
          </section>
        )}

        {viewStatus === "paid" && (
          <section className="text-center">
            <h2 className="text-xl font-bold text-success">
              Pagamento confirmado!
            </h2>
            <p className="mt-2 text-muted">
              Seu pedido entrou na fila de produção.
            </p>
          </section>
        )}

        {(viewStatus === "expired" || viewStatus === "failed") && (
          <section className="text-center">
            <p className="text-muted">
              Este Pix não pode mais ser pago. Faça um novo pedido pelo
              catálogo.
            </p>
          </section>
        )}

        {actionError && (
          <p
            role="alert"
            className="rounded-lg bg-danger-bg px-4 py-3 text-sm text-danger"
          >
            {actionError}
          </p>
        )}

        <dl className="flex flex-col gap-2 border-t border-border pt-4">
          <div className="flex justify-between">
            <dt className="text-muted">Subtotal</dt>
            <dd>{formatPrice(order.subtotal_cents)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted">Frete</dt>
            <dd>
              {order.shipping_cents === 0 ? (
                <span className="font-semibold text-success">Grátis</span>
              ) : (
                formatPrice(order.shipping_cents)
              )}
            </dd>
          </div>
          <div className="flex justify-between text-lg font-bold">
            <dt>Total</dt>
            <dd className="text-primary">{formatPrice(order.total_cents)}</dd>
          </div>
        </dl>

        <Link href="/" className="text-center text-sm text-primary underline">
          Continuar comprando
        </Link>
      </div>
    </main>
  );
}
