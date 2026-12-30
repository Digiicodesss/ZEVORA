"use client";

import Link from "next/link";
import { Heart, ShoppingBag, Trash2 } from "lucide-react";
import { ProductImage } from "@/components/product-image";
import { useWishlist } from "@/components/wishlist-provider";
import { formatPrice } from "@/lib/utils";

export default function WishlistPage() {
  const {
    wishlistProducts,
    wishlistCount,
    hydrated,
    removeFromWishlist,
    moveItemToCart,
    clearWishlist,
  } = useWishlist();

  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-28 sm:px-8 sm:pt-32 lg:px-12">
      <div className="flex flex-col items-start justify-between gap-4 border-b border-border-gold pb-8 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-gold">
            Private Selection
          </p>
          <h1 className="mt-2 font-brand text-3xl font-normal tracking-[0.1em] uppercase text-foreground sm:text-5xl">
            Your Wishlist
          </h1>
          <p className="mt-2 text-sm text-muted">
            {hydrated
              ? `${wishlistCount} ${wishlistCount === 1 ? "creation" : "creations"} — ordered strictly by the sequence you saved them.`
              : "Loading saved creations..."}
          </p>
        </div>

        {hydrated && wishlistCount > 0 && (
          <button
            type="button"
            onClick={clearWishlist}
            className="text-[11px] font-medium tracking-[0.2em] uppercase text-muted underline-offset-4 hover:text-gold-light hover:underline"
          >
            Clear Wishlist
          </button>
        )}
      </div>

      {!hydrated ? (
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="space-y-3">
              <div className="aspect-[3/4] w-full animate-pulse bg-surface" />
              <div className="h-4 w-2/3 animate-pulse bg-surface" />
            </div>
          ))}
        </div>
      ) : wishlistProducts.length === 0 ? (
        <div className="mt-16 flex flex-col items-center border border-border-gold bg-surface/50 px-6 py-20 text-center">
          <Heart className="h-10 w-10 text-gold/75" strokeWidth={1.3} />
          <h2 className="mt-5 font-editorial text-3xl text-foreground">
            Your wishlist is empty
          </h2>
          <p className="mt-2 max-w-sm text-sm text-muted">
            Tap the heart icon on any Zevora creation to preserve it here in the
            exact chronological order you clicked it.
          </p>
          <Link
            href="/shop"
            className="mt-8 inline-flex h-12 items-center justify-center bg-gold px-8 text-[11px] font-semibold tracking-[0.22em] uppercase text-background transition-colors hover:bg-gold-light"
          >
            Browse Collection
          </Link>
        </div>
      ) : (
        <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {wishlistProducts.map((product, index) => (
            <article key={product.id} className="flex h-full flex-col">
              <Link
                href={`/product/${product.id}`}
                className="group relative block aspect-[3/4] w-full overflow-hidden border border-border bg-surface transition-colors hover:border-border-gold"
              >
                <span className="absolute top-3 left-3 z-10 border border-border-gold bg-background/85 px-2.5 py-1 text-[10px] font-semibold tracking-[0.18em] tabular-nums text-gold-light backdrop-blur-sm">
                  #{String(index + 1).padStart(2, "0")}
                </span>
                <ProductImage
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </Link>

              <div className="mt-4 flex flex-1 flex-col justify-between">
                <div className="flex items-baseline justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[10px] tracking-[0.2em] uppercase text-gold/80">
                      {product.category}
                    </p>
                    <Link
                      href={`/product/${product.id}`}
                      className="mt-1 block truncate font-editorial text-lg text-foreground hover:text-gold-light"
                    >
                      {product.name}
                    </Link>
                  </div>
                  <span className="shrink-0 text-sm font-medium tabular-nums text-gold-light">
                    {formatPrice(product.price)}
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => moveItemToCart(product.id)}
                    className="flex h-10 flex-1 items-center justify-center gap-2 bg-gold text-[10px] font-semibold tracking-[0.2em] uppercase text-background transition-colors hover:bg-gold-light"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.6} />
                    <span>Add to Bag</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => removeFromWishlist(product.id)}
                    aria-label={`Remove ${product.name} from wishlist`}
                    className="flex h-10 w-10 shrink-0 items-center justify-center border border-border text-muted transition-colors hover:border-danger hover:text-danger"
                  >
                    <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
