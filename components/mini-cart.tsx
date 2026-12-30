"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCart } from "@/components/cart-provider";
import { ProductImage } from "@/components/product-image";
import { formatPrice } from "@/lib/utils";

export function MiniCart() {
  const {
    items,
    isCartOpen,
    setIsCartOpen,
    itemCount,
    subtotal,
    shippingFee,
    updateQuantity,
    removeItem,
  } = useCart();

  useEffect(() => {
    if (!isCartOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsCartOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isCartOpen, setIsCartOpen]);

  if (!isCartOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
    >
      <button
        type="button"
        aria-label="Close shopping bag backdrop"
        onClick={() => setIsCartOpen(false)}
        className="fixed inset-0 bg-black/70 backdrop-blur-xs"
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-border-gold bg-surface text-foreground shadow-2xl">
        <div className="flex items-center justify-between border-b border-border px-6 py-5">
          <div>
            <h2 className="font-brand text-xl tracking-[0.18em] uppercase text-gold-light">
              Shopping Bag
            </h2>
            <p className="mt-0.5 text-[10px] tracking-[0.2em] uppercase text-muted">
              {itemCount} {itemCount === 1 ? "creation" : "creations"}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close shopping bag"
            className="inline-flex h-10 w-10 items-center justify-center text-muted hover:text-foreground"
          >
            <X className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingBag
                className="mb-4 h-9 w-9 text-gold/70"
                strokeWidth={1.25}
              />
              <p className="font-editorial text-2xl text-foreground">
                Your bag is empty
              </p>
              <p className="mt-2 max-w-xs text-sm text-muted">
                Explore Zevora tourbillons, high jewelry, leather goods, and
                tailored atelier pieces.
              </p>
              <Link
                href="/shop"
                onClick={() => setIsCartOpen(false)}
                className="mt-7 inline-flex h-11 items-center justify-center bg-gold px-8 text-[11px] font-semibold tracking-[0.22em] uppercase text-background transition-colors hover:bg-gold-light"
              >
                Explore Vault
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-border">
              {items.map((item) => (
                <li key={item.key} className="flex gap-4 py-5 first:pt-0">
                  <Link
                    href={`/product/${item.productId}`}
                    onClick={() => setIsCartOpen(false)}
                    className="relative aspect-[3/4] w-20 shrink-0 overflow-hidden bg-surface-elevated"
                  >
                    <ProductImage
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/product/${item.productId}`}
                          onClick={() => setIsCartOpen(false)}
                          className="font-editorial text-base leading-snug text-foreground hover:text-gold-light"
                        >
                          {item.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeItem(item.key)}
                          aria-label={`Remove ${item.name}`}
                          className="p-1 text-muted transition-colors hover:text-danger"
                        >
                          <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                        </button>
                      </div>
                      <p className="mt-1 text-[10px] tracking-[0.16em] uppercase text-muted">
                        {item.color} · {item.size}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center border border-border-gold">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.key, item.quantity - 1)
                          }
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="flex h-8 w-8 items-center justify-center hover:bg-surface-elevated"
                        >
                          <Minus className="h-3.5 w-3.5" strokeWidth={1.5} />
                        </button>
                        <span className="min-w-8 text-center text-xs tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.key, item.quantity + 1)
                          }
                          aria-label={`Increase quantity of ${item.name}`}
                          className="flex h-8 w-8 items-center justify-center hover:bg-surface-elevated"
                        >
                          <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
                        </button>
                      </div>

                      <span className="text-sm font-medium tabular-nums text-gold-light">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-border-gold bg-surface-elevated/80 px-6 py-5">
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted">Subtotal</span>
                <span className="tabular-nums">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted">Armored Courier</span>
                <span className="text-gold-light">
                  {shippingFee === 0 ? "Complimentary" : formatPrice(shippingFee)}
                </span>
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-2.5">
              <Link
                href="/checkout"
                onClick={() => setIsCartOpen(false)}
                className="flex h-12 items-center justify-center bg-gold text-[11px] font-semibold tracking-[0.22em] uppercase text-background transition-colors hover:bg-gold-light"
              >
                Proceed to Checkout
              </Link>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="flex h-10 items-center justify-center text-[11px] tracking-[0.18em] uppercase text-muted hover:text-foreground"
              >
                Continue Exploring
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
