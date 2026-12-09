import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import AboutLeafy from "@/components/home/AboutLeafy";
import FeaturedItem from "@/components/home/FeaturedItem";
import BrowseCategories from "@/components/home/BrowseCategories";
import ProductsGrid from "@/components/home/ProductsGrid";
import TopSelling from "@/components/home/TopSelling";
import Reviews from "@/components/home/Reviews";
import SpotlightBanner from "@/components/home/SpotlightBanner";
import { getFeaturedProducts, getProducts } from "@/lib/products";
import { PRODUCT_CATEGORIES } from "@/lib/categories";
import { DELIVERY_AREAS, SITE_URL, STORE_ADDRESS } from "@/lib/business";
import { STORE_WHATSAPP_NUMBER } from "@/lib/whatsapp";
import type { Product } from "@/types";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Products change via /admin at any time, so this page must always fetch
// fresh from Firestore rather than being statically cached at build time.
export const dynamic = "force-dynamic";

const STORE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: "Leafy Interior Ghana",
  alternateName: "Leafy Interior Gh",
  url: SITE_URL,
  image: `${SITE_URL}/images/image.jpg`,
  logo: `${SITE_URL}/images/logo.png`,
  telephone: `+${STORE_WHATSAPP_NUMBER}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${STORE_ADDRESS.street} (Digital Address ${STORE_ADDRESS.digitalAddress})`,
    addressLocality: STORE_ADDRESS.city,
    addressRegion: STORE_ADDRESS.region,
    addressCountry: "GH",
  },
  areaServed: ["Accra", ...DELIVERY_AREAS],
  sameAs: ["https://instagram.com/leafyinteriorgh"],
};

async function safeLoad<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await fn();
  } catch {
    return fallback;
  }
}

/**
 * One representative product per category — an admin's "Show in Top Selling"
 * pick wins for that category; otherwise fall back to featured, then in-stock.
 */
function highlightPerCategory(products: Product[]): Product[] {
  return PRODUCT_CATEGORIES.map(({ id }) => {
    const inCategory = products.filter((p) => p.category === id);
    if (inCategory.length === 0) return null;
    return (
      inCategory.find((p) => p.topSelling) ??
      inCategory.find((p) => p.featured) ??
      inCategory.find((p) => p.inStock) ??
      inCategory[0]
    );
  }).filter((p): p is Product => p !== null);
}

export default async function Home() {
  const [products, featured] = await Promise.all([
    safeLoad<Product[]>(getProducts, []),
    safeLoad<Product[]>(getFeaturedProducts, []),
  ]);

  // Exactly one product holds the Featured spot (set from the admin product list).
  const featuredItem = featured[0] ?? null;
  const topSelling = highlightPerCategory(products);

  // The hero card shouldn't repeat the featured product shown right below it.
  const spotlightProduct =
    topSelling.find((p) => p.id !== featuredItem?.id) ??
    products.find((p) => p.id !== featuredItem?.id) ??
    null;

  const categoryThumbnails = Object.fromEntries(
    topSelling.map((p) => [p.category, p.images[0]]),
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(STORE_JSON_LD).replace(/</g, "\\u003c") }}
      />
      <Hero spotlightProduct={spotlightProduct} />
      <FeaturedItem product={featuredItem} />
      <BrowseCategories thumbnails={categoryThumbnails} />
      <ProductsGrid products={products} />
      <TopSelling products={topSelling} />
      <SpotlightBanner />
      <AboutLeafy />
      <Reviews />
    </>
  );
}
