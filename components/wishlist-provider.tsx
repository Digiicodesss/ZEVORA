"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { toast } from "sonner";
import { useCart } from "@/components/cart-provider";
import { getProductById, type Product } from "@/lib/products";

interface WishlistContextValue {
  /** Strictly ordered array of product IDs matching the exact click sequence. */
  wishlist: string[];
  /** Product records mapped strictly in chronological click order. */
  wishlistProducts: Product[];
  wishlistCount: number;
  hydrated: boolean;
  isInWishlist: (productId: string) => boolean;
  toggleWishlist: (productId: string) => void;
  removeFromWishlist: (productId: string) => void;
  clearWishlist: () => void;
  moveItemToCart: (productId: string) => void;
}

const WISHLIST_STORAGE_KEY = "zevora_wishlist_v1";
const SERVER_SNAPSHOT: string[] = [];

let cachedRaw: string | null = null;
let cachedIds: string[] = SERVER_SNAPSHOT;
const listeners = new Set<() => void>();

function parseIds(raw: string | null): string[] {
  if (!raw) return SERVER_SNAPSHOT;
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return SERVER_SNAPSHOT;
    const seen = new Set<string>();
    const ordered: string[] = [];
    for (const id of parsed) {
      if (typeof id === "string" && !seen.has(id)) {
        seen.add(id);
        ordered.push(id);
      }
    }
    return ordered;
  } catch {
    return SERVER_SNAPSHOT;
  }
}

function getClientSnapshot(): string[] {
  if (typeof window === "undefined") return SERVER_SNAPSHOT;
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
  } catch {
    return SERVER_SNAPSHOT;
  }
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedIds = parseIds(raw);
  }
  return cachedIds;
}

function emitChange() {
  for (const listener of listeners) {
    listener();
  }
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === WISHLIST_STORAGE_KEY || e.key === null) {
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function writeWishlist(nextIds: string[]) {
  try {
    window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(nextIds));
  } catch {
    // Ignore storage quota errors cleanly.
  }
  emitChange();
}

const subscribeNoop = () => () => {};
const getHydratedTrue = () => true;
const getHydratedFalse = () => false;

const WishlistContext = createContext<WishlistContextValue | null>(null);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const { addItem, setIsCartOpen } = useCart();

  const wishlist = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    () => SERVER_SNAPSHOT
  );
  const hydrated = useSyncExternalStore(
    subscribeNoop,
    getHydratedTrue,
    getHydratedFalse
  );

  const wishlistProducts = useMemo(() => {
    return wishlist
      .map((id) => getProductById(id))
      .filter((product): product is Product => Boolean(product));
  }, [wishlist]);

  const isInWishlist = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const toggleWishlist = useCallback((productId: string) => {
    const current = getClientSnapshot();
    const product = getProductById(productId);
    if (current.includes(productId)) {
      writeWishlist(current.filter((id) => id !== productId));
      if (product) {
        toast("Removed from wishlist", { description: product.name });
      }
    } else {
      // Append strictly to the end so order matches exact click sequence.
      writeWishlist([...current, productId]);
      if (product) {
        toast.success("Saved to Zevora wishlist", { description: product.name });
      }
    }
  }, []);

  const removeFromWishlist = useCallback((productId: string) => {
    const current = getClientSnapshot();
    if (!current.includes(productId)) return;
    const product = getProductById(productId);
    writeWishlist(current.filter((id) => id !== productId));
    if (product) {
      toast("Removed from wishlist", { description: product.name });
    }
  }, []);

  const clearWishlist = useCallback(() => {
    writeWishlist([]);
    toast("Wishlist cleared");
  }, []);

  const moveItemToCart = useCallback(
    (productId: string) => {
      const product = getProductById(productId);
      if (!product) return;

      addItem({
        productId: product.id,
        name: product.name,
        category: product.category,
        price: product.price,
        image: product.image,
        color: product.colors[0]?.name ?? "Standard",
        size: product.sizes[0] ?? "One Size",
      });

      const current = getClientSnapshot();
      writeWishlist(current.filter((id) => id !== productId));

      toast.success(`${product.name} added to bag`);
      setIsCartOpen(true);
    },
    [addItem, setIsCartOpen]
  );

  const value = useMemo<WishlistContextValue>(
    () => ({
      wishlist,
      wishlistProducts,
      wishlistCount: wishlistProducts.length,
      hydrated,
      isInWishlist,
      toggleWishlist,
      removeFromWishlist,
      clearWishlist,
      moveItemToCart,
    }),
    [
      wishlist,
      wishlistProducts,
      hydrated,
      isInWishlist,
      toggleWishlist,
      removeFromWishlist,
      clearWishlist,
      moveItemToCart,
    ]
  );

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist(): WishlistContextValue {
  const ctx = useContext(WishlistContext);
  if (!ctx) {
    throw new Error("useWishlist must be used within a WishlistProvider.");
  }
  return ctx;
}
