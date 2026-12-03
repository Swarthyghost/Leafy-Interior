import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types";
import HeroVideoBackground from "./HeroVideoBackground";

export default function Hero({ spotlightProduct }: { spotlightProduct: Product | null }) {
  return (
    <div className="relative pb-16">
      <div className="leafy-bg absolute inset-0">
        <HeroVideoBackground />
      </div>

      <section className="relative z-10 pt-[124px] md:pt-[140px] pb-8">
        <div className="max-w-[1200px] mx-auto w-full px-6 md:px-10 relative">
          <h1>
            <span className="block text-lime text-[11px] md:text-[13px] font-bold uppercase tracking-[0.18em] leading-relaxed mb-4 max-w-[34ch] md:max-w-none">
              Artificial Plants, Flower Pots &amp; Home Décor in Accra
            </span>
            <span className="block text-[clamp(38px,6vw,72px)] font-extrabold leading-[1.05] max-w-[9ch]">
              Style Naturally, Zero Upkeep
            </span>
          </h1>
          <p className="text-sub max-w-[42ch] mt-4 mb-7 text-[14.5px]">
            Shop premium artificial plants, decorative flower pots, figurines and ornaments for homes
            and offices in Ghana, with delivery across Accra.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/shop" className="bg-text text-bg px-[26px] py-3.5 rounded-full font-bold text-sm">
              Explore
            </Link>
          </div>

          {spotlightProduct && (
            <div className="glass p-4 w-[250px] absolute -top-1.5 right-10 z-10 hidden lg:block">
              <div className="aspect-square rounded-2xl overflow-hidden mb-3.5 bg-[#233318] relative">
                {spotlightProduct.images[0] && (
                  <Image src={spotlightProduct.images[0]} alt={spotlightProduct.name} fill className="object-cover" />
                )}
              </div>
              <div className="text-[11px] text-lime uppercase tracking-wider mb-1">Bestseller</div>
              <h4 className="text-base font-bold mb-3">{spotlightProduct.name}</h4>
              <Link
                href={`/product/${spotlightProduct.slug}`}
                className="block w-full text-center py-2.5 rounded-full bg-text text-bg font-bold text-[13px]"
              >
                Buy Now
              </Link>
            </div>
          )}

          <div className="glass p-4 w-[260px] relative z-10 mt-16 ml-auto hidden lg:block">
            <div className="flex items-center gap-2.5 mb-2.5">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#7C8A6E] to-[#3F4A32] shrink-0" />
              <div>
                <b className="text-[13.5px] block">Abena O.</b>
                <div className="text-lime text-[11px]">★★★★★</div>
              </div>
            </div>
            <p className="text-[12.5px] text-sub">
              &ldquo;Looks so real my guests always ask where I bought it — no watering, ever.&rdquo;
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
