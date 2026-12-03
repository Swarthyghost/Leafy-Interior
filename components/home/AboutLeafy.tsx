import Link from "next/link";
import FadeIn from "@/components/ui/FadeIn";
import { DELIVERY_AREAS } from "@/lib/business";
import { categoryLabel } from "@/lib/categories";
import { STORE_WHATSAPP_NUMBER } from "@/lib/whatsapp";
import type { ProductCategory } from "@/types";

const COLLECTIONS: { id: ProductCategory; pieces: string }[] = [
  {
    id: "flowers",
    pieces: "Premium artificial plants, from statement monsteras to snake plants.",
  },
  {
    id: "pots",
    pieces: "Decorative flower pots and elegant ceramic pots to frame every plant.",
  },
  {
    id: "figurines",
    pieces:
      "Artistic ornaments, kinetic décor, pendulum ornaments, decorative figurines, miniature sculptures, handmade crafts, desk accessories and collectibles.",
  },
];

export default function AboutLeafy() {
  return (
    <section aria-labelledby="about-heading" className="border-t border-line pt-20 md:pt-[110px]">
      <div className="max-w-[1200px] mx-auto w-full px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-[5fr_6fr] gap-12 lg:gap-24">
          <FadeIn className="lg:sticky lg:top-32 self-start">
            <p className="text-lime text-[11px] font-bold uppercase tracking-[0.22em] mb-4">
              Home &amp; office décor · Accra
            </p>
            <h2
              id="about-heading"
              className="text-[clamp(30px,4vw,48px)] font-extrabold leading-[1.1] tracking-tight mb-6 max-w-[14ch]"
            >
              Greenery and artistry, without the upkeep.
            </h2>
            <p className="text-[17px] leading-relaxed max-w-[40ch]">
              Leafy Interior Ghana brings beauty, greenery and artistic elegance into your home and
              office.
            </p>
          </FadeIn>

          <div>
            <FadeIn className="space-y-4 text-sub text-[14.5px] leading-[1.8] mb-10">
              <p>
                We specialize in premium artificial plants, decorative flower pots and luxury home
                décor. From statement monsteras, snake plants and elegant ceramic pots to unique
                sculptures, desk accessories and collectible models, our pieces add character and
                style to any space without the upkeep of real plants.
              </p>
              <p>
                Whether you&apos;re decorating your living room, bedroom, office, reception area or
                workspace, discover beautiful decorative pieces that complement your style.
              </p>
            </FadeIn>

            <ul className="border-b border-line">
              {COLLECTIONS.map((c, i) => (
                <li key={c.id} className="border-t border-line">
                  <FadeIn delay={i * 0.08}>
                    <Link
                      href={`/shop?type=${c.id}`}
                      className="group grid grid-cols-[auto_1fr_auto] items-start gap-4 md:gap-6 py-6"
                    >
                      <span className="text-[11px] text-sub tabular-nums pt-1.5">0{i + 1}</span>
                      <div>
                        <h3 className="text-lg font-bold mb-1.5 group-hover:text-lime transition-colors">
                          {categoryLabel(c.id)}
                        </h3>
                        <span className="block text-[13.5px] text-sub leading-relaxed">{c.pieces}</span>
                      </div>
                      <span
                        aria-hidden="true"
                        className="w-9 h-9 rounded-full border border-glass-border flex items-center justify-center group-hover:bg-lime group-hover:border-lime group-hover:text-bg transition-colors"
                      >
                        →
                      </span>
                    </Link>
                  </FadeIn>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <FadeIn className="glass mt-16 md:mt-24 p-7 md:p-12 grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-8 lg:items-end">
          <div>
            <h3 className="text-xl md:text-2xl font-extrabold mb-3">
              Delivery available across Accra
            </h3>
            <p className="text-sub text-[14px] mb-6 max-w-[56ch]">
              Browse and order conveniently via WhatsApp, with no card details required. We deliver
              to areas including:
            </p>
            <ul className="flex flex-wrap gap-2">
              {DELIVERY_AREAS.map((area) => (
                <li key={area} className="px-4 py-2 rounded-full border border-glass-border text-[13px]">
                  {area}
                </li>
              ))}
              <li className="px-1 py-2 text-[13px] text-sub">and surrounding areas</li>
            </ul>
          </div>
          <a
            href={`https://wa.me/${STORE_WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-center bg-text text-bg px-7 py-3.5 rounded-full font-bold text-sm hover:bg-lime transition-colors"
          >
            Order on WhatsApp
          </a>
        </FadeIn>
      </div>
    </section>
  );
}
