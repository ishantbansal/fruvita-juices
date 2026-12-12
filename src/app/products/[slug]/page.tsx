import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import JuiceBottle from "@/components/JuiceBottle";
import ProductCard from "@/components/ProductCard";
import Blob from "@/components/Blob";
import { getProduct, getSizeVariants, products } from "@/data/products";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: `${product.name} ${product.size}`,
    description: product.short,
    alternates: {
      canonical: `/products/${product.slug}`,
    },
    openGraph: {
      title: `${product.name} ${product.size} — Fruvita`,
      description: product.short,
      url: `/products/${product.slug}`,
      images: product.image ? [{ url: product.image }] : undefined,
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const variants = getSizeVariants(product);
  // other sizes of this flavor first, then the rest of the range
  const related = [
    ...products.filter((p) => p.flavor === product.flavor && p.slug !== product.slug),
    ...products.filter((p) => p.flavor !== product.flavor),
  ].slice(0, 4);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${product.name} ${product.size}`,
    description: product.short,
    brand: {
      "@type": "Brand",
      name: "Fruvita",
    },
    ...(product.image && { image: `https://fruvitajuices.com${product.image}` }),
    url: `https://fruvitajuices.com/products/${product.slug}`,
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <section className="relative overflow-hidden px-6 pt-14 pb-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage: `radial-gradient(circle at 15% 15%, ${product.colors.from}, transparent 45%), radial-gradient(circle at 85% 85%, ${product.colors.to}, transparent 45%)`,
          }}
        />
        <Blob
          color={product.colors.from}
          color2={product.colors.to}
          className="pointer-events-none absolute -top-20 -left-20 h-96 w-96 opacity-40 animate-float-slow"
        />
        <Blob
          color={product.colors.accent}
          className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 opacity-25 animate-float-slower"
        />
        <div className="mx-auto max-w-6xl">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-ink-soft)] hover:text-[var(--color-mango-deep)]"
          >
            ← Back to All Products
          </Link>

          <div className="mt-8 grid grid-cols-1 items-center gap-12 md:grid-cols-2">
            <div className="relative flex justify-center">
              {product.image ? (
                <div className="relative aspect-[3/4] w-72 max-w-full animate-float-slow overflow-hidden rounded-3xl shadow-[0_32px_48px_-16px_rgba(42,33,23,0.45)]">
                  <Image
                    src={product.image}
                    alt={`${product.name} ${product.size}`}
                    fill
                    sizes="288px"
                    priority
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="h-[360px] w-52 animate-float-slow">
                  <JuiceBottle {...product.colors} className="h-full w-full" label={product.name.split(" ")[0]} />
                </div>
              )}
            </div>

            <div>
              <span
                className="inline-block rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white"
                style={{ background: product.colors.accent }}
              >
                {product.size}
              </span>
              <h1 className="mt-5 font-display text-4xl font-semibold tracking-tight text-[var(--color-ink)] md:text-5xl">
                {product.name}
              </h1>
              <p className="mt-2 font-display text-xl italic text-[var(--color-ink-soft)]">
                {product.tagline}
              </p>
              {variants.length > 1 && (
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--color-ink-soft)]">
                    Available in
                  </span>
                  {variants.map((v) => (
                    <Link
                      key={v.slug}
                      href={`/products/${v.slug}`}
                      className={`rounded-full border px-3.5 py-1 text-xs font-semibold transition-colors ${
                        v.slug === product.slug
                          ? "text-white"
                          : "text-[var(--color-ink)] hover:border-[var(--color-ink)]"
                      }`}
                      style={
                        v.slug === product.slug
                          ? { background: product.colors.accent, borderColor: product.colors.accent }
                          : { borderColor: "var(--color-line)" }
                      }
                    >
                      {v.size}
                    </Link>
                  ))}
                </div>
              )}
              <p className="mt-6 text-lg leading-relaxed text-[var(--color-ink-soft)]">
                {product.long}
              </p>

              {product.healthFact && (
                <div className="mt-8 rounded-2xl border border-[var(--color-line)] bg-[var(--color-paper)] p-5">
                  <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--color-leaf)]">
                    Good to Know
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-soft)]">
                    {product.healthFact}
                  </p>
                </div>
              )}

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="rounded-full bg-[var(--color-ink)] px-8 py-3.5 text-sm font-semibold text-[var(--color-cream)] transition-transform hover:scale-105"
                >
                  Where to Buy
                </Link>
                <Link
                  href="/products"
                  className="rounded-full border border-[var(--color-ink)]/20 px-8 py-3.5 text-sm font-semibold text-[var(--color-ink)] transition-colors hover:border-[var(--color-ink)]"
                >
                  See All Products
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-[var(--color-cream-deep)] py-20">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="font-display text-2xl font-semibold text-[var(--color-ink)]">
              You Might Also Like
            </h2>
            <div className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
