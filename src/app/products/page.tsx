import type { Metadata } from "next";
import ProductCard from "@/components/ProductCard";
import Blob from "@/components/Blob";
import Reveal from "@/components/Reveal";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Our Juices",
  description:
    "Explore the Fruvita range — Mango, Guava, Mix Fruit, Litchi, Cranberry and Dragon Fruit in 250 ml, 1 litre and 1.8 litre bottles.",
  alternates: {
    canonical: "/products",
  },
};

export default function ProductsPage() {
  return (
    <div>
      <section className="gradient-mesh relative overflow-hidden px-6 pt-16 pb-14 text-center">
        <Blob
          color="var(--color-lychee)"
          color2="var(--color-guava)"
          className="pointer-events-none absolute -top-16 right-0 h-72 w-72 opacity-50 animate-float-slow"
        />
        <Blob
          color="var(--color-lime)"
          className="pointer-events-none absolute -bottom-20 left-0 h-64 w-64 opacity-40 animate-float-slower"
        />
        <span className="inline-block rounded-full border border-[var(--color-mango)]/40 bg-[var(--color-mango)]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-mango-deep)]">
          Six Flavors
        </span>
        <h1 className="mx-auto mt-6 max-w-3xl font-display text-5xl font-semibold tracking-tight text-[var(--color-ink)] md:text-6xl">
          Explore the Range
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg text-[var(--color-ink-soft)]">
          Pick your flavor and your bottle size — from a handy 250 ml to the 1.8
          litre family bottle.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4">
          {products.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 4) * 80}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
