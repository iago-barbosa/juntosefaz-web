import { getOrders } from "@/lib/api/order";
import { formatPrice } from "@/lib/format";
import { getViewStatus, statusInfo } from "@/lib/orderStatus";
import Link from "next/link";

export default async function OrdersPage() {
  const orders = await getOrders();

  if (orders.length === 0) {
    return (
      <main className="mx-auto flex max-w-6xl flex-col items-center gap-3 p-8 text-center">
        <h1 className="text-3xl font-bold text-primary">
          Você ainda não fez pedidos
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

  return (
    <main className="mx-auto w-full max-w-3xl p-4">
      <h1 className="mb-6 text-2xl font-bold">Meus pedidos</h1>
      <div className="flex flex-col gap-3">
        {orders.map((order) => {
          const status = statusInfo[getViewStatus(order)];
          return (
            <Link
              key={order.id}
              className="flex items-center justify-between gap-4 rounded-xl border border-border bg-surface p-4 shadow-card transition-shadow hover:shadow-card-hover"
              href={`/orders/${order.id}`}
            >
              <div>
                <h2 className="text-lg font-semibold">Pedido #{order.id}</h2>
                <p className="text-sm text-muted">
                  {new Date(order.created_at).toLocaleDateString("pt-BR")}
                </p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <span
                  className={`rounded-full px-3 py-1 text-sm font-semibold ${status.className}`}
                >
                  {status.label}
                </span>
                <p className="font-semibold text-primary">
                  {formatPrice(order.total_cents)}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
