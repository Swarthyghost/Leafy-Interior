import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import ProductDetail from "@/components/product/ProductDetail";
import { getProductBySlug, getProductsByCategory } from "@/lib/products";
import { stripHtml } from "@/lib/richText";

export async function generateMetadata(
  { params }: PageProps<"/product/[slug]">,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug).catch(() => null);

  if (!product) {
    return {
      title: "Product Not Found | Leafy Interior Ghana",
    };
  }

  const previousImages = (await parent).openGraph?.images || [];
  const plainDescription = stripHtml(product.description).slice(0, 160);

  return {
    title: `${product.name} | Leafy Interior Ghana`,
    description: plainDescription,
    alternates: { canonical: `/product/${slug}` },
    openGraph: {
      title: product.name,
      description: plainDescription,
      url: `/product/${slug}`,
      images: [
        {
          url: product.images[0] || "",
          width: 800,
          height: 600,
          alt: product.name,
        },
        ...previousImages,
      ],
      type: "website",
    },
  };
}

export default async function ProductPage({ params }: PageProps<"/product/[slug]">) {
  const { slug } = await params;

  let product;
  try {
    product = await getProductBySlug(slug);
  } catch {
    product = null;
  }

  if (!product) notFound();

  let pots: Awaited<ReturnType<typeof getProductsByCategory>> = [];
  if (product.allowsPotAddon) {
    try {
      pots = await getProductsByCategory("pots");
    } catch {
      pots = [];
    }
  }

  return <ProductDetail product={product} pots={pots} />;
}
