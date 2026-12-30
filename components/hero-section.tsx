"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { ProductImage } from "@/components/product-image";
import { cn } from "@/lib/utils";

interface HeroSlide {
  src: string;
  alt: string;
  label: string;
  href: string;
  objectPosition?: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    src: "/images/atelier-coat-1.jpg",
    alt: "Zevora tailored double-faced wool-cashmere outerwear",
    label: "Outerwear",
    href: "/shop?category=Outerwear",
    objectPosition: "object-center",
  },
  {
    src: "/images/zev-002.jpg",
    alt: "Zevora midnight black quilted calfskin leather handbag",
    label: "Leather Goods",
    href: "/shop?category=Leather%20Goods",
    objectPosition: "object-center",
  },
  {
    src: "/images/acetate-sunglasses-1.jpg",
    alt: "Zevora sculpted obsidian acetate eyewear",
    label: "Accessories",
    href: "/shop?category=Accessories",
    objectPosition: "object-center",
  },
  {
    src: "/images/wtch-008.jpg",
    alt: "Zevora ultra-thin gold aventurine dress timepiece",
    label: "Timepieces",
    href: "/shop?category=Luxury%20Watches",
    objectPosition: "object-center",
  },
];

const SLIDE_INTERVAL_MS = 5500;

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || paused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [paused]);

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative flex min-h-[88vh] w-full items-center overflow-hidden border-b border-border-gold bg-background text-foreground"
    >
      {/* Full-bleed ambient editorial backdrop behind text */}
      <div className="pointer-events-none absolute inset-0">
        <ProductImage
          src="/images/shop-hero.jpg"
          alt="Zevora curated neutral garments archive"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-28"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070709] via-[#070709]/85 to-[#070709]/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-transparent to-[#070709]/65" />
      </div>

      {/* Main Responsive Multi-Category Showcase */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-5 pb-16 pt-28 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12 lg:pb-20 lg:pt-32">
        {/* Editorial Copy & CTAs */}
        <div className="lg:col-span-7">
          <p className="animate-fade-up text-[11px] font-medium tracking-[0.28em] uppercase text-gold">
            Autumn / Winter Collection
          </p>
          <h1 className="animate-fade-up mt-4 max-w-2xl font-brand text-4xl leading-[1.1] font-normal tracking-[0.06em] uppercase text-foreground sm:text-5xl lg:text-6xl">
            The Art of Quiet Luxury
          </h1>
          <p className="animate-fade-up mt-6 max-w-xl text-sm leading-relaxed text-foreground/80 sm:text-base">
            Tailored outerwear, fine knitwear, Italian leather goods, sculpted
            eyewear, and timeless essentials—crafted for enduring style.
          </p>

          <div className="animate-fade-up mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/shop"
              className="inline-flex h-12 items-center justify-center gap-2.5 bg-gold px-8 text-[11px] font-semibold tracking-[0.22em] uppercase text-background transition-colors hover:bg-gold-light"
            >
              <span>Explore Collections</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </Link>
            <Link
              href="/heritage"
              className="inline-flex h-12 items-center justify-center border border-border-gold px-8 text-[11px] font-medium tracking-[0.22em] uppercase text-gold-light transition-colors hover:border-gold hover:bg-gold/10"
            >
              Our Heritage
            </Link>
          </div>

          {/* Slide Navigation Tabs */}
          <div
            role="tablist"
            aria-label="Featured boutique departments"
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-6"
          >
            {HERO_SLIDES.map((slide, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={slide.label}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(index)}
                  className={cn(
                    "relative pb-1.5 text-[10px] font-medium tracking-[0.22em] uppercase transition-colors",
                    isActive
                      ? "text-gold-light"
                      : "text-muted hover:text-foreground"
                  )}
                >
                  <span>{slide.label}</span>
                  <span
                    className={cn(
                      "absolute inset-x-0 bottom-0 h-px transition-all duration-500",
                      isActive ? "bg-gold opacity-100" : "bg-transparent opacity-0"
                    )}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Crossfading Multi-Category Editorial Frame */}
        <div className="lg:col-span-5">
          <Link
            href={currentSlide.href}
            className="group relative mx-auto block aspect-[3/4] w-full max-w-md overflow-hidden border border-border-gold bg-surface shadow-2xl"
          >
            {HERO_SLIDES.map((slide, index) => (
              <ProductImage
                key={slide.src}
                src={slide.src}
                alt={slide.alt}
                fill
                priority={index === 0}
                loading={index === 0 ? undefined : "lazy"}
                sizes="(max-width: 1024px) 90vw, 420px"
                className={cn(
                  "object-cover transition-opacity duration-700 ease-in-out",
                  slide.objectPosition ?? "object-center",
                  index === activeIndex
                    ? "opacity-100 group-hover:scale-[1.02]"
                    : "pointer-events-none opacity-0"
                )}
              />
            ))}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent p-5">
              <div className="flex items-center justify-between text-[10px] font-medium tracking-[0.22em] uppercase text-gold-light">
                <span>Featured · {currentSlide.label}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                  strokeWidth={1.5}
                />
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
