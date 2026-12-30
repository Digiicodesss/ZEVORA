"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  Heart,
  Mic,
  MicOff,
  Send,
  ShoppingBag,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { useCart } from "@/components/cart-provider";
import { ProductImage } from "@/components/product-image";
import { useWishlist } from "@/components/wishlist-provider";
import { products, type Product } from "@/lib/products";
import { cn, formatPrice } from "@/lib/utils";

interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  text: string;
  matches?: Product[];
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionInstance;

function matchCatalog(query: string): { reply: string; matches: Product[] } {
  const q = query.trim().toLowerCase();
  const maxMatch = q.match(/(?:under|below|less than|max)\s*\$?\s*(\d[\d,]*)/i);
  const minMatch = q.match(/(?:over|above|more than|min)\s*\$?\s*(\d[\d,]*)/i);
  const maxPrice = maxMatch ? Number(maxMatch[1].replace(/,/g, "")) : null;
  const minPrice = minMatch ? Number(minMatch[1].replace(/,/g, "")) : null;

  const categoryKeywords: Array<[string[], string]> = [
    [["watch", "timepiece", "tourbillon", "chronograph", "horology"], "Luxury Watches"],
    [["ring", "earring", "bracelet", "diamond", "emerald", "jewelry", "jewellery"], "High Jewelry"],
    [["bag", "handbag", "tote", "clutch", "crocodile"], "Leather Goods"],
    [["perfume", "fragrance", "oud", "amber", "scent", "parfum", "woody", "floral"], "Perfumes"],
    [["coat", "trench", "overcoat", "outerwear", "jacket"], "Outerwear"],
    [["dress", "gown", "slip"], "Dresses"],
    [["knit", "sweater", "cardigan", "cashmere", "crewneck"], "Knitwear"],
    [["trouser", "pant", "flannel", "linen"], "Trousers"],
    [["belt", "sunglass", "eyewear", "acetate", "accessory", "accessories"], "Accessories"],
  ];

  let targetCategory: string | null = null;
  for (const [keys, cat] of categoryKeywords) {
    if (keys.some((k) => q.includes(k))) {
      targetCategory = cat;
      break;
    }
  }

  const tokens = q
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(
      (t) =>
        t.length >= 3 &&
        !["show", "find", "under", "over", "with", "for", "the", "and", "recommend", "looking", "want", "please", "some", "signature", "luxury"].includes(t)
    );

  const scored = products
    .filter((p) => (maxPrice !== null ? p.price <= maxPrice : true))
    .filter((p) => (minPrice !== null ? p.price >= minPrice : true))
    .map((p) => {
      let score = 0;
      const hay = `${p.name} ${p.category} ${p.materials} ${p.description} ${p.madeIn} ${p.colors.map((c) => c.name).join(" ")}`.toLowerCase();
      if (targetCategory && p.category === targetCategory) score += 6;
      for (const tok of tokens) {
        if (hay.includes(tok)) score += 2;
        if (p.name.toLowerCase().includes(tok)) score += 2;
      }
      return { product: p, score };
    })
    .filter((entry) => entry.score > 0 || maxPrice !== null || minPrice !== null)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((entry) => entry.product);

  if (scored.length === 0) {
    const fallback = [products[16], products[12], products[24]].filter(Boolean);
    return {
      reply:
        "I couldn't find an exact match for that request, so here are three house signatures across Outerwear, Fragrance, and Accessories.",
      matches: fallback,
    };
  }

  const priceNote = maxPrice !== null ? ` under ${formatPrice(maxPrice)}` : "";
  const catNote = targetCategory ? ` in ${targetCategory}` : "";
  return {
    reply: `Here ${scored.length === 1 ? "is a curated creation" : `are ${scored.length} curated creations`}${catNote}${priceNote} from the Zevora vault.`,
    matches: scored,
  };
}

const INITIAL_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  text: "Welcome to Zevora Concierge. Ask or speak naturally—try “dark leather belt under $600” or “recommend a woody perfume”.",
};

const QUICK_PROMPTS = [
  "Leather belt under $600",
  "Signature woody perfume",
  "Cashmere coat or knitwear",
  "Diamond jewelry",
];

