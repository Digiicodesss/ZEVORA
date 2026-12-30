"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  category: string;
  price: number;
  image: string;
  size: string;
  color: string;
  quantity: number;
}

export interface OrderShipping {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
}

export interface OrderRecord {
  id: string;
  createdAt: string;
  status: "Confirmed" | "Preparing" | "Dispatched";
  items: CartItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  shippingAddress: OrderShipping;
  paymentLast4: string;
}

interface StoreSnapshot {
  items: CartItem[];
  orders: OrderRecord[];
}

interface CartContextValue {
  items: CartItem[];
  orders: OrderRecord[];
  hydrated: boolean;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  itemCount: number;
  subtotal: number;
  shippingFee: number;
  taxAmount: number;
  total: number;
  addItem: (item: Omit<CartItem, "key" | "quantity">, quantity?: number) => void;
  removeItem: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  clearCart: () => void;
  placeOrder: (payload: {
    shippingAddress: OrderShipping;
    paymentLast4: string;
  }) => OrderRecord;
}

const CART_STORAGE_KEY = "zevora_cart_v1";
const ORDERS_STORAGE_KEY = "zevora_orders_v1";
const FREE_SHIPPING_THRESHOLD = 1000;
const STANDARD_SHIPPING_FEE = 45;
const TAX_RATE = 0.08;

const SERVER_SNAPSHOT: StoreSnapshot = { items: [], orders: [] };
let cachedRawCart: string | null = null;
let cachedRawOrders: string | null = null;
let cachedSnapshot: StoreSnapshot = SERVER_SNAPSHOT;
const listeners = new Set<() => void>();

function parseArray<T>(raw: string | null): T[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

function getClientSnapshot(): StoreSnapshot {
  if (typeof window === "undefined") return SERVER_SNAPSHOT;
  let rawCart: string | null = null;
  let rawOrders: string | null = null;
  try {
    rawCart = window.localStorage.getItem(CART_STORAGE_KEY);
    rawOrders = window.localStorage.getItem(ORDERS_STORAGE_KEY);
  } catch {
    return SERVER_SNAPSHOT;
  }

  if (rawCart !== cachedRawCart || rawOrders !== cachedRawOrders) {
    cachedRawCart = rawCart;
    cachedRawOrders = rawOrders;
    cachedSnapshot = {
      items: parseArray<CartItem>(rawCart),
      orders: parseArray<OrderRecord>(rawOrders),
    };
  }
  return cachedSnapshot;
}

function emitChange() {
  for (const listener of listeners) {
    listener();
  }
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (
      e.key === CART_STORAGE_KEY ||
      e.key === ORDERS_STORAGE_KEY ||
      e.key === null
    ) {
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function writeCart(nextItems: CartItem[]) {
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(nextItems));
  } catch {
    // Ignore storage quota errors cleanly.
  }
  emitChange();
}

function writeOrders(nextOrders: OrderRecord[]) {
  try {
    window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(nextOrders));
  } catch {
    // Ignore storage quota errors cleanly.
  }
  emitChange();
}

const subscribeNoop = () => () => {};
const getHydratedTrue = () => true;
const getHydratedFalse = () => false;

const CartContext = createContext<CartContextValue | null>(null);

function makeItemKey(productId: string, size: string, color: string): string {
  return `${productId}__${size}__${color}`;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const snapshot = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    () => SERVER_SNAPSHOT
  );
  const hydrated = useSyncExternalStore(
    subscribeNoop,
    getHydratedTrue,
    getHydratedFalse
  );
  const [isCartOpen, setIsCartOpen] = useState(false);

  const items = snapshot.items;
  const orders = snapshot.orders;

  const addItem = useCallback(
    (incoming: Omit<CartItem, "key" | "quantity">, quantity = 1) => {
      const current = getClientSnapshot().items;
      const key = makeItemKey(incoming.productId, incoming.size, incoming.color);
      const existing = current.find((item) => item.key === key);
      const next = existing
        ? current.map((item) =>
            item.key === key
              ? { ...item, quantity: item.quantity + quantity }
              : item
          )
        : [...current, { ...incoming, key, quantity }];
      writeCart(next);
    },
    []
  );

  const removeItem = useCallback((key: string) => {
    const current = getClientSnapshot().items;
    writeCart(current.filter((item) => item.key !== key));
  }, []);

  const updateQuantity = useCallback((key: string, quantity: number) => {
    const current = getClientSnapshot().items;
    if (quantity <= 0) {
      writeCart(current.filter((item) => item.key !== key));
      return;
    }
    writeCart(
      current.map((item) =>
        item.key === key ? { ...item, quantity: Math.min(quantity, 20) } : item
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    writeCart([]);
  }, []);

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const shippingFee = useMemo(() => {
    if (subtotal === 0) return 0;
    return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  }, [subtotal]);

  const taxAmount = useMemo(() => Math.round(subtotal * TAX_RATE), [subtotal]);

  const total = useMemo(
    () => subtotal + shippingFee + taxAmount,
    [subtotal, shippingFee, taxAmount]
  );

  const placeOrder = useCallback(
    ({
      shippingAddress,
      paymentLast4,
    }: {
      shippingAddress: OrderShipping;
      paymentLast4: string;
    }): OrderRecord => {
      const current = getClientSnapshot();
      const orderSubtotal = current.items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );
      const orderShipping =
        orderSubtotal === 0
          ? 0
          : orderSubtotal >= FREE_SHIPPING_THRESHOLD
            ? 0
            : STANDARD_SHIPPING_FEE;
      const orderTax = Math.round(orderSubtotal * TAX_RATE);
      const orderTotal = orderSubtotal + orderShipping + orderTax;
      const orderNumber = `ZVR-${Date.now().toString(36).toUpperCase().slice(-6)}`;

      const record: OrderRecord = {
        id: orderNumber,
        createdAt: new Date().toISOString(),
        status: "Confirmed",
        items: [...current.items],
        subtotal: orderSubtotal,
        shipping: orderShipping,
        tax: orderTax,
        total: orderTotal,
        shippingAddress,
        paymentLast4,
      };
      writeOrders([record, ...current.orders]);
      writeCart([]);
      return record;
    },
    []
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      orders,
      hydrated,
      isCartOpen,
      setIsCartOpen,
      itemCount,
      subtotal,
      shippingFee,
      taxAmount,
      total,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      placeOrder,
    }),
    [
      items,
      orders,
      hydrated,
      isCartOpen,
      itemCount,
      subtotal,
      shippingFee,
      taxAmount,
      total,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      placeOrder,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider.");
  }
  return ctx;
}
