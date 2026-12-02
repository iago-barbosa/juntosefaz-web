import Link from "next/link";

export function EmptyCart() {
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
