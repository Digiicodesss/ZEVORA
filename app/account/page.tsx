"use client";

import Link from "next/link";
import { ArrowRight, Heart, LogOut, Package, ShoppingBag, User } from "lucide-react";
import { useAuth } from "@/components/auth-provider";
import { useCart } from "@/components/cart-provider";
import { useWishlist } from "@/components/wishlist-provider";

export default function AccountPage() {
  const { user, hydrated: authReady, logout } = useAuth();
  const { orders, itemCount, hydrated } = useCart();
  const { wishlistCount, hydrated: wishlistHydrated } = useWishlist();

  return (
    <div className="mx-auto max-w-5xl px-5 pb-24 pt-28 sm:px-8 sm:pt-32 lg:px-12">
      <div className="flex flex-col items-start justify-between gap-4 border-b border-border-gold pb-8 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-gold">
            {authReady && user ? user.tier : "Private Client Sanctuary"}
          </p>
          <h1 className="mt-2 font-brand text-3xl tracking-[0.1em] uppercase text-foreground sm:text-5xl">
            {authReady && user ? user.name : "My Account"}
          </h1>
          {authReady && user ? (
            <p className="mt-2 text-sm text-muted">{user.email}</p>
          ) : (
            <p className="mt-2 text-sm text-muted">
              Sign in or create an account to manage your private client profile.
            </p>
          )}
        </div>

        {authReady && user ? (
          <button
            type="button"
            onClick={logout}
            className="inline-flex h-10 items-center gap-2 border border-border-gold px-5 text-[10px] font-medium tracking-[0.2em] uppercase text-foreground hover:border-danger hover:text-danger"
          >
            <LogOut className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Sign Out</span>
          </button>
        ) : (
          <Link
            href="/auth"
            className="inline-flex h-11 items-center gap-2 bg-gold px-6 text-[11px] font-semibold tracking-[0.2em] uppercase text-background hover:bg-gold-light"
          >
            <User className="h-3.5 w-3.5" strokeWidth={1.6} />
            <span>Sign In / Sign Up</span>
          </Link>
        )}
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        <Link
          href="/account/orders"
          className="group border border-border bg-surface p-7 transition-colors hover:border-gold"
        >
          <Package className="h-6 w-6 text-gold" strokeWidth={1.4} />
          <h2 className="mt-5 font-editorial text-2xl">Orders</h2>
          <p className="mt-2 text-sm text-muted">
            {hydrated ? orders.length : 0} recorded acquisitions.
          </p>
          <span className="mt-6 inline-flex items-center gap-2 text-[10px] font-medium tracking-[0.2em] uppercase text-gold-light">
            <span>View Orders</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </span>
        </Link>

        <Link
          href="/wishlist"
          className="group border border-border bg-surface p-7 transition-colors hover:border-gold"
        >
          <Heart className="h-6 w-6 text-gold" strokeWidth={1.4} />
          <h2 className="mt-5 font-editorial text-2xl">Wishlist</h2>
          <p className="mt-2 text-sm text-muted">
            {wishlistHydrated ? wishlistCount : 0} saved in click order.
          </p>
          <span className="mt-6 inline-flex items-center gap-2 text-[10px] font-medium tracking-[0.2em] uppercase text-gold-light">
            <span>Open Wishlist</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </span>
        </Link>

        <Link
          href="/checkout"
          className="group border border-border bg-surface p-7 transition-colors hover:border-gold"
        >
          <ShoppingBag className="h-6 w-6 text-gold" strokeWidth={1.4} />
          <h2 className="mt-5 font-editorial text-2xl">Bag</h2>
          <p className="mt-2 text-sm text-muted">
            {hydrated ? itemCount : 0} reserved for checkout.
          </p>
          <span className="mt-6 inline-flex items-center gap-2 text-[10px] font-medium tracking-[0.2em] uppercase text-gold-light">
            <span>Checkout</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </span>
        </Link>
      </div>
    </div>
  );
}
