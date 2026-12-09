"use client";

import Link from "next/link";
import { useState } from "react";
import type { Product, ProductCategory } from "@/types";
import { PRODUCT_CATEGORIES, categoryLabel } from "@/lib/categories";
import ProductCard from "@/components/product/ProductCard";

const LIMIT = 8;

export default function ProductsGrid({ products }: { products: Product[] }) {
  const [active, setActive] = useState<ProductCategory | "all">("all");

  const filtered = active === "all" ? products : products.filter((p) => p.category === active);
  const shown = filtered.slice(0, LIMIT);

  const chip = (selected: boolean) =>
    `px-5 py-2 rounded-full text-sm border whitespace-nowrap transition-colors ${
      selected ? "bg-lime text-bg border-lime" : "border-glass-border text-sub hover:text-text"
    }`;

  return (
    <section aria-labelledby="products-heading" className="pt-14 md:pt-16">
      <div className="max-w-[1200px] mx-auto w-full px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <h2
              id="products-heading"
              className="text-[26px] md:text-[32px] font-extrabold leading-tight max-w-[18ch] mb-3"
            >
              Buy Artificial Plants &amp; Pots in Ghana
            </h2>
            <p className="text-sub text-sm max-w-[44ch]">
              Browse our premium faux plants, flower pots and ornaments. Order on WhatsApp, with
              delivery across Accra.
            </p>
          </div>

          <div className="flex gap-2.5 overflow-x-auto -mx-6 px-6 md:mx-0 md:px-0 pb-1">
            <button type="button" onClick={() => setActive("all")} className={chip(active === "all")}>
              All
            </button>
            {PRODUCT_CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setActive(c.id)}
                className={chip(active === c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {shown.length === 0 ? (
          <p className="text-center text-sub text-sm py-10">No products in this category yet.</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
            {shown.map((product) => (
              <ProductCard key={product.id} product={product} subtitle={categoryLabel(product.category)} />
            ))}
          </div>
        )}

        {filtered.length > LIMIT && (
          <div className="text-center mt-10">
            <Link
              href={active === "all" ? "/shop" : `/shop?type=${active}`}
              className="inline-block border border-glass-border px-7 py-3 rounded-full text-sm font-bold hover:border-lime hover:text-lime transition-colors"
            >
              View all products
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
