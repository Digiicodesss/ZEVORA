"use client";

import Link from "next/link";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-lg flex-col items-center justify-center px-5 text-center">
      <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-gold">
        Temporary Interruption
      </p>
      <h1 className="mt-3 font-brand text-3xl tracking-[0.08em] uppercase text-foreground">
        Something went wrong
      </h1>
      <p className="mt-4 text-sm text-muted">
        Please try reloading this view, or return to the main Zevora vault.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="inline-flex h-11 items-center justify-center bg-gold px-7 text-[11px] font-semibold tracking-[0.22em] uppercase text-background hover:bg-gold-light"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="inline-flex h-11 items-center justify-center border border-border-gold px-7 text-[11px] font-medium tracking-[0.22em] uppercase text-gold-light hover:border-gold"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
