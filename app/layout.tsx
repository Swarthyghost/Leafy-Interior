import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import NavSpacer from "@/components/layout/NavSpacer";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import FlyToCartLayer from "@/components/cart/FlyToCartLayer";
import { SITE_URL } from "@/lib/business";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const TITLE = "Artificial Plants, Pots & Home Décor in Accra | Leafy Interior";
const DESCRIPTION =
  "Shop artificial plants, flower pots, figurines & home décor in Ghana. Order via WhatsApp, no card needed. Delivery in East Legon, Spintex, Tema & Accra.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // One token per Search Console property: the old vercel.app one and www.leafyinterior.com.
  verification: {
    google: ["KGUOce-orqaUIzjCsXDIl35PXi5yqKGrtePnBANRQVo", "ODYAEGUoyyeROqtevsz9KJAOjQAXjye2rVi6QnFnelg"],
  },
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
    siteName: "Leafy Interior Ghana",
    locale: "en_GH",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${manrope.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-bg text-text">
        <Navbar />
        <NavSpacer />
        <main className="flex-1">{children}</main>
        <Footer />
        <CartDrawer />
        <FlyToCartLayer />
      </body>
    </html>
  );
}
