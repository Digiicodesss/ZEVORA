import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-5 pb-24 pt-36 text-center sm:px-8">
      <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-gold">
        404
      </p>
      <h1 className="mt-3 font-brand text-4xl font-normal tracking-[0.1em] uppercase text-foreground">
        Creation Not Found
      </h1>
      <p className="mt-4 text-sm text-muted">
        The piece or salon you requested is not in the current Zevora vault.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex h-11 items-center justify-center bg-gold px-7 text-[11px] font-semibold tracking-[0.22em] uppercase text-background hover:bg-gold-light"
        >
          Return Home
        </Link>
        <Link
          href="/shop"
          className="inline-flex h-11 items-center justify-center border border-border-gold px-7 text-[11px] font-medium tracking-[0.22em] uppercase text-gold-light hover:border-gold"
        >
          Explore Vault
        </Link>
      </div>
    </div>
  );
}
