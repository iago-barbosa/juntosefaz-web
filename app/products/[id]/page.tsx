import { ApiError } from "@/lib/api/api";
import { getProduct } from "@/lib/api/product";
import { notFound } from "next/navigation";
import NextImage from "next/image";
import { formatPrice } from "@/lib/format";

type ProductPageProps = { params: Promise<{ id: string }> };

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const productId = Number(id);
  if (!Number.isInteger(productId) || productId <= 0) notFound();

  let product;
  try {
    product = await getProduct(productId);
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) notFound();
    throw err;
  }

  return (
    <main className="mx-auto max-w-6xl p-4">
      <div className="grid gap-8 md:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-xl bg-background border border-border">
          {product.image_url ? (
            <NextImage
              src={product.image_url}
              alt={product.name}
              fill
              unoptimized
              className="object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-muted">
              Sem Imagem
            </div>
          )}
        </div>
        <div className="flex flex-col gap-4 border border-border rounded-xl p-4 bg-surface">
          <h1 className="text-2xl font-bold">{product.name}</h1>
          <div className="flex flex-col gap-2 items-start">
            <p className="text-2xl font-semibold text-primary">
              {formatPrice(product.price_cents)}
            </p>
            <span className="rounded-full bg-success-bg px-3 py-1 text-xs text-success">
              Pagamento via Pix
            </span>
          </div>
          {product.description && <p>{product.description}</p>}
          <p className="text-sm text-muted">
            {product.color ?? "Preto"} - {product.material}
          </p>
          <button
            type="button"
            className=" hover:shadow-card-hover transition w-full rounded-lg bg-primary px-6 py-3 font-semibold text-white hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:w-auto md:self-start cursor-pointer"
          >
            Adicionar ao Carrinho
          </button>
          <ul className="flex flex-col gap-1 rounded-lg p-4 text-sm text-muted bg-background border border-border">
            <li>Enviado em até 3 dias úteis</li>
            <li>Frete calculado pelo CEP no checkout</li>
            <li>Frete grátis acima de R$ 100 para região Sul e Sudeste</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
