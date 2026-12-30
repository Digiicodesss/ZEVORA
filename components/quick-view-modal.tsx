"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Check, ShoppingBag, X } from "lucide-react";
import { toast } from "sonner";
import { useCart } from "@/components/cart-provider";
import { ProductImage } from "@/components/product-image";
import { WishlistButton } from "@/components/wishlist-button";
import type { Product } from "@/lib/products";
import { cn, formatPrice } from "@/lib/utils";

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  const { addItem, setIsCartOpen } = useCart();
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [added, setAdded] = useState(false);

  const activeColor = selectedColor || product?.colors[0]?.name || "Standard";
  const activeSize = selectedSize || product?.sizes[0] || "One Size";

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const handleAdd = () => {
    addItem({
      productId: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      image: product.image,
      color: activeColor,
      size: activeSize,
    });
    setAdded(true);
    toast.success(`${product.name} added to bag`, {
      description: `${activeColor} · ${activeSize}`,
    });
    window.setTimeout(() => {
      setAdded(false);
      onClose();
      setIsCartOpen(true);
    }, 350);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view: ${product.name}`}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <button
        type="button"
        aria-label="Close quick view"
        onClick={onClose}
        className="fixed inset-0 bg-black/75 backdrop-blur-xs"
      />

      <div className="relative z-10 grid max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-border-gold bg-surface shadow-2xl sm:grid-cols-2">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-background/85 text-foreground hover:border-gold hover:text-gold-light"
        >
          <X className="h-4 w-4" strokeWidth={1.5} />
        </button>

        <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface-elevated">
          <ProductImage
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, 380px"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-7">
          <div>
            <p className="text-[10px] font-medium tracking-[0.22em] uppercase text-gold">
              {product.category}
            </p>
            <h2 className="mt-1.5 font-editorial text-2xl leading-snug text-foreground">
              {product.name}
            </h2>
            <p className="mt-2 text-lg font-light tabular-nums text-gold-light">
              {formatPrice(product.price)}
            </p>
            <p className="mt-4 text-xs leading-relaxed text-muted">
              {product.description}
            </p>

            {/* Color selector */}
            <div className="mt-5">
              <p className="text-[10px] tracking-[0.18em] uppercase text-muted">
                Color: <span className="text-foreground">{activeColor}</span>
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setSelectedColor(c.name)}
                    className={cn(
                      "inline-flex items-center gap-2 border px-2.5 py-1.5 text-[11px] transition-colors",
                      activeColor === c.name
                        ? "border-gold bg-gold/10 text-gold-light"
                        : "border-border text-muted hover:border-border-gold hover:text-foreground"
                    )}
                  >
                    <span
                      className="h-3 w-3 rounded-full border border-white/25"
                      style={{ backgroundColor: c.hex }}
                    />
                    <span>{c.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Size selector */}
            <div className="mt-4">
              <p className="text-[10px] tracking-[0.18em] uppercase text-muted">
                Size: <span className="text-foreground">{activeSize}</span>
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSelectedSize(s)}
                    className={cn(
                      "min-w-10 border px-3 py-1.5 text-[11px] tracking-[0.1em] uppercase transition-colors",
                      activeSize === s
                        ? "border-gold bg-gold text-background"
                        : "border-border text-foreground hover:border-gold"
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <p className="mt-4 text-[11px] text-muted">
              {product.materials} · {product.madeIn}
            </p>
          </div>

          <div className="mt-6 space-y-2.5">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleAdd}
                className="flex h-11 flex-1 items-center justify-center gap-2 bg-gold text-[10px] font-semibold tracking-[0.22em] uppercase text-background transition-colors hover:bg-gold-light"
              >
                {added ? (
                  <>
                    <Check className="h-4 w-4" strokeWidth={2} />
                    <span>Added</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.6} />
                    <span>Add to Bag</span>
                  </>
                )}
              </button>
              <WishlistButton
                productId={product.id}
                productName={product.name}
                variant="detail"
                className="h-11 px-4"
              />
            </div>

            <Link
              href={`/product/${product.id}`}
              onClick={onClose}
              className="flex h-9 items-center justify-center text-[10px] font-medium tracking-[0.2em] uppercase text-muted hover:text-gold-light"
            >
              View Full Details →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
