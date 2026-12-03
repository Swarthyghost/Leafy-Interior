import type { MetadataRoute } from "next";
import { getProducts } from "@/lib/products";

export const dynamic = "force-dynamic";

const BASE_URL = "https://leafy-interior.vercel.app";

const PAGES = ["", "/shop", "/shop?type=flowers", "/shop?type=pots", "/shop?type=figurines", "/contact", "/faq", "/our-story", "/delivery-information", "/return-policy"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getProducts().catch(() => []);

  return [
    ...PAGES.map((path) => ({ url: `${BASE_URL}${path}` })),
    ...products.map((p) => ({ url: `${BASE_URL}/product/${p.slug}` })),
  ];
}
