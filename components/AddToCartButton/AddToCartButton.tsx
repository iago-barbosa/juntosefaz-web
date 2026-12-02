"use client";

import { useCartContext } from "@/context/CartContext";
import type { CatalogProduct } from "@/types/products";
import { useState } from "react";

type AddToCartButtonProps = { product: CatalogProduct };

export function AddToCartButton({ product }: AddToCartButtonProps) {
  const { addItem } = useCartContext();
  const [added, setAdded] = useState(false);

  function handleClick() {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-live="polite"
      className="hover:shadow-card-hover transition w-full rounded-lg bg-primary px-6 py-3 font-semibold text-white hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:w-auto md:self-start cursor-pointer"
    >
      {added ? "Adicionado" : "Adicionar ao Carrinho"}
    </button>
  );
}
