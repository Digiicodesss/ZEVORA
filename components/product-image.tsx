"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface ProductImageProps extends Omit<ImageProps, "onError"> {
  fallbackSrc?: string;
  fallbackLabel?: string;
}

export function ProductImage({
  src,
  alt,
  className,
  fallbackSrc,
  fallbackLabel = "ZEVORA",
  ...props
}: ProductImageProps) {
  const [failedPrimary, setFailedPrimary] = useState(false);
  const [failedFallback, setFailedFallback] = useState(false);

  const activeSrc = failedPrimary ? fallbackSrc : src;

  if (!activeSrc || (failedPrimary && (!fallbackSrc || failedFallback))) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          "flex h-full w-full items-center justify-center bg-[#121318] text-[#d4af37]/80",
          props.fill ? "absolute inset-0" : "",
          className
        )}
      >
        <div className="flex flex-col items-center gap-2 px-4 text-center">
          <span className="font-brand text-lg tracking-[0.28em] uppercase">
            {fallbackLabel}
          </span>
          <span className="text-[10px] tracking-[0.22em] uppercase text-[#9e988c]">
            Private Vault
          </span>
        </div>
      </div>
    );
  }

  return (
    <Image
      {...props}
      src={activeSrc}
      alt={alt}
      className={className}
      onError={() => {
        if (!failedPrimary) {
          setFailedPrimary(true);
        } else {
          setFailedFallback(true);
        }
      }}
    />
  );
}
