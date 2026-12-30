"use client";

import Link from "next/link";
import { Eye } from "lucide-react";
import { ProductImage } from "@/components/product-image";
import { WishlistButton } from "@/components/wishlist-button";
import type { Product } from "@/lib/products";
import { formatPrice } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
  onQuickView?: (product: Product) => void;
}

export function ProductCard({
  product,
  priority = false,
  onQuickView,
}: ProductCardProps) {
  return (
    <article className="group flex h-full flex-col">
      <div className="relative aspect-[3/4] w-full overflow-hidden border border-border bg-surface transition-colors duration-300 group-hover:border-border-gold">
        <Link
          href={`/product/${product.id}`}
          aria-label={product.name}
          className="absolute inset-0 block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          {/* Primary stays visible underneath to prevent blank flash frames */}
          <ProductImage
            src={product.image}
            alt={product.name}
            fill
            priority={priority}
            loading={priority ? undefined : "lazy"}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover"
          />

          {/* Secondary matched macro detail fades smoothly on hover (disabled on touch) */}
          <ProductImage
            src={product.hoverImage}
            fallbackSrc={product.image}
            alt={`${product.name} detail`}
            fill
            loading="lazy"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="hover-swap-image object-cover opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100"
          />
        </Link>

        {/* Single disciplined top-left status tag */}
        {product.badge && (
          <span className="pointer-events-none absolute top-3 left-3 z-10 border border-border-gold bg-background/85 px-2.5 py-1 text-[9px] font-medium tracking-[0.18em] uppercase text-gold-light backdrop-blur-sm">
            {product.badge}
          </span>
        )}

        {/* Single top-right Wishlist toggle */}
        <div className="absolute top-3 right-3 z-20">
          <WishlistButton
            productId={product.id}
            productName={product.name}
            variant="card"
          />
        </div>

        {/* Optional Quick View trigger */}
        {onQuickView && (
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onQuickView(product);
            }}
            aria-label={`Quick view ${product.name}`}
            className="quick-view-trigger absolute inset-x-3 bottom-3 z-20 flex h-9 translate-y-2 items-center justify-center gap-1.5 border border-border-gold bg-background/90 text-[10px] font-medium tracking-[0.18em] uppercase text-foreground opacity-0 backdrop-blur-md transition-all duration-300 ease-out hover:border-gold hover:text-gold-light group-hover:translate-y-0 group-hover:opacity-100 focus-visible:translate-y-0 focus-visible:opacity-100"
          >
            <Eye className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Quick View</span>
          </button>
        )}
      </div>

      {/* Fixed 3-line editorial metadata rhythm */}
      <Link href={`/product/${product.id}`} className="mt-3.5 block min-w-0">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-[10px] font-medium tracking-[0.18em] uppercase text-gold/85">
            {product.category}
          </span>
          <span className="shrink-0 text-sm font-medium tabular-nums text-gold-light">
            {formatPrice(product.price)}
          </span>
        </div>

        <h3 className="mt-1 truncate font-editorial text-[17px] leading-snug text-foreground transition-colors group-hover:text-gold-light">
          {product.name}
        </h3>

        <p className="mt-0.5 truncate text-xs text-muted">{product.madeIn}</p>
      </Link>
    </article>
  );
}
