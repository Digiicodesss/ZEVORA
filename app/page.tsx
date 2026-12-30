import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CollectionGrid } from "@/components/collection-grid";
import { HeroSection } from "@/components/hero-section";
import { ProductImage } from "@/components/product-image";

const SHOP_BY_CATEGORY = [
  {
    name: "Outerwear",
    subtitle: "Wool, cashmere & gabardine",
    image: "/images/atelier-coat-1.jpg",
    href: "/shop?category=Outerwear",
  },
  {
    name: "Dresses",
    subtitle: "Silk charmeuse & wool crêpe",
    image: "/images/silk-slip-dress-1.jpg",
    href: "/shop?category=Dresses",
  },
  {
    name: "Knitwear",
    subtitle: "Scottish four & six-ply cashmere",
    image: "/images/cashmere-cardigan-1.jpg",
    href: "/shop?category=Knitwear",
  },
  {
    name: "Trousers",
    subtitle: "Biella flannel & tailored checks",
    image: "/images/pleated-trousers-1.jpg",
    href: "/shop?category=Trousers",
  },
  {
    name: "Leather Goods",
    subtitle: "Quilted calfskin & structured totes",
    image: "/images/zev-002.jpg",
    href: "/shop?category=Leather%20Goods",
  },
  {
    name: "Perfumes",
    subtitle: "Pure extrait & woody elixirs",
    image: "/images/zev-prf-003.jpg",
    href: "/shop?category=Perfumes",
  },
  {
    name: "High Jewelry",
    subtitle: "18K gold & certified diamonds",
    image: "/images/zev-jwl-003.jpg",
    href: "/shop?category=High%20Jewelry",
  },
  {
    name: "Luxury Watches",
    subtitle: "Geneva calibres & dress pieces",
    image: "/images/wtch-008.jpg",
    href: "/shop?category=Luxury%20Watches",
  },
  {
    name: "Accessories",
    subtitle: "Bridle belts & sculpted eyewear",
    image: "/images/leather-belt-1.jpg",
    href: "/shop?category=Accessories",
  },
];

export default function HomePage() {
  return (
    <>
      <HeroSection />

      {/* Shop by Category — All 9 Zevora Departments */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 border-b border-border-gold pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-gold">
              All Departments
            </p>
            <h2 className="mt-2 font-brand text-3xl tracking-[0.12em] uppercase text-foreground sm:text-4xl">
              Shop by Category
            </h2>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.2em] uppercase text-gold-light hover:opacity-75"
          >
            <span>Browse All</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SHOP_BY_CATEGORY.map((cat) => (
            <Link
              key={cat.name}
              href={cat.href}
              className="group relative flex aspect-[4/3] items-end overflow-hidden border border-border bg-surface transition-colors hover:border-gold"
            >
              <ProductImage
                src={cat.image}
                alt={cat.name}
                fill
                loading="lazy"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
              <div className="relative z-10 p-6">
                <h3 className="font-brand text-lg tracking-[0.14em] uppercase text-gold-light">
                  {cat.name}
                </h3>
                <p className="mt-1 text-xs text-foreground/80">{cat.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Curated Cross-Category Featured Arrivals */}
      <CollectionGrid limit={8} />

      {/* Atelier Craftsmanship Editorial Section */}
      <section className="border-t border-border-gold bg-surface/50">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-28">
          <div className="relative aspect-[16/10] w-full overflow-hidden border border-border-gold bg-surface-elevated lg:col-span-7">
            <ProductImage
              src="/images/heritage-atelier.jpg"
              alt="Zevora tailoring and horology craftsmanship"
              fill
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-5">
            <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-gold">
              Atelier Craftsmanship
            </p>
            <h2 className="mt-3 font-brand text-3xl leading-tight tracking-[0.06em] uppercase text-foreground sm:text-4xl">
              Discipline in Material. Permanence in Form.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
              From hand-split Milanese double-faced wool and Scottish four-ply
              cashmere to Florentine leatherwork, Grasse extraits, and Geneva
              calibres, every Zevora creation is produced in small seasonal runs
              to endure decades of wear.
            </p>
            <Link
              href="/heritage"
              className="group mt-8 inline-flex items-center gap-2 border-b border-gold pb-1.5 text-[11px] font-medium tracking-[0.22em] uppercase text-gold-light hover:opacity-80"
            >
              <span>Explore Our Heritage</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                strokeWidth={1.5}
              />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
