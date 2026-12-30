"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { Heart, LogOut, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useAuth } from "@/components/auth-provider";
import { useCart } from "@/components/cart-provider";
import { ProductImage } from "@/components/product-image";
import { useWishlist } from "@/components/wishlist-provider";
import { searchProducts } from "@/lib/products";
import { cn, formatPrice } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/shop", label: "Collections" },
  { href: "/shop?category=Outerwear", label: "Apparel" },
  { href: "/shop?category=Accessories", label: "Accessories" },
  { href: "/heritage", label: "Heritage" },
];

export function Navigation() {
  const pathname = usePathname();
  const { user, hydrated: authHydrated, logout } = useAuth();
  const { itemCount, hydrated, setIsCartOpen } = useCart();
  const { wishlistCount, hydrated: wishlistHydrated } = useWishlist();

  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [query, setQuery] = useState("");

  const searchInputRef = useRef<HTMLInputElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      const t = window.setTimeout(() => searchInputRef.current?.focus(), 40);
      return () => window.clearTimeout(t);
    }
  }, [searchOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setMobileMenuOpen(false);
        setUserMenuOpen(false);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(e.target as Node)
      ) {
        setSearchOpen(false);
        setUserMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [searchOpen]);

  const results = useMemo(() => searchProducts(query, 6), [query]);

  return (
    <header
      ref={headerRef}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || searchOpen || mobileMenuOpen
          ? "border-b border-border-gold bg-background/95 backdrop-blur-lg"
          : "bg-gradient-to-b from-black/80 via-black/45 to-transparent"
      )}
    >
      <div className="relative mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Left Nav */}
        <div className="flex items-center gap-4 lg:gap-6">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen((v) => !v);
              setSearchOpen(false);
            }}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center text-foreground lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.5} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            )}
          </button>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-6 lg:flex xl:gap-7"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "whitespace-nowrap text-[11px] font-medium tracking-[0.2em] uppercase text-foreground/85 transition-colors hover:text-gold-light",
                  pathname === link.href && "text-gold"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Center Wordmark */}
        <div className="pointer-events-auto lg:absolute lg:left-1/2 lg:-translate-x-1/2">
          <Link href="/" className="group flex flex-col items-center">
            <span className="font-brand gold-text text-2xl font-medium tracking-[0.34em] uppercase sm:text-[26px]">
              ZEVORA
            </span>
            <span className="hidden text-[8px] tracking-[0.32em] uppercase text-muted sm:block">
              The Art of Premium Shopping
            </span>
          </Link>
        </div>

        {/* Right Controls */}
        <div className="flex items-center justify-end gap-1.5 sm:gap-3">
          <button
            type="button"
            onClick={() => {
              setSearchOpen((v) => !v);
              setMobileMenuOpen(false);
            }}
            aria-label={searchOpen ? "Close search" : "Open search"}
            className="inline-flex h-10 w-10 items-center justify-center text-foreground/90 transition-colors hover:text-gold-light"
          >
            {searchOpen ? (
              <X className="h-[18px] w-[18px]" strokeWidth={1.5} />
            ) : (
              <Search className="h-[18px] w-[18px]" strokeWidth={1.5} />
            )}
          </button>

          <Link
            href="/wishlist"
            aria-label={`Wishlist (${wishlistHydrated ? wishlistCount : 0} items)`}
            className="relative hidden h-10 items-center gap-1 px-1.5 text-foreground/90 transition-colors hover:text-gold-light sm:inline-flex"
          >
            <Heart className="h-[18px] w-[18px]" strokeWidth={1.5} />
            {wishlistHydrated && wishlistCount > 0 && (
              <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-semibold tabular-nums text-background">
                {wishlistCount}
              </span>
            )}
          </Link>

          {authHydrated && user ? (
            <div className="relative hidden sm:block">
              <button
                type="button"
                onClick={() => setUserMenuOpen((v) => !v)}
                aria-label="Account menu"
                aria-expanded={userMenuOpen}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-gold bg-gold/15 text-[10px] font-semibold tracking-[0.06em] text-gold-light hover:bg-gold hover:text-background"
              >
                {user.name
                  .split(" ")
                  .map((p) => p[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase()}
              </button>
              {userMenuOpen && (
                <div className="absolute right-0 mt-3 w-52 border border-border-gold bg-surface shadow-2xl">
                  <div className="border-b border-border px-4 py-3">
                    <p className="truncate text-xs font-medium text-foreground">
                      {user.name}
                    </p>
                    <p className="truncate text-[10px] text-muted">
                      {user.email}
                    </p>
                  </div>
                  <div className="flex flex-col py-1 text-[11px] tracking-[0.14em] uppercase">
                    <Link
                      href="/account"
                      onClick={() => setUserMenuOpen(false)}
                      className="px-4 py-2.5 text-foreground/90 hover:bg-surface-elevated hover:text-gold-light"
                    >
                      Profile
                    </Link>
                    <Link
                      href="/account/orders"
                      onClick={() => setUserMenuOpen(false)}
                      className="px-4 py-2.5 text-foreground/90 hover:bg-surface-elevated hover:text-gold-light"
                    >
                      Orders
                    </Link>
                    <Link
                      href="/wishlist"
                      onClick={() => setUserMenuOpen(false)}
                      className="px-4 py-2.5 text-foreground/90 hover:bg-surface-elevated hover:text-gold-light"
                    >
                      Wishlist
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setUserMenuOpen(false);
                        logout();
                      }}
                      className="flex items-center gap-2 border-t border-border px-4 py-2.5 text-left text-danger hover:bg-surface-elevated"
                    >
                      <LogOut className="h-3.5 w-3.5" strokeWidth={1.5} />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <Link
              href="/auth"
              aria-label="Sign in or register"
              className="hidden h-10 w-10 items-center justify-center text-foreground/90 transition-colors hover:text-gold-light sm:inline-flex"
            >
              <User className="h-[18px] w-[18px]" strokeWidth={1.5} />
            </Link>
          )}

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label={`Shopping bag (${hydrated ? itemCount : 0} items)`}
            className="relative inline-flex h-10 items-center gap-1.5 px-1.5 text-foreground/90 transition-colors hover:text-gold-light"
          >
            <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.5} />
            <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-semibold tabular-nums text-background">
              {hydrated ? itemCount : 0}
            </span>
          </button>
        </div>
      </div>

      {/* Live Search Dropdown */}
      {searchOpen && (
        <div className="border-t border-border-gold bg-surface shadow-2xl">
          <div className="mx-auto max-w-3xl px-5 py-6 sm:px-8">
            <div className="flex items-center border-b border-border-gold pb-2.5 focus-within:border-gold">
              <Search
                className="mr-3 h-4 w-4 shrink-0 text-gold"
                strokeWidth={1.5}
              />
              <input
                ref={searchInputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search tourbillons, diamond jewelry, outerwear, dresses..."
                aria-label="Search Zevora catalog"
                className="w-full bg-transparent text-sm text-foreground placeholder:text-muted focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="ml-2 text-[11px] tracking-[0.14em] uppercase text-muted hover:text-gold-light"
                >
                  Clear
                </button>
              )}
            </div>

            {query.trim().length > 0 ? (
              <div className="mt-5">
                {results.length === 0 ? (
                  <p className="py-4 text-sm text-muted">
                    No creations found matching &ldquo;{query.trim()}&rdquo;.
                  </p>
                ) : (
                  <ul className="divide-y divide-border">
                    {results.map((product) => (
                      <li key={product.id}>
                        <Link
                          href={`/product/${product.id}`}
                          onClick={() => {
                            setSearchOpen(false);
                            setQuery("");
                          }}
                          className="flex items-center gap-4 py-3 transition-colors hover:bg-surface-elevated/80"
                        >
                          <div className="relative aspect-[3/4] w-12 shrink-0 overflow-hidden bg-surface-elevated">
                            <ProductImage
                              src={product.image}
                              alt={product.name}
                              fill
                              sizes="48px"
                              className="object-cover"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="truncate font-editorial text-lg text-foreground">
                              {product.name}
                            </p>
                            <p className="text-[10px] tracking-[0.18em] uppercase text-gold/80">
                              {product.category}
                            </p>
                          </div>
                          <span className="shrink-0 text-sm tabular-nums text-gold-light">
                            {formatPrice(product.price)}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ) : (
              <div className="mt-4 flex flex-wrap items-center gap-2.5 text-[10px] tracking-[0.16em] uppercase text-muted">
                <span>Popular:</span>
                {["Tourbillon", "Diamond", "Cashmere", "Silk", "Trousers"].map(
                  (term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setQuery(term)}
                      className="border border-border-gold px-3 py-1.5 text-foreground transition-colors hover:border-gold hover:text-gold-light"
                    >
                      {term}
                    </button>
                  )
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-border-gold bg-surface lg:hidden">
          <nav
            aria-label="Mobile"
            className="flex flex-col divide-y divide-border px-5 py-2"
          >
            {[
              { href: "/shop", label: "Collections" },
              { href: "/shop?category=Outerwear", label: "Apparel" },
              { href: "/shop?category=Dresses", label: "Dresses" },
              { href: "/shop?category=Knitwear", label: "Knitwear" },
              { href: "/shop?category=Trousers", label: "Trousers" },
              { href: "/shop?category=Leather%20Goods", label: "Leather Goods" },
              { href: "/shop?category=High%20Jewelry", label: "High Jewelry" },
              { href: "/shop?category=Luxury%20Watches", label: "Timepieces" },
              { href: "/shop?category=Perfumes", label: "Perfumes" },
              { href: "/shop?category=Accessories", label: "Accessories" },
              { href: "/heritage", label: "Heritage" },
              {
                href: authHydrated && user ? "/account" : "/auth",
                label: authHydrated && user ? `Account (${user.name.split(" ")[0]})` : "Sign In / Sign Up",
              },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3.5 text-xs font-medium tracking-[0.2em] uppercase text-foreground/90 hover:text-gold-light"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/wishlist"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between py-3.5 text-xs font-medium tracking-[0.2em] uppercase text-gold-light"
            >
              <span>Wishlist</span>
              <span className="tabular-nums">
                {wishlistHydrated ? wishlistCount : 0}
              </span>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
