import Link from "next/link";

export const Header = () => {
  return (
    <header className="bg-ink border-b-2 border-accent">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-lg font-bold text-white">
          Hatake Prints
        </Link>

        <nav aria-label="Principal">
          <Link
            href="/cart"
            className="rounded-lg px-3 py-2 text-sm font-medium text-white hover:bg-white/10"
          >
            Carrinho
          </Link>
        </nav>
      </div>
    </header>
  );
};
