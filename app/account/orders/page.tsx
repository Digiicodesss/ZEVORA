"use client";

import Link from "next/link";
import { ArrowLeft, Package } from "lucide-react";
import { useCart } from "@/components/cart-provider";
import { ProductImage } from "@/components/product-image";
import { formatOrderDate, formatPrice } from "@/lib/utils";

export default function OrdersPage() {
  const { orders, hydrated } = useCart();

  return (
    <div className="mx-auto max-w-5xl px-5 pb-24 pt-28 sm:px-8 sm:pt-32 lg:px-12">
      <Link
        href="/account"
        className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.2em] uppercase text-muted hover:text-gold-light"
      >
        <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
        <span>Back to Account</span>
      </Link>

      <div className="mt-6 border-b border-border-gold pb-8">
        <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-gold">
          Acquisition Archive
        </p>
        <h1 className="mt-2 font-brand text-3xl tracking-[0.1em] uppercase text-foreground sm:text-5xl">
          Order History
        </h1>
      </div>

      {!hydrated ? (
        <div className="mt-10 h-36 animate-pulse bg-surface" />
      ) : orders.length === 0 ? (
        <div className="mt-14 flex flex-col items-center border border-border-gold bg-surface/50 px-6 py-16 text-center">
          <Package className="h-9 w-9 text-gold/75" strokeWidth={1.3} />
          <h2 className="mt-4 font-editorial text-3xl">No acquisitions yet</h2>
          <p className="mt-2 max-w-sm text-sm text-muted">
            Completed checkout orders are saved here automatically.
          </p>
          <Link
            href="/shop"
            className="mt-7 inline-flex h-11 items-center justify-center bg-gold px-8 text-[11px] font-semibold tracking-[0.22em] uppercase text-background hover:bg-gold-light"
          >
            Explore Collections
          </Link>
        </div>
      ) : (
        <div className="mt-10 space-y-8">
          {orders.map((order) => (
            <article
              key={order.id}
              className="border border-border-gold bg-surface p-6 sm:p-8"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-border pb-5 sm:flex-row sm:items-center">
                <div>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-gold">
                    Reference {order.id}
                  </p>
                  <p className="mt-1 text-sm text-foreground">
                    {formatOrderDate(order.createdAt)}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="border border-success/40 bg-success/10 px-3 py-1 text-[10px] font-medium tracking-[0.18em] uppercase text-success">
                    {order.status}
                  </span>
                  <span className="text-base font-medium tabular-nums text-gold-light">
                    {formatPrice(order.total)}
                  </span>
                </div>
              </div>

              <ul className="divide-y divide-border py-2">
                {order.items.map((item) => (
                  <li key={item.key} className="flex items-center gap-4 py-4">
                    <Link
                      href={`/product/${item.productId}`}
                      className="relative aspect-[3/4] w-14 shrink-0 overflow-hidden bg-surface-elevated"
                    >
                      <ProductImage
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </Link>
                    <div className="min-w-0 flex-1">
                      <Link
                        href={`/product/${item.productId}`}
                        className="font-editorial text-lg hover:text-gold-light"
                      >
                        {item.name}
                      </Link>
                      <p className="text-[10px] tracking-[0.14em] uppercase text-muted">
                        {item.color} · {item.size} × {item.quantity}
                      </p>
                    </div>
                    <span className="text-sm tabular-nums text-gold-light">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
