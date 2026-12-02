"use client";

import { useCartContext } from "@/context/CartContext";
import Link from "next/link";

export function CartLink() {
  const { totalItems } = useCartContext();

  return (
    <Link
      href="/cart"
      aria-label={`Carrinho, ${totalItems} ${totalItems === 1 ? "produto" : "produtos"}`}
      className="flex items-center gap-2 text-sm font-medium text-white hover:text-border"
    >
      Carrinho
      {totalItems > 0 && (
        <span className="rounded-full bg-accent px-2 py-1 text-xs font-bold text-white">
          {totalItems}
        </span>
      )}
    </Link>
  );
}
