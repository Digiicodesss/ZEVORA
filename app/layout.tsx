import type { Metadata } from "next";
import { Cinzel, Montserrat, Playfair_Display } from "next/font/google";
import { Toaster } from "sonner";
import { AiConcierge } from "@/components/ai-concierge";
import { AuthProvider } from "@/components/auth-provider";
import { CartProvider } from "@/components/cart-provider";
import { Footer } from "@/components/footer";
import { MiniCart } from "@/components/mini-cart";
import { Navigation } from "@/components/navigation";
import { SmoothScroll } from "@/components/smooth-scroll";
import { WishlistProvider } from "@/components/wishlist-provider";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cinzel",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-playfair",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "ZEVORA | The Art of Premium Shopping",
    template: "%s | ZEVORA",
  },
  description:
    "Exclusive Swiss grand complications, high jewelry, artisanal leather goods, rare perfumes, and tailored atelier creations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${playfair.variable} ${montserrat.variable}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col bg-background font-sans text-foreground antialiased">
        <AuthProvider>
          <CartProvider>
            <WishlistProvider>
              <SmoothScroll>
                <Navigation />
                <main className="flex-1">{children}</main>
                <Footer />
                <MiniCart />
                <AiConcierge />
                <Toaster
                  position="bottom-right"
                  toastOptions={{
                    style: {
                      background: "#15161c",
                      color: "#f7f4ec",
                      border: "1px solid rgba(212, 175, 55, 0.35)",
                      borderRadius: "0px",
                    },
                  }}
                />
              </SmoothScroll>
            </WishlistProvider>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
