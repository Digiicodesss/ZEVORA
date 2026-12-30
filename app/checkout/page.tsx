"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { CheckCircle2, Lock, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { useCart, type OrderRecord } from "@/components/cart-provider";
import { ProductImage } from "@/components/product-image";
import { formatPrice } from "@/lib/utils";

interface FormErrors {
  [key: string]: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function CheckoutPage() {
  const {
    items,
    hydrated,
    subtotal,
    shippingFee,
    taxAmount,
    total,
    placeOrder,
  } = useCart();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [country, setCountry] = useState("United States");

  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvc, setCardCvc] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [completedOrder, setCompletedOrder] = useState<OrderRecord | null>(null);

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (fullName.trim().length < 2) next.fullName = "Enter your full name.";
    if (!EMAIL_RE.test(email.trim())) next.email = "Enter a valid email address.";
    if (phone.trim().length < 6) next.phone = "Enter a valid phone number.";
    if (address.trim().length < 4) next.address = "Enter a street address.";
    if (city.trim().length < 2) next.city = "Enter a city.";
    if (postalCode.trim().length < 3) next.postalCode = "Enter a postal code.";
    const digits = cardNumber.replace(/\D/g, "");
    if (digits.length < 12) next.cardNumber = "Enter a valid card number.";
    if (!/^\d{2}\s?\/\s?\d{2}$/.test(cardExpiry.trim())) {
      next.cardExpiry = "Use MM/YY format.";
    }
    if (!/^\d{3,4}$/.test(cardCvc.trim())) next.cardCvc = "3 or 4 digits.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;
    const digits = cardNumber.replace(/\D/g, "");
    const record = placeOrder({
      shippingAddress: {
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        address: address.trim(),
        city: city.trim(),
        postalCode: postalCode.trim(),
        country: country.trim(),
      },
      paymentLast4: digits.slice(-4),
    });
    setCompletedOrder(record);
    toast.success(`Acquisition ${record.id} confirmed`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (completedOrder) {
    return (
      <div className="mx-auto max-w-3xl px-5 pb-24 pt-32 sm:px-8">
        <div className="border border-border-gold bg-surface p-8 text-center sm:p-12">
          <CheckCircle2
            className="mx-auto h-11 w-11 text-success"
            strokeWidth={1.4}
          />
          <p className="mt-5 text-[11px] font-medium tracking-[0.24em] uppercase text-gold">
            Acquisition Confirmed
          </p>
          <h1 className="mt-2 font-brand text-3xl tracking-[0.08em] uppercase text-foreground sm:text-4xl">
            Thank You, {completedOrder.shippingAddress.fullName.split(" ")[0]}
          </h1>
          <p className="mt-4 text-sm text-muted">
            Reference{" "}
            <span className="font-medium text-gold-light">
              {completedOrder.id}
            </span>{" "}
            has been saved to your private account.
          </p>

          <div className="mt-8 border-y border-border py-6 text-left">
            <ul className="divide-y divide-border">
              {completedOrder.items.map((item) => (
                <li
                  key={item.key}
                  className="flex items-center justify-between gap-4 py-3 text-sm"
                >
                  <div>
                    <p className="font-editorial text-lg">{item.name}</p>
                    <p className="text-[10px] tracking-[0.16em] uppercase text-muted">
                      {item.color} · {item.size} × {item.quantity}
                    </p>
                  </div>
                  <span className="tabular-nums text-gold-light">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex items-center justify-between border-t border-border pt-4 text-base font-medium">
              <span>Total Paid (•••• {completedOrder.paymentLast4})</span>
              <span className="tabular-nums text-gold-light">
                {formatPrice(completedOrder.total)}
              </span>
            </div>
          </div>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/account/orders"
              className="inline-flex h-12 items-center justify-center bg-gold px-8 text-[11px] font-semibold tracking-[0.22em] uppercase text-background hover:bg-gold-light"
            >
              View Order History
            </Link>
            <Link
              href="/shop"
              className="inline-flex h-12 items-center justify-center border border-border-gold px-8 text-[11px] font-medium tracking-[0.22em] uppercase text-gold-light hover:border-gold"
            >
              Continue Exploring
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-7xl px-5 pb-24 pt-32 sm:px-8 lg:px-12">
        <div className="h-12 w-56 animate-pulse bg-surface" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center px-5 pb-24 pt-36 text-center sm:px-8">
        <ShoppingBag className="h-10 w-10 text-gold/75" strokeWidth={1.3} />
        <h1 className="mt-5 font-brand text-3xl tracking-[0.1em] uppercase text-foreground">
          Your Bag Is Empty
        </h1>
        <p className="mt-3 text-sm text-muted">
          Add creations from the Zevora vault to proceed to private checkout.
        </p>
        <Link
          href="/shop"
          className="mt-8 inline-flex h-12 items-center justify-center bg-gold px-8 text-[11px] font-semibold tracking-[0.22em] uppercase text-background hover:bg-gold-light"
        >
          Explore Collections
        </Link>
      </div>
    );
  }

  const inputClass =
    "mt-1.5 h-11 w-full border border-border bg-surface px-3.5 text-sm text-foreground placeholder:text-muted/60 focus:border-gold focus:outline-none";
  const labelClass =
    "text-[10px] font-medium tracking-[0.18em] uppercase text-muted";

  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-28 sm:px-8 sm:pt-32 lg:px-12">
      <div className="mb-10 border-b border-border-gold pb-6">
        <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-gold">
          Private Concierge Checkout
        </p>
        <h1 className="mt-2 font-brand text-3xl tracking-[0.1em] uppercase text-foreground sm:text-4xl">
          Complete Acquisition
        </h1>
      </div>

      <div className="grid gap-12 lg:grid-cols-12">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-10 lg:col-span-7"
        >
          <fieldset>
            <legend className="font-editorial text-2xl text-foreground">
              Delivery Destination
            </legend>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="fullName" className={labelClass}>
                  Full Name
                </label>
                <input
                  id="fullName"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Alexander Vance"
                  className={inputClass}
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-danger">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label htmlFor="email" className={labelClass}>
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="client@zevora.luxury"
                  className={inputClass}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-danger">{errors.email}</p>
                )}
              </div>

              <div>
                <label htmlFor="phone" className={labelClass}>
                  Telephone
                </label>
                <input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (212) 555-0194"
                  className={inputClass}
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-danger">{errors.phone}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="address" className={labelClass}>
                  Street Address
                </label>
                <input
                  id="address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="725 Fifth Avenue"
                  className={inputClass}
                />
                {errors.address && (
                  <p className="mt-1 text-xs text-danger">{errors.address}</p>
                )}
              </div>

              <div>
                <label htmlFor="city" className={labelClass}>
                  City
                </label>
                <input
                  id="city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="New York"
                  className={inputClass}
                />
                {errors.city && (
                  <p className="mt-1 text-xs text-danger">{errors.city}</p>
                )}
              </div>

              <div>
                <label htmlFor="postalCode" className={labelClass}>
                  Postal Code
                </label>
                <input
                  id="postalCode"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="10022"
                  className={inputClass}
                />
                {errors.postalCode && (
                  <p className="mt-1 text-xs text-danger">{errors.postalCode}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="country" className={labelClass}>
                  Country
                </label>
                <select
                  id="country"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className={inputClass}
                >
                  <option>United States</option>
                  <option>Switzerland</option>
                  <option>France</option>
                  <option>United Kingdom</option>
                  <option>Italy</option>
                  <option>United Arab Emirates</option>
                  <option>Japan</option>
                </select>
              </div>
            </div>
          </fieldset>

          <fieldset className="border-t border-border pt-8">
            <legend className="flex items-center gap-2 font-editorial text-2xl text-foreground">
              <span>Payment Method</span>
              <Lock className="h-4 w-4 text-gold" strokeWidth={1.5} />
            </legend>
            <p className="mt-1 text-xs text-muted">
              Simulated checkout — no real card is charged.
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="cardNumber" className={labelClass}>
                  Card Number
                </label>
                <input
                  id="cardNumber"
                  inputMode="numeric"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  placeholder="4242 4242 4242 4242"
                  className={inputClass}
                />
                {errors.cardNumber && (
                  <p className="mt-1 text-xs text-danger">{errors.cardNumber}</p>
                )}
              </div>
              <div>
                <label htmlFor="cardExpiry" className={labelClass}>
                  Expiry (MM/YY)
                </label>
                <input
                  id="cardExpiry"
                  value={cardExpiry}
                  onChange={(e) => setCardExpiry(e.target.value)}
                  placeholder="09/29"
                  className={inputClass}
                />
                {errors.cardExpiry && (
                  <p className="mt-1 text-xs text-danger">{errors.cardExpiry}</p>
                )}
              </div>
              <div>
                <label htmlFor="cardCvc" className={labelClass}>
                  Security Code
                </label>
                <input
                  id="cardCvc"
                  inputMode="numeric"
                  value={cardCvc}
                  onChange={(e) => setCardCvc(e.target.value)}
                  placeholder="123"
                  className={inputClass}
                />
                {errors.cardCvc && (
                  <p className="mt-1 text-xs text-danger">{errors.cardCvc}</p>
                )}
              </div>
            </div>
          </fieldset>

          <button
            type="submit"
            className="flex h-13 w-full items-center justify-center bg-gold text-[11px] font-semibold tracking-[0.24em] uppercase text-background transition-colors hover:bg-gold-light"
          >
            Confirm Acquisition — {formatPrice(total)}
          </button>
        </form>

        <aside className="lg:col-span-5">
          <div className="border border-border-gold bg-surface p-6 sm:p-8">
            <h2 className="font-brand text-xl tracking-[0.14em] uppercase text-gold-light">
              Summary
            </h2>
            <ul className="mt-6 divide-y divide-border">
              {items.map((item) => (
                <li key={item.key} className="flex gap-4 py-4 first:pt-0">
                  <div className="relative aspect-[3/4] w-16 shrink-0 overflow-hidden bg-surface-elevated">
                    <ProductImage
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-editorial text-base leading-snug">
                      {item.name}
                    </p>
                    <p className="text-[10px] tracking-[0.14em] uppercase text-muted">
                      {item.color} · {item.size} × {item.quantity}
                    </p>
                  </div>
                  <span className="shrink-0 text-sm tabular-nums text-gold-light">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-4 space-y-2.5 border-t border-border pt-4 text-sm">
              <div className="flex justify-between">
                <span className="text-muted">Subtotal</span>
                <span className="tabular-nums">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Armored Courier</span>
                <span className="text-gold-light">
                  {shippingFee === 0 ? "Complimentary" : formatPrice(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Estimated Duties / Tax (8%)</span>
                <span className="tabular-nums">{formatPrice(taxAmount)}</span>
              </div>
              <div className="flex justify-between border-t border-border-gold pt-3 text-base font-medium">
                <span>Total</span>
                <span className="tabular-nums text-gold-light">
                  {formatPrice(total)}
                </span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
