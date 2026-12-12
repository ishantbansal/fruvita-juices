import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Blob from "@/components/Blob";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Our Story",
  description: "Why Fruvita exists, our values, and how we make real-fruit juice.",
  alternates: {
    canonical: "/about",
  },
};

const values = [
  {
    title: "Fruit First",
    body: "If it's not real fruit, it's not in the bottle.",
  },
  {
    title: "Honest Labeling",
    body: "What's on the label is what's in the drink. No hidden surprises.",
  },
  {
    title: "Rooted in India",
    body: "Flavors that reflect real Indian tastes, not imported flavor trends.",
  },
  {
    title: "Quality at Every Step",
    body: "From sourcing to bottling, every stage is built around consistency and care.",
  },
];

const processColors = [
  "var(--color-mango-deep)",
  "var(--color-guava-deep)",
  "var(--color-lime-deep)",
  "var(--color-berry)",
];

const process = [
  { step: "01", title: "Sourcing", body: "We work with trusted farms and suppliers across India to source ripe, quality fruit at peak season, so every batch starts with the best raw material available." },
  { step: "02", title: "Processing", body: "Fruit is washed, sorted, and pressed under hygienic conditions, then pasteurized to lock in freshness and shelf life without relying on artificial preservatives." },
  { step: "03", title: "Bottling", body: "Juice is bottled fresh in sealed, tamper-evident packaging, ready to ship straight from our facility to your shelf." },
  { step: "04", title: "Quality Checks", body: "Every batch is checked against our internal quality standards and produced under FSSAI-compliant food safety practices." },
];

export default function AboutPage() {
  return (
    <div>
      <section className="gradient-mesh relative overflow-hidden px-6 pt-16 pb-20 text-center">
        <Blob
          color="var(--color-guava)"
          color2="var(--color-berry)"
          className="pointer-events-none absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 opacity-40 animate-spin-slow"
        />
        <Blob
          color="var(--color-lime)"
          className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 opacity-30 animate-float-slow"
        />
        <span className="inline-block rounded-full border border-[var(--color-leaf)]/40 bg-[var(--color-leaf)]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-leaf)]">
          Our Story
        </span>
        <h1 className="mx-auto mt-6 max-w-2xl font-display text-5xl font-semibold tracking-tight text-[var(--color-ink)] md:text-6xl">
          We started Fruvita because &ldquo;fruit juice&rdquo; shouldn&apos;t
          be a stretch of the imagination.
        </h1>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="relative overflow-hidden rounded-[2rem] shadow-[0_30px_60px_-20px_rgba(36,26,16,0.35)]">
          <Image
            src="/brand/orchard-harvest.webp"
            alt="Fruvita orchard harvest at golden hour, crates of ripe mangoes and guavas"
            width={1400}
            height={934}
            className="h-auto w-full object-cover"
            priority
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[var(--color-ink)]/70 to-transparent p-6 md:p-8">
            <p className="font-display text-lg italic text-[var(--color-cream)] md:text-xl">
              Orchard to bottle — where every Fruvita flavor begins.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 pb-20">
        <div className="rounded-3xl border border-[var(--color-line)] bg-[var(--color-paper)] p-10 md:p-14">
          <p className="text-lg leading-relaxed text-[var(--color-ink-soft)]">
            Fruvita began with{" "}
            <span className="font-semibold text-[var(--color-ink)]">
              Narinder Goyal in 2026
            </span>{" "}
            and a simple observation: most juice on the shelf leaned harder
            on flavoring and sugar than on actual fruit. We set out to build
            a juice brand that put real fruit back at the center — sourced
            thoughtfully, processed with care, and bottled without cutting
            corners.
          </p>
          <p className="mt-5 text-lg leading-relaxed text-[var(--color-ink-soft)]">
            Today, Fruvita makes six flavors — Mango, Guava, Mix Fruit, Litchi,
            Cranberry and Dragon Fruit — in bottles from 250 ml to 1.8 litres,
            sold across{" "}
            <span className="font-semibold text-[var(--color-ink)]">
              India
            </span>
            .
          </p>
        </div>
      </section>

      <section
        className="bg-[var(--color-cream-deep)] py-20"
        style={{
          backgroundImage: "url('/brand/doodle-pattern.webp')",
          backgroundSize: "420px",
          backgroundRepeat: "repeat",
        }}
      >
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-center font-display text-4xl font-semibold tracking-tight text-[var(--color-ink)]">
            Our Values
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={(i % 2) * 100}>
                <div className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-paper)] p-7">
                  <h3 className="font-display text-xl font-semibold text-[var(--color-ink)]">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-soft)]">
                    {v.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-center font-display text-4xl font-semibold tracking-tight text-[var(--color-ink)]">
          How We Make It
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          <Reveal className="relative overflow-hidden rounded-3xl shadow-[0_20px_40px_-16px_rgba(36,26,16,0.3)]">
            <Image
              src="/brand/ingredients-flatlay.webp"
              alt="Fresh mangoes, guavas, oranges, pomegranates, lychees, and pineapple sourced for Fruvita juices"
              width={1400}
              height={1050}
              className="h-full w-full object-cover"
            />
          </Reveal>
          <Reveal delay={100} className="relative overflow-hidden rounded-3xl shadow-[0_20px_40px_-16px_rgba(36,26,16,0.3)]">
            <Image
              src="/brand/bottling-line.webp"
              alt="Empty glass bottles moving through the Fruvita bottling line"
              width={1400}
              height={1050}
              className="h-full w-full object-cover"
            />
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-4">
          {process.map((p, i) => (
            <Reveal key={p.step} delay={i * 100} className="text-center">
              <span
                className="font-display text-5xl italic"
                style={{ color: processColors[i % processColors.length] }}
              >
                {p.step}
              </span>
              <h3 className="mt-3 font-display text-lg font-semibold text-[var(--color-ink)]">
                {p.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-soft)]">
                {p.body}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="gradient-mesh-deep rounded-[2.5rem] px-8 py-16 text-center text-[var(--color-cream)] md:px-16">
          <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
            Taste the Difference
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[var(--color-cream)]/80">
            Explore our full range of real-fruit juices.
          </p>
          <Link
            href="/products"
            className="mt-8 inline-block rounded-full bg-[var(--color-mango)] px-8 py-3.5 text-sm font-semibold text-white transition-transform hover:scale-105"
          >
            Shop the Range →
          </Link>
        </div>
      </section>
    </div>
  );
}
