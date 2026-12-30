"use client";

import type { MouseEvent } from "react";
import { Heart } from "lucide-react";
import { useWishlist } from "@/components/wishlist-provider";
import { cn } from "@/lib/utils";

interface WishlistButtonProps {
  productId: string;
  productName: string;
  variant?: "card" | "detail";
  className?: string;
}

export function WishlistButton({
  productId,
  productName,
  variant = "card",
  className,
}: WishlistButtonProps) {
  const { isInWishlist, toggleWishlist, hydrated } = useWishlist();
  const saved = hydrated && isInWishlist(productId);

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(productId);
  };

  if (variant === "detail") {
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-pressed={saved}
        aria-label={
          saved
            ? `Remove ${productName} from wishlist`
            : `Save ${productName} to wishlist`
        }
        className={cn(
          "inline-flex h-13 items-center justify-center gap-2 border px-5 text-[11px] font-medium tracking-[0.2em] uppercase transition-colors",
          saved
            ? "border-gold bg-gold/10 text-gold-light"
            : "border-border-gold text-foreground hover:border-gold hover:text-gold-light",
          className
        )}
      >
        <Heart
          className={cn(
            "h-4 w-4 transition-all duration-200",
            saved ? "fill-gold text-gold scale-105" : "text-current"
          )}
          strokeWidth={1.5}
        />
        <span>{saved ? "Saved" : "Save"}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={saved}
      aria-label={
        saved
          ? `Remove ${productName} from wishlist`
          : `Save ${productName} to wishlist`
      }
      className={cn(
        "flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-background/80 text-foreground backdrop-blur-md transition-all duration-200 hover:border-gold hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
        saved && "border-gold/70 bg-background/95 text-gold",
        className
      )}
    >
      <Heart
        className={cn(
          "h-4 w-4 transition-colors duration-200",
          saved ? "fill-gold text-gold" : "text-foreground"
        )}
        strokeWidth={1.5}
      />
    </button>
  );
}
