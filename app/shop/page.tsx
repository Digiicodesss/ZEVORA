import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopContent } from "./shop-content";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Explore Zevora luxury watches, high jewelry, leather goods, perfumes, outerwear, dresses, knitwear, trousers, and accessories.",
};

function ShopSkeleton() {
  return (
    <div className="min-h-screen bg-background">
      <div className="h-[38vh] w-full animate-pulse bg-surface" />
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="space-y-3">
              <div className="aspect-[3/4] w-full animate-pulse bg-surface" />
              <div className="h-4 w-2/3 animate-pulse bg-surface" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<ShopSkeleton />}>
      <ShopContent />
    </Suspense>
  );
}
