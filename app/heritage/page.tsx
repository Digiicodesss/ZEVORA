import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductImage } from "@/components/product-image";

export const metadata: Metadata = {
  title: "Atelier Heritage",
  description:
    "Discover Zevora's horology, high jewelry, leathercraft, and tailoring ateliers across Geneva, Paris, Milan, and Florence.",
};

const ATELIERS = [
  {
    region: "Geneva & Vallée de Joux",
    title: "Haute Horlogerie",
    body: "Hand-regulated flying tourbillons, column-wheel chronographs, and cathedral-gong minute repeaters built to Poinçon de Genève standards.",
  },
  {
    region: "Paris & Milan",
    title: "High Jewelry & Tailoring",
    body: "GIA-certified solitaire creations alongside double-faced cashmere coats, bias-cut silk slips, and architectural wool crêpe silhouettes.",
  },
  {
    region: "Florence & Grasse",
    title: "Leathercraft & Parfumerie",
    body: "Full-grain calfskin and rare exotic leathers finished with 24K brushed gold hardware, paired with 35% pure extrait de parfum flacons.",
  },
];

export default function HeritagePage() {
  return (
    <>
      <section className="relative flex min-h-[60vh] w-full items-end overflow-hidden border-b border-border-gold bg-surface">
        <ProductImage
          src="/images/heritage-atelier.jpg"
          alt="Zevora Atelier workbench"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-70"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-16 pt-32 sm:px-8 lg:px-12">
          <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-gold">
            Zevora Savoir-Faire
          </p>
          <h1 className="mt-3 max-w-3xl font-brand text-4xl font-normal tracking-[0.08em] uppercase text-foreground sm:text-5xl">
            Crafted in Silence. Built to Endure.
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-3">
          {ATELIERS.map((atelier) => (
            <div
              key={atelier.title}
              className="border-t border-border-gold pt-6"
            >
              <p className="text-[10px] font-medium tracking-[0.24em] uppercase text-gold">
                {atelier.region}
              </p>
              <h2 className="mt-3 font-editorial text-3xl text-foreground">
                {atelier.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                {atelier.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-border-gold pt-12 sm:flex-row sm:items-center">
          <div>
            <p className="font-editorial text-3xl text-foreground">
              Enter the complete vault
            </p>
            <p className="mt-1 text-sm text-muted">
              Insured armored courier delivery available globally on all orders.
            </p>
          </div>
          <Link
            href="/shop"
            className="inline-flex h-12 shrink-0 items-center gap-2.5 bg-gold px-8 text-[11px] font-semibold tracking-[0.22em] uppercase text-background transition-colors hover:bg-gold-light"
          >
            <span>Explore Collections</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
          </Link>
        </div>
      </section>
    </>
  );
}