export function AiConcierge() {
  const { addItem, setIsCartOpen } = useCart();
  const { isInWishlist, toggleWishlist, hydrated: wishlistReady } = useWishlist();

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [listening, setListening] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [speechSupported] = useState(() => {
    if (typeof window === "undefined") return false;
    const w = window as unknown as {
      SpeechRecognition?: SpeechRecognitionCtor;
      webkitSpeechRecognition?: SpeechRecognitionCtor;
    };
    return Boolean(w.SpeechRecognition || w.webkitSpeechRecognition);
  });

  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const msgSeqRef = useRef(0);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const speak = (text: string) => {
    if (!voiceEnabled || typeof window === "undefined" || !("speechSynthesis" in window)) {
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = 0.98;
      utter.pitch = 1;
      window.speechSynthesis.speak(utter);
    } catch {
      // Ignore synthesis errors gracefully.
    }
  };

  const sendQuery = (raw: string) => {
    const cleaned = raw.trim();
    if (!cleaned) return;

    const seq = ++msgSeqRef.current;
    const userMsg: ChatMessage = {
      id: `u_${seq}`,
      role: "user",
      text: cleaned,
    };
    const { reply, matches } = matchCatalog(cleaned);
    const botMsg: ChatMessage = {
      id: `a_${seq}`,
      role: "assistant",
      text: reply,
      matches,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
    speak(reply);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    sendQuery(input);
  };

  const toggleListening = () => {
    if (!speechSupported) {
      toast("Voice input isn't supported in this browser—please type below.");
      return;
    }
    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }

    const w = window as unknown as {
      SpeechRecognition?: SpeechRecognitionCtor;
      webkitSpeechRecognition?: SpeechRecognitionCtor;
    };
    const Ctor = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!Ctor) return;

    try {
      const rec = new Ctor();
      rec.lang = "en-US";
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      recognitionRef.current = rec;
      setListening(true);

      rec.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript ?? "";
        if (transcript) {
          setInput(transcript);
          sendQuery(transcript);
        }
      };
      rec.onerror = () => {
        setListening(false);
        toast("Couldn't hear that—please try again or type your question.");
      };
      rec.onend = () => setListening(false);
      rec.start();
    } catch {
      setListening(false);
    }
  };

  return (
    <div className="fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6">
      {open ? (
        <aside
          aria-label="Zevora Concierge assistant"
          className="flex h-[min(560px,80vh)] w-[min(380px,calc(100vw-2rem))] flex-col border border-border-gold bg-[#0b0c10] text-foreground shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border-gold px-4 py-3.5">
            <div className="flex items-center gap-2.5">
              <Sparkles className="h-4 w-4 text-gold" strokeWidth={1.5} />
              <div>
                <p className="font-brand text-xs tracking-[0.22em] uppercase text-gold-light">
                  Zevora Concierge
                </p>
                <p className="text-[10px] text-muted">Private Stylist · Voice &amp; Text</p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  setVoiceEnabled((v) => {
                    if (v && "speechSynthesis" in window) {
                      window.speechSynthesis.cancel();
                    }
                    return !v;
                  });
                }}
                aria-label={voiceEnabled ? "Mute voice replies" : "Unmute voice replies"}
                className="flex h-8 w-8 items-center justify-center text-muted hover:text-gold-light"
              >
                {voiceEnabled ? (
                  <Volume2 className="h-4 w-4" strokeWidth={1.5} />
                ) : (
                  <VolumeX className="h-4 w-4" strokeWidth={1.5} />
                )}
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close concierge"
                className="flex h-8 w-8 items-center justify-center text-muted hover:text-foreground"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  "flex flex-col gap-2",
                  msg.role === "user" ? "items-end" : "items-start"
                )}
              >
                <div
                  className={cn(
                    "max-w-[88%] px-3.5 py-2.5 text-xs leading-relaxed",
                    msg.role === "user"
                      ? "bg-gold text-background"
                      : "border border-border bg-surface text-foreground"
                  )}
                >
                  {msg.text}
                </div>

                {msg.matches && msg.matches.length > 0 && (
                  <div className="w-full space-y-2 pt-1">
                    {msg.matches.map((p) => {
                      const saved = wishlistReady && isInWishlist(p.id);
                      return (
                        <div
                          key={p.id}
                          className="flex gap-3 border border-border bg-surface p-2.5"
                        >
                          <Link
                            href={`/product/${p.id}`}
                            onClick={() => setOpen(false)}
                            className="relative aspect-[3/4] w-14 shrink-0 overflow-hidden bg-surface-elevated"
                          >
                            <ProductImage
                              src={p.image}
                              alt={p.name}
                              fill
                              sizes="56px"
                              className="object-cover"
                            />
                          </Link>
                          <div className="flex min-w-0 flex-1 flex-col justify-between">
                            <div>
                              <Link
                                href={`/product/${p.id}`}
                                onClick={() => setOpen(false)}
                                className="block truncate font-editorial text-sm text-foreground hover:text-gold-light"
                              >
                                {p.name}
                              </Link>
                              <p className="text-[10px] tracking-[0.14em] uppercase text-gold">
                                {formatPrice(p.price)}
                              </p>
                            </div>
                            <div className="mt-2 flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => {
                                  addItem({
                                    productId: p.id,
                                    name: p.name,
                                    category: p.category,
                                    price: p.price,
                                    image: p.image,
                                    color: p.colors[0]?.name ?? "Standard",
                                    size: p.sizes[0] ?? "One Size",
                                  });
                                  toast.success(`${p.name} added to bag`);
                                  setIsCartOpen(true);
                                }}
                                className="inline-flex h-7 items-center gap-1 bg-gold px-2.5 text-[9px] font-semibold tracking-[0.14em] uppercase text-background hover:bg-gold-light"
                              >
                                <ShoppingBag className="h-3 w-3" />
                                <span>Add</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => toggleWishlist(p.id)}
                                aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
                                className="inline-flex h-7 w-7 items-center justify-center border border-border text-foreground hover:border-gold"
                              >
                                <Heart
                                  className={cn(
                                    "h-3 w-3",
                                    saved && "fill-gold text-gold"
                                  )}
                                />
                              </button>
                              <Link
                                href={`/product/${p.id}`}
                                onClick={() => setOpen(false)}
                                className="ml-auto text-[9px] tracking-[0.16em] uppercase text-muted hover:text-gold-light"
                              >
                                View
                              </Link>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}

            {messages.length === 1 && (
              <div className="flex flex-wrap gap-1.5 pt-2">
                {QUICK_PROMPTS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendQuery(q)}
                    className="border border-border-gold px-2.5 py-1.5 text-[10px] text-foreground/85 hover:border-gold hover:text-gold-light"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-border-gold p-3"
          >
            <button
              type="button"
              onClick={toggleListening}
              aria-label={listening ? "Stop voice input" : "Start voice input"}
              className={cn(
                "flex h-9 w-9 shrink-0 items-center justify-center border transition-colors",
                listening
                  ? "border-gold bg-gold text-background"
                  : "border-border text-muted hover:border-gold hover:text-gold-light"
              )}
            >
              {listening ? (
                <MicOff className="h-4 w-4" strokeWidth={1.6} />
              ) : (
                <Mic className="h-4 w-4" strokeWidth={1.6} />
              )}
            </button>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={listening ? "Listening..." : "Ask your stylist..."}
              className="h-9 min-w-0 flex-1 bg-surface px-3 text-xs text-foreground placeholder:text-muted/70 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="flex h-9 w-9 shrink-0 items-center justify-center bg-gold text-background hover:bg-gold-light"
            >
              <Send className="h-3.5 w-3.5" strokeWidth={1.75} />
            </button>
          </form>
        </aside>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open Zevora Concierge AI stylist"
          className="flex h-12 items-center gap-2.5 border border-border-gold bg-background/95 px-4 text-[10px] font-medium tracking-[0.22em] uppercase text-gold-light shadow-xl backdrop-blur-md transition-colors hover:border-gold hover:bg-surface"
        >
          <Sparkles className="h-3.5 w-3.5 text-gold" strokeWidth={1.5} />
          <span className="hidden sm:inline">Zevora Concierge</span>
        </button>
      )}
    </div>
  );
}
