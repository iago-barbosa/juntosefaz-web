"use client";

import { useCartContext } from "@/context/CartContext";
import Link from "next/link";
import Image from "next/image";
import { formatPrice } from "@/lib/format";

export default function CartPage() {
  const { products, updateQuantity, removeItem, subtotalCents, loaded } =
    useCartContext();

  if (!loaded) {
    return (
      <main className="mx-auto max-w-6xl p-4 text-muted">Carregando...</main>
    );
  }
  if (products.length === 0) {
    return (
      <main className="mx-auto flex max-w-6xl flex-col items-center gap-3 p-8 text-center">
        <h1 className="text-3xl font-bold text-primary">
          Seu carrinho está vazio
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
    <main className="mx-auto max-w-6xl p-4">
      <h1 className="mb-6 text-2xl font-bold">Seu Carrinho</h1>

      <div className="grid gap-6 md:grid-cols-[1fr_320px]">
        <ul className="flex flex-col gap-4">
          {products.map((p) => (
            <li
              key={p.productId}
              className="flex flex-col gap-2 rounded-xl border border-border bg-surface p-3"
            >
              <div className="flex justify-between gap-2">
                <p className="text-xl font-semibold">{p.name}</p>
                <span className="text-xl text-primary font-semibold">
                  {formatPrice(p.price_cents * p.quantity)}
                </span>
              </div>
              <div className="flex gap-4">
                <div className="relative size-20 shrink-0 overflow-hidden rounded-lg bg-background">
                  {p.image_url && (
                    <Image
                      src={p.image_url}
                      alt={p.name}
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => updateQuantity(p.productId, p.quantity - 1)}
                    aria-label={`Diminuir a quantidade de ${p.name}`}
                    className="cursor-pointer size-8 rounded-lg border border-border hover:bg-background"
                  >
                    -
                  </button>
                  <span aria-live="polite" className="w-8 text-center">
                    {p.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(p.productId, p.quantity + 1)}
                    aria-label={`Aumentar a quantidade de ${p.name}`}
                    className="cursor-pointer size-8 rounded-lg border border-border hover:bg-background disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={p.quantity >= 1000}
                  >
                    +
                  </button>
                  <button
                    type="button"
                    onClick={() => removeItem(p.productId)}
                    className="ml-auto text-sm text-danger cursor-pointer"
                  >
                    Remover
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="flex h-fit flex-col gap-3 rounded-xl">
          <h2 className="font-semibold">Resumo</h2>
          <div className="flex justify-between">
            <span className="text-muted">Subtotal</span>
            <span className="font-semibold">{formatPrice(subtotalCents)}</span>
          </div>
          <p className="text-sm text-muted">
            Frete calculado pelo CEP no próximo passo
          </p>
          <Link
            href="/cart/checkout"
            className="rounded-lg bg-primary px-6 py-3 text-center font-semibold text-white hover:bg-primary-hover"
          >
            Finalizar compra
          </Link>
        </aside>
      </div>
    </main>
  );
}
