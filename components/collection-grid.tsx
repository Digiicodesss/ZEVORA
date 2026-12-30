"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { QuickViewModal } from "@/components/quick-view-modal";
import { products, type Product } from "@/lib/products";

export function CollectionGrid({ limit }: { limit?: number }) {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const displayed = limit
    ? products.filter((p) => p.featured).slice(0, limit)
    : products;

  return (
    <section
      id="collection"
      className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-24"
    >
      <div className="mb-12 flex flex-col items-start justify-between gap-5 border-b border-border-gold pb-8 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-gold">
            {limit ? "Featured Arrivals" : "Exclusive Works"}
          </p>
          <h2 className="mt-2 font-brand text-3xl font-normal tracking-[0.12em] uppercase text-foreground sm:text-4xl">
            {limit ? "Curated Signatures" : "The Zevora Vault"}
          </h2>
        </div>

        <Link
          href="/shop"
          className="group inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.2em] uppercase text-gold-light transition-opacity hover:opacity-75"
        >
          <span>View All ({products.length})</span>
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
            strokeWidth={1.5}
          />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {displayed.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            priority={index < 4}
            onQuickView={setQuickViewProduct}
          />
        ))}
      </div>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </section>
  );
}
