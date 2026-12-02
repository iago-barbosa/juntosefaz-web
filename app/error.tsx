"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ reset }: ErrorPageProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function handleRetry() {
    startTransition(() => {
      router.refresh();
      reset();
    });
  }

  return (
    <main className="mx-auto max-w-6xl p-4 text-center">
      <h1 className="text-xl font-bold">Não foi possível carregar a página</h1>
      <p className="text-muted">Tente novamente em alguns instantes.</p>
      <button
        onClick={handleRetry}
        disabled={isPending}
        className="mt-4 rounded-lg bg-primary px-4 py-2 text-white hover:bg-primary-hover cursor-pointer"
      >
        {isPending ? "Recarregando..." : "Tentar novamente"}
      </button>
    </main>
  );
}
