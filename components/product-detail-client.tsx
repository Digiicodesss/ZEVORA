"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Check, ChevronRight, ShieldCheck, Truck } from "lucide-react";
import { toast } from "sonner";
import { useCart } from "@/components/cart-provider";
import { ProductImage } from "@/components/product-image";
import { RelatedProducts } from "@/components/related-products";
import { WishlistButton } from "@/components/wishlist-button";
import type { Product } from "@/lib/products";
import { cn, formatPrice } from "@/lib/utils";

export function ProductDetailClient({ product }: { product: Product }) {
  const { addItem, setIsCartOpen } = useCart();

  const galleryImages = useMemo(() => {
    const raw =
      product.gallery && product.gallery.length > 0
        ? product.gallery
        : [product.image, product.hoverImage];
    return Array.from(new Set(raw.filter(Boolean)));
  }, [product]);

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState<string>(
    product.colors.length === 1 ? product.colors[0].name : ""
  );
  const [selectedSize, setSelectedSize] = useState<string>(
    product.sizes.length === 1 ? product.sizes[0] : ""
  );
  const [validationError, setValidationError] = useState("");
  const [justAdded, setJustAdded] = useState(false);

  const activeImage = galleryImages[activeImageIndex] ?? product.image;

  const handleAddToBag = () => {
    if (!selectedColor && product.colors.length > 0) {
      setValidationError("Please select a finish or color before adding.");
      return;
    }
    if (!selectedSize && product.sizes.length > 0) {
      setValidationError("Please select a size before adding.");
      return;
    }

    setValidationError("");
    addItem({
      productId: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      image: product.image,
      color: selectedColor || product.colors[0]?.name || "Standard",
      size: selectedSize || product.sizes[0] || "One Size",
    });

    setJustAdded(true);
    toast.success(`${product.name} added to bag`, {
      description: `${selectedColor} · ${selectedSize} — ${formatPrice(product.price)}`,
    });
    setIsCartOpen(true);

    window.setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <div className="bg-background pt-24 text-foreground sm:pt-28">
      <nav
        aria-label="Breadcrumb"
        className="mx-auto flex max-w-7xl flex-wrap items-center gap-1.5 px-5 pb-8 text-[10px] tracking-[0.18em] uppercase text-muted sm:px-8 lg:px-12"
      >
        <Link href="/" className="hover:text-gold-light">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.5} />
        <Link href="/shop" className="hover:text-gold-light">
          Collections
        </Link>
        <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.5} />
        <Link
          href={`/shop?category=${encodeURIComponent(product.category)}`}
          className="hover:text-gold-light"
        >
          {product.category}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.5} />
        <span className="text-gold-light">{product.name}</span>
      </nav>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 pb-20 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-12">
        {/* Gallery */}
        <div className="lg:col-span-7">
          <div className="relative aspect-[3/4] w-full overflow-hidden border border-border-gold bg-surface">
            <ProductImage
              key={activeImage}
              src={activeImage}
              fallbackSrc={product.image}
              alt={`${product.name} view ${activeImageIndex + 1}`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
          </div>

          {galleryImages.length > 1 && (
            <div className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-5">
              {galleryImages.map((src, idx) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  aria-label={`View image ${idx + 1} of ${product.name}`}
                  className={cn(
                    "relative aspect-[3/4] overflow-hidden border transition-colors",
                    idx === activeImageIndex
                      ? "border-gold"
                      : "border-border opacity-65 hover:opacity-100"
                  )}
                >
                  <ProductImage
                    src={src}
                    fallbackSrc={product.image}
                    alt={`${product.name} thumbnail ${idx + 1}`}
                    fill
                    sizes="120px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="lg:col-span-5 lg:pt-2">
          <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-gold">
            {product.brand ? `${product.brand} · ` : ""}
            {product.category}
          </p>
          <h1 className="mt-2 font-editorial text-3xl font-normal leading-tight text-foreground sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-4 text-2xl font-light tabular-nums text-gold-light">
            {formatPrice(product.price)}
          </p>

          <p className="mt-6 text-sm leading-relaxed text-muted sm:text-base">
            {product.description}
          </p>

          {/* Finish / Color */}
          <div className="mt-8 border-t border-border pt-6">
            <div className="flex items-center justify-between text-[10px] tracking-[0.2em] uppercase">
              <span className="text-muted">Finish / Color</span>
              <span className="text-foreground">
                {selectedColor || "Select"}
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {product.colors.map((color) => {
                const isSelected = selectedColor === color.name;
                return (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => {
                      setSelectedColor(color.name);
                      setValidationError("");
                    }}
                    aria-pressed={isSelected}
                    className={cn(
                      "inline-flex items-center gap-2.5 border px-3.5 py-2 text-xs transition-colors",
                      isSelected
                        ? "border-gold bg-gold/10 text-gold-light"
                        : "border-border text-muted hover:border-border-gold hover:text-foreground"
                    )}
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-white/25"
                      style={{ backgroundColor: color.hex }}
                    />
                    <span>{color.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size */}
          <div className="mt-6">
            <div className="flex items-center justify-between text-[10px] tracking-[0.2em] uppercase">
              <span className="text-muted">Size</span>
              <span className="text-foreground">
                {selectedSize || "Select"}
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {product.sizes.map((size) => {
                const isSelected = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => {
                      setSelectedSize(size);
                      setValidationError("");
                    }}
                    aria-pressed={isSelected}
                    className={cn(
                      "min-w-14 border px-4 py-2.5 text-xs font-medium tracking-[0.12em] uppercase transition-colors",
                      isSelected
                        ? "border-gold bg-gold text-background"
                        : "border-border text-foreground hover:border-gold"
                    )}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {validationError && (
            <p
              role="alert"
              className="mt-4 border-l-2 border-danger bg-danger/10 px-3 py-2 text-xs text-danger"
            >
              {validationError}
            </p>
          )}

          {/* Actions */}
          <div className="mt-7 flex gap-3">
            <button
              type="button"
              onClick={handleAddToBag}
              className="flex h-13 flex-1 items-center justify-center gap-2 bg-gold text-[11px] font-semibold tracking-[0.22em] uppercase text-background transition-colors hover:bg-gold-light"
            >
              {justAdded ? (
                <>
                  <Check className="h-4 w-4" strokeWidth={2} />
                  <span>Added to Bag</span>
                </>
              ) : (
                <span>Add to Bag — {formatPrice(product.price)}</span>
              )}
            </button>

            <WishlistButton
              productId={product.id}
              productName={product.name}
              variant="detail"
              className="shrink-0"
            />
          </div>

          <div className="mt-8 space-y-3 border-y border-border py-5 text-xs text-muted">
            <div className="flex items-center gap-3">
              <Truck className="h-4 w-4 shrink-0 text-gold" strokeWidth={1.4} />
              <span>Insured armored courier complimentary over $1,000</span>
            </div>
            <div className="flex items-center gap-3">
              <ShieldCheck
                className="h-4 w-4 shrink-0 text-gold"
                strokeWidth={1.4}
              />
              <span>Authenticity certificate & private atelier servicing</span>
            </div>
          </div>

          <div className="mt-8 space-y-5">
            <div>
              <h2 className="text-[11px] font-medium tracking-[0.2em] uppercase text-gold">
                Provenance & Materials
              </h2>
              <p className="mt-2 text-sm text-foreground/90">
                {product.materials} — {product.madeIn}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {product.longDescription}
              </p>
            </div>

            <div>
              <h2 className="text-[11px] font-medium tracking-[0.2em] uppercase text-gold">
                Specifications
              </h2>
              <ul className="mt-2.5 space-y-1.5 text-sm text-muted">
                {product.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-[11px] font-medium tracking-[0.2em] uppercase text-gold">
                Care
              </h2>
              <p className="mt-2 text-sm text-muted">{product.care}</p>
            </div>
          </div>
        </div>
      </section>

      <RelatedProducts product={product} />
    </div>
  );
}
