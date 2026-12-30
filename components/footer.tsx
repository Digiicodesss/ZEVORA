"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowRight, Check } from "lucide-react";
import { toast } from "sonner";

const COLLECTION_LINKS = [
  { label: "All Creations", href: "/shop" },
  { label: "Luxury Watches", href: "/shop?category=Luxury%20Watches" },
  { label: "High Jewelry", href: "/shop?category=High%20Jewelry" },
  { label: "Leather Goods", href: "/shop?category=Leather%20Goods" },
  { label: "Perfumes", href: "/shop?category=Perfumes" },
  { label: "Outerwear", href: "/shop?category=Outerwear" },
  { label: "Dresses", href: "/shop?category=Dresses" },
  { label: "Knitwear", href: "/shop?category=Knitwear" },
  { label: "Trousers", href: "/shop?category=Trousers" },
  { label: "Accessories", href: "/shop?category=Accessories" },
];

const CLIENT_LINKS = [
  { label: "Our Heritage", href: "/heritage" },
  { label: "Saved Wishlist", href: "/wishlist" },
  { label: "Private Account", href: "/account" },
  { label: "Order History", href: "/account/orders" },
  { label: "Concierge Checkout", href: "/checkout" },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Footer() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) {
      setError("Please enter a valid email address.");
      setSubscribed(false);
      return;
    }
    setError("");
    setSubscribed(true);
    setEmail("");
    toast.success("Welcome to Zevora Private Client Access");
  };

  return (
    <footer className="border-t border-border-gold bg-[#050507] text-foreground">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="font-brand gold-text text-3xl tracking-[0.34em] uppercase"
            >
              ZEVORA
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
              The Art of Premium Shopping. Swiss grand complications, high
              jewelry, Florentine leathercraft, and tailored atelier essentials.
            </p>
            <p className="mt-6 text-[10px] tracking-[0.26em] uppercase text-gold/75">
              Geneva · Paris · Milan · Florence
            </p>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-medium tracking-[0.22em] uppercase text-gold">
              Collections
            </h3>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {COLLECTION_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-foreground/75 transition-colors hover:text-gold-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-medium tracking-[0.22em] uppercase text-gold">
              Client Sanctuary
            </h3>
            <ul className="mt-5 space-y-2.5">
              {CLIENT_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-foreground/75 transition-colors hover:text-gold-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-medium tracking-[0.22em] uppercase text-gold">
              Private Dispatch
            </h3>
            <p className="mt-5 text-sm leading-relaxed text-muted">
              Receive private vault previews and bespoke atelier invitations.
            </p>

            {subscribed ? (
              <div className="mt-5 flex items-center gap-2.5 border border-border-gold bg-gold/10 px-4 py-3 text-sm text-gold-light">
                <Check className="h-4 w-4 shrink-0" />
                <span>You are registered for private access.</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-5">
                <div className="flex items-center border-b border-border-gold pb-2 focus-within:border-gold">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError("");
                    }}
                    placeholder="client@zevora.luxury"
                    aria-label="Email address for private dispatch"
                    className="w-full bg-transparent text-sm text-foreground placeholder:text-muted/60 focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center text-gold hover:text-gold-light"
                  >
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                </div>
                {error && (
                  <p role="alert" className="mt-2 text-xs text-danger">
                    {error}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 text-[10px] tracking-[0.18em] uppercase text-muted sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} ZEVORA. All rights reserved.</p>
          <p>Insured Armored Courier · Complimentary over $1,000</p>
        </div>
      </div>
    </footer>
  );
}
