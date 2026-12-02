import Link from "next/link";
import { CartLink } from "../CartLink/CartLink";

export const Header = () => {
  return (
    <header className="bg-ink border-b-2 border-accent">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-lg font-bold text-white">
          Hatake Prints
        </Link>

        <nav aria-label="Principal" className="flex items-center gap-4">
          <Link
            href="/orders"
            className="text-sm font-medium text-white hover:text-border"
          >
            Meus Pedidos
          </Link>
          <CartLink />
        </nav>
      </div>
    </header>
  );
};
