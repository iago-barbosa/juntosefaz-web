import type { CatalogProduct } from "@/types/products";
import Link from "next/link";
import NextImage from "next/image";
import { formatPrice } from "@/lib/format";

type ProductCardProps = {
  product: CatalogProduct;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      href={`/products/${product.id}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-border bg-surface shadow-card transition-shadow hover:shadow-card-hover"
    >
      <div className="relative aspect-square bg-background">
        {product.image_url ? (
          <NextImage
            src={product.image_url}
            alt={product.name}
            fill
            unoptimized
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-muted">
            Sem Imagem
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <h2 className="font-semibold text-foreground">{product.name}</h2>
        {product.description && (
          <p className="text-sm text-muted">{product.description}</p>
        )}
        <p className="text-sm text-muted">
          {product.color ?? "Preto"} - {product.material}
        </p>
        <p className="mt-auto text-lg font-bold text-primary">
          {formatPrice(product.price_cents)}
        </p>
      </div>
    </Link>
  );
}
