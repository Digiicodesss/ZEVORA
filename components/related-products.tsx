import { ProductCard } from "@/components/product-card";
import { getRelatedProducts, type Product } from "@/lib/products";

export function RelatedProducts({ product }: { product: Product }) {
  const related = getRelatedProducts(product, 4);

  return (
    <section className="mx-auto max-w-7xl border-t border-border-gold px-5 py-20 sm:px-8 lg:px-12">
      <div className="mb-10">
        <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-gold">
          Complementary Creations
        </p>
        <h2 className="mt-2 font-brand text-2xl tracking-[0.12em] uppercase text-foreground sm:text-3xl">
          You May Also Admire
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {related.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </section>
  );
}
