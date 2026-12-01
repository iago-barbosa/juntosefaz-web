"use client";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ reset }: ErrorPageProps) {
  return (
    <main className="mx-auto max-w-6xl p-4 text-center">
      <h1 className="text-xl font-bold">Não foi possível carregar a página</h1>
      <p className="text-muted">Tente novamente em alguns instantes.</p>
      <button
        onClick={reset}
        className="mt-4 rounded-lg bg-primary px-4 py-2 text-white hover:bg-primary-hover"
      >
        Tentar novamente
      </button>
    </main>
  );
}
