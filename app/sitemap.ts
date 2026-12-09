import type { MetadataRoute } from "next";
import { getProducts } from "@/lib/products";
import { SITE_URL } from "@/lib/business";

export const dynamic = "force-dynamic";

const PAGES = ["", "/shop", "/shop?type=flowers", "/shop?type=pots", "/shop?type=figurines", "/contact", "/faq", "/our-story", "/delivery-information", "/return-policy"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getProducts().catch(() => []);

  return [
    ...PAGES.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...products.map((p) => ({ url: `${SITE_URL}/product/${p.slug}` })),
  ];
}
