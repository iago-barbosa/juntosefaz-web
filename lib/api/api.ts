const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export async function request<T>(
  path: string,
  options?: RequestInit,
): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  if (!res.ok) {
    const data = await res.json().catch(() => null);
    throw new Error(data?.error ?? "Erro ao comunicar com o servidor");
  }

  return res.json() as Promise<T>;
}
