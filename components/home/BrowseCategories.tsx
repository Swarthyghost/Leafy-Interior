import Image from "next/image";
import Link from "next/link";
import FadeIn from "@/components/ui/FadeIn";
import { PRODUCT_CATEGORIES } from "@/lib/categories";
import type { ProductCategory } from "@/types";

const TAGLINES: Record<ProductCategory, string> = {
  flowers: "Lifelike greenery, zero upkeep",
  pots: "Decorative flower pots",
  figurines: "Ornaments & collectibles",
};

export default function BrowseCategories({
  thumbnails,
}: {
  thumbnails: Partial<Record<ProductCategory, string>>;
}) {
  return (
    <section aria-labelledby="categories-heading" className="pt-16 md:pt-20">
      <div className="max-w-[1200px] mx-auto w-full px-6 md:px-10">
        <FadeIn className="flex items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-lime text-[11px] font-bold uppercase tracking-[0.22em] mb-2">
              Browse by category
            </p>
            <h2 id="categories-heading" className="text-[26px] md:text-[30px] font-extrabold leading-tight">
              Shop the Collection
            </h2>
          </div>
          <Link
            href="/shop"
            className="shrink-0 text-sm text-sub hover:text-lime transition-colors pb-1"
          >
            View All <span aria-hidden="true">→</span>
          </Link>
        </FadeIn>

        <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4">
          {PRODUCT_CATEGORIES.map((c, i) => (
            <li key={c.id}>
              <FadeIn delay={i * 0.07} y={14}>
                <Link
                  href={`/shop?type=${c.id}`}
                  className="group glass !rounded-2xl flex items-center gap-4 p-3.5 hover:border-lime/60 transition-colors"
                >
                  <span className="relative w-14 h-14 rounded-xl overflow-hidden bg-[#233318] shrink-0">
                    {thumbnails[c.id] && (
                      <Image
                        src={thumbnails[c.id] as string}
                        alt=""
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    )}
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block text-[15px] font-bold group-hover:text-lime transition-colors">
                      {c.label}
                    </span>
                    <span className="block text-[12.5px] text-sub truncate">{TAGLINES[c.id]}</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-sub group-hover:text-lime group-hover:translate-x-0.5 transition-all"
                  >
                    →
                  </span>
                </Link>
              </FadeIn>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
