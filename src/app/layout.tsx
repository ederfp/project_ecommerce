import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { CartProvider } from "@/contexts/cart-context";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ShopPro - Sua Loja Online",
  description: "A melhor experiência de compra online com produtos de qualidade e preços imbatíveis. Frete grátis para todo o Brasil.",
  keywords: ["e-commerce", "loja online", "compras", "produtos", "descontos", "frete grátis"],
  authors: [{ name: "ShopPro Team" }],
  openGraph: {
    title: "ShopPro - Sua Loja Online",
    description: "A melhor experiência de compra online com produtos de qualidade e preços imbatíveis",
    url: "https://shoppro.com",
    siteName: "ShopPro",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ShopPro - Sua Loja Online",
    description: "A melhor experiência de compra online com produtos de qualidade e preços imbatíveis",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <CartProvider>
          {children}
          <Toaster />
        </CartProvider>
      </body>
    </html>
  );
}
