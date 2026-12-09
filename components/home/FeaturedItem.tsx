import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types";
import { categoryLabel } from "@/lib/categories";
import { formatGHS } from "@/lib/format";
import { effectivePrice, isDiscounted } from "@/lib/pricing";
import { stripHtml } from "@/lib/richText";
import FadeIn from "@/components/ui/FadeIn";

const TRUST_POINTS = [
  {
    label: "Premium Quality",
    icon: <path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5 6.6 19.5l1.2-6L3.3 9.3l6.1-.7L12 3Z" />,
  },
  {
    label: "Order on WhatsApp",
    icon: <path d="M4 5h16v11H9l-5 4V5Z" />,
  },
  {
    label: "Delivery across Accra",
    icon: (
      <>
        <path d="M3 6h11v10H3zM14 9h4l3 3v4h-7" />
        <circle cx="7" cy="18" r="1.6" />
        <circle cx="17" cy="18" r="1.6" />
      </>
    ),
  },
];

function summarize(html: string, max = 90): string {
  const text = stripHtml(html);
  return text.length > max ? `${text.slice(0, max).trimEnd()}…` : text;
}

export default function FeaturedItem({ product }: { product: Product | null }) {
  if (!product) return null;

  const onSale = isDiscounted(product);
  const summary = summarize(product.description);

  return (
    <section aria-label="Featured item" className="pt-4 md:pt-8">
      <div className="max-w-[1200px] mx-auto w-full px-6 md:px-10">
        <FadeIn>
          <div className="glass !rounded-[28px] overflow-hidden grid grid-cols-1 md:grid-cols-2 md:max-w-[1000px] md:mx-auto">
            <Link
              href={`/product/${product.slug}`}
              className="relative block aspect-[4/3] md:aspect-auto md:min-h-[420px] bg-[#233318]"
            >
              {product.images[0] && (
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 500px"
                  className="object-cover"
                />
              )}
              <span className="absolute top-4 left-4 inline-flex items-center gap-2 bg-lime text-bg text-[11px] font-extrabold uppercase tracking-[0.16em] px-3.5 py-2 rounded-full">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8L12 2Zm7 11l.9 2.6 2.6.9-2.6.9L19 20l-.9-2.6-2.6-.9 2.6-.9L19 13Z" />
                </svg>
                Featured
              </span>
            </Link>

            <div className="p-6 md:p-9 flex flex-col justify-center">
              <p className="text-lime text-[11px] font-bold uppercase tracking-[0.22em] mb-3">
                {categoryLabel(product.category)}
              </p>
              <h2 className="text-[24px] md:text-[30px] font-extrabold leading-tight mb-2">{product.name}</h2>
              {summary && <p className="text-sub text-[14px] leading-relaxed mb-6 max-w-[44ch]">{summary}</p>}

              <div className="flex items-center justify-between gap-4 mb-6">
                <div>
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-[26px] md:text-[30px] font-extrabold text-lime">
                      {formatGHS(effectivePrice(product))}
                    </span>
                    {onSale && (
                      <span className="text-sm text-sub line-through">{formatGHS(product.basePrice)}</span>
                    )}
                  </div>
                  {!product.inStock && <p className="text-xs text-sub mt-1">Currently sold out</p>}
                </div>
                <Link
                  href={`/product/${product.slug}`}
                  className="inline-flex items-center gap-2 bg-text text-bg font-bold text-sm px-6 py-3 rounded-2xl shrink-0 hover:bg-lime transition-colors"
                >
                  View <span aria-hidden="true">→</span>
                </Link>
              </div>

              <ul className="flex flex-wrap gap-2.5">
                {TRUST_POINTS.map((t) => (
                  <li
                    key={t.label}
                    className="inline-flex items-center gap-2 border border-glass-border rounded-full px-3.5 py-2 text-[12.5px] text-sub"
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-lime shrink-0"
                      aria-hidden="true"
                    >
                      {t.icon}
                    </svg>
                    {t.label}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
