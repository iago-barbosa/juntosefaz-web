"use client";

import type { CartItem, CatalogProduct } from "@/types/products";
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

type CartContextValue = {
  products: CartItem[];
  addItem: (product: CatalogProduct) => void;
  removeItem: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clear: () => void;
  totalItems: number;
  subtotalCents: number;
  loaded: boolean;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<CartItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setProducts(JSON.parse(saved));
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  }, [products, loaded]);

  function addItem(product: CatalogProduct) {
    setProducts((prev) => {
      const found = prev.find((item) => item.productId === product.id);
      if (found) {
        return prev.map((item) =>
          item.productId === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          quantity: 1,
          name: product.name,
          image_url: product.image_url,
          price_cents: product.price_cents,
        },
      ];
    });
  }

  function removeItem(productId: number) {
    setProducts((prev) => prev.filter((item) => item.productId !== productId));
  }

  function updateQuantity(productId: number, quantity: number) {
    if (quantity < 1) return removeItem(productId);
    setProducts((prev) =>
      prev.map((item) =>
        item.productId === productId ? { ...item, quantity } : item,
      ),
    );
  }

  const totalItems = products.reduce((sum, item) => sum + item.quantity, 0);
  const subtotalItems = products.reduce(
    (sum, item) => sum + item.price_cents * item.quantity,
    0,
  );

  return (
    <CartContext.Provider
      value={{
        products,
        addItem,
        removeItem,
        updateQuantity,
        clear: () => setProducts([]),
        totalItems,
        subtotalCents: subtotalItems,
        loaded,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCartContext() {
  const ctx = useContext(CartContext);
  if (!ctx)
    throw new Error("useCartContext precisa estar dentro do CartProvider");
  return ctx;
}
