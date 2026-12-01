import { ProductCard } from "@/components/ProductCard/ProductCard";
import { getProducts } from "@/lib/api/product";

export default async function Home() {
  const products = await getProducts();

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
