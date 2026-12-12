import Link from "next/link";
import Image from "next/image";
import JuiceBottle from "./JuiceBottle";
import type { Product } from "@/data/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group relative flex flex-col items-center overflow-hidden rounded-3xl border border-[var(--color-line)] bg-[var(--color-paper)] p-5 transition-all hover:-translate-y-1.5 hover:shadow-[0_24px_40px_-12px_rgba(42,33,23,0.2)]"
    >
      <div
        className="absolute -top-10 -right-10 h-32 w-32 rounded-full opacity-30 blur-2xl transition-all duration-300 group-hover:opacity-60 group-hover:scale-125"
        style={{ background: `linear-gradient(135deg, ${product.colors.from}, ${product.colors.to})` }}
      />
      <div
        className="absolute -bottom-12 -left-10 h-24 w-24 rounded-full opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-40"
        style={{ background: product.colors.accent }}
      />
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl shadow-[0_12px_24px_-10px_rgba(42,33,23,0.35)]">
        {product.image ? (
          <Image
            src={product.image}
            alt={`${product.name} ${product.size}`}
            fill
            sizes="(min-width: 768px) 240px, 45vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <JuiceBottle {...product.colors} className="h-full w-full" />
        )}
      </div>
      <span className="relative mt-5 text-center font-display text-lg font-semibold text-[var(--color-ink)]">
        {product.name}
      </span>
      <span
        className="relative mt-2 rounded-full border px-3 py-0.5 text-xs font-semibold"
        style={{ borderColor: product.colors.accent, color: product.colors.accent }}
      >
        {product.size}
      </span>
      <span
        className="relative mt-4 rounded-full px-4 py-1.5 text-xs font-semibold text-white transition-transform group-hover:scale-105"
        style={{ background: product.colors.accent }}
      >
        View Details
      </span>
    </Link>
  );
}
