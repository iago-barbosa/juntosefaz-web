import { ProductCard } from "@/components/ProductCard/ProductCard";
import { getProducts } from "@/lib/api/product";

export default async function Home() {
  const products = await getProducts();

  if (products.length === 0) {
    return (
      <main className="mx-auto flex max-w-6xl flex-col items-center gap-3 p-8 text-center">
        <h1 className="text-3xl font-bold text-primary">
          Nenhum produto encontrado
        </h1>
        <p className="text-muted">Tente novamente mais tarde.</p>
      </main>
    );
  }

  return (
    <main>
      <div className=" grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 m-3">
        {products.map((product) => (
          <ProductCard product={product} key={product.id} />
        ))}
      </div>
    </main>
  );
}
