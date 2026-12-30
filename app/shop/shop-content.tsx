"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { ProductImage } from "@/components/product-image";
import { QuickViewModal } from "@/components/quick-view-modal";
import {
  CATEGORIES,
  getProductsByCategory,
  type Product,
} from "@/lib/products";
import { cn } from "@/lib/utils";

type SortKey = "featured" | "newest" | "price-asc" | "price-desc";
type PriceFilter = "all" | "under-1k" | "1k-5k" | "over-5k";

function sortProducts(list: Product[], sort: SortKey): Product[] {
  const copy = [...list];
  if (sort === "price-asc") return copy.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") return copy.sort((a, b) => b.price - a.price);
  if (sort === "newest") {
    return copy.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));
  }
  return copy;
}

export function ShopContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlCategory = searchParams.get("category") ?? "All";
  const urlQuery = searchParams.get("q") ?? "";

  const activeCategory = useMemo(() => {
    if (!urlCategory || urlCategory.toLowerCase() === "all") return "All";
    const matched = CATEGORIES.find(
      (cat) => cat.toLowerCase() === urlCategory.trim().toLowerCase()
    );
    return matched ?? "All";
  }, [urlCategory]);

  const [sortBy, setSortBy] = useState<SortKey>("featured");
  const [priceFilter, setPriceFilter] = useState<PriceFilter>("all");
  const [searchTerm, setSearchTerm] = useState(urlQuery);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const filteredProducts = useMemo(() => {
    let list = getProductsByCategory(
      activeCategory === "All" ? null : activeCategory
    );

    const q = searchTerm.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.materials.toLowerCase().includes(q) ||
          p.madeIn.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    if (priceFilter === "under-1k") {
      list = list.filter((p) => p.price < 1000);
    } else if (priceFilter === "1k-5k") {
      list = list.filter((p) => p.price >= 1000 && p.price <= 5000);
    } else if (priceFilter === "over-5k") {
      list = list.filter((p) => p.price > 5000);
    }

    return sortProducts(list, sortBy);
  }, [activeCategory, searchTerm, priceFilter, sortBy]);

  const selectCategory = (category: string) => {
    const params = new URLSearchParams();
    if (category !== "All") params.set("category", category);
    if (searchTerm.trim()) params.set("q", searchTerm.trim());
    const qs = params.toString();
    router.replace(qs ? `/shop?${qs}` : "/shop", { scroll: false });
  };

  return (
    <>
      <section className="relative flex min-h-[36vh] w-full items-end overflow-hidden border-b border-border-gold bg-surface">
        <ProductImage
          src="/images/shop-hero.jpg"
          alt="Zevora curated archive gallery"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-50"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/55 to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-10 pt-32 sm:px-8 lg:px-12">
          <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-gold">
            Haute Collection
          </p>
          <h1 className="mt-2 font-brand text-3xl font-normal tracking-[0.1em] uppercase text-foreground sm:text-5xl">
            {activeCategory === "All" ? "All Creations" : activeCategory}
          </h1>
        </div>
      </section>

      {/* Responsive Non-Colliding Filter Bar */}
      <section className="border-b border-border bg-surface/50">
        <div className="mx-auto max-w-7xl space-y-4 px-4 py-5 sm:px-8 lg:px-12">
          <div
            role="tablist"
            aria-label="Filter collection by category"
            className="no-scrollbar flex flex-nowrap items-center justify-start gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:gap-2.5 sm:overflow-visible sm:pb-0 md:gap-3"
          >
            {["All", ...CATEGORIES].map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => selectCategory(cat)}
                  className={cn(
                    "min-w-0 shrink-0 whitespace-nowrap border px-3 py-2 text-[11px] font-medium tracking-[0.12em] uppercase transition-colors sm:px-4 sm:text-[10px] sm:tracking-[0.18em]",
                    isActive
                      ? "border-gold bg-gold text-background"
                      : "border-border text-foreground/85 hover:border-gold hover:text-gold-light"
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-3 border-t border-border/60 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex max-w-sm flex-1 items-center">
              <Search
                className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-muted"
                strokeWidth={1.5}
              />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Filter by name, material, origin..."
                aria-label="Filter collection by keyword"
                className="h-9 w-full border border-border bg-surface pl-9 pr-8 text-xs text-foreground placeholder:text-muted/70 focus:border-gold focus:outline-none"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  aria-label="Clear filter"
                  className="absolute right-2 text-muted hover:text-gold-light"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <span className="whitespace-nowrap text-[10px] tracking-[0.18em] uppercase text-muted">
                {filteredProducts.length}{" "}
                {filteredProducts.length === 1 ? "creation" : "creations"}
              </span>

              <select
                aria-label="Filter by price range"
                value={priceFilter}
                onChange={(e) => setPriceFilter(e.target.value as PriceFilter)}
                className="h-9 border border-border-gold bg-surface px-3 text-[10px] font-medium tracking-[0.14em] uppercase text-foreground focus:border-gold focus:outline-none"
              >
                <option value="all">All Prices</option>
                <option value="under-1k">Under $1,000</option>
                <option value="1k-5k">$1,000 – $5,000</option>
                <option value="over-5k">Over $5,000</option>
              </select>

              <select
                aria-label="Sort creations"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortKey)}
                className="h-9 border border-border-gold bg-surface px-3 text-[10px] font-medium tracking-[0.14em] uppercase text-foreground focus:border-gold focus:outline-none"
              >
                <option value="featured">Sort: Featured</option>
                <option value="newest">Sort: Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center">
            <p className="font-editorial text-3xl text-foreground">
              No creations match your filters
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchTerm("");
                setPriceFilter("all");
                selectCategory("All");
              }}
              className="mt-6 border border-gold px-7 py-3 text-[11px] font-medium tracking-[0.2em] uppercase text-gold-light hover:bg-gold hover:text-background"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                priority={index < 4}
                onQuickView={setQuickViewProduct}
              />
            ))}
          </div>
        )}
      </section>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </>
  );
}
