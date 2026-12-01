import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import OrderBox from "../../components/OrderBox";
import { Checklist, Container, CtaBand, Eyebrow, JsonLd } from "../../components/ui";
import { LeafIcon } from "../../components/Icons";
import { find, getPage, lists, paras } from "@/lib/content";
import { SITE } from "@/lib/site";

const p = getPage("soothex-pain-relief-oil");

export const metadata: Metadata = {
  title: "Soothex Pain Relief Oil – Joint, Back & Muscle Pain Relief",
  description: p.description,
  alternates: { canonical: "/product/soothex-pain-relief-oil/" },
  openGraph: { images: ["/images/2025_10_images.jpeg"] },
};

const ingredients = [
  ["Basil, Cardamom & Ginger oils", "Increases blood circulation"],
  ["Eucalyptus & Peppermint oils", "Reduces inflammation and swelling"],
  ["Lavender & Rosemary oils", "Relaxes muscles"],
  ["Spearmint & Wintergreen oils", "Relieves deep tissue pain"],
  ["Sweet Almond, Jojoba & Olive oils", "Moisturises the skin"],
];

export default function Product() {
  const desc = paras(find(p, "Soothex Pain Relief Oil Deep"))[0];
  const how = (paras(find(p, "How to Use"))[0] ?? "")
    .replace(/^Follow these steps to use this product:\s*/, "")
    .split(/Step \d+:\s*/)
    .filter(Boolean);
  const benefits = lists(find(p, "Potential Benefit"));
  const why = lists(find(p, "Why Choose"));
  const review = lists(find(p, "1 review"))[0] ?? "";
  const [who, text] = review.split(/\s–\s[A-Z][a-z]+ \d+, \d{4}\s*/);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Soothex Pain Relief Oil",
    image: `${SITE.url}/images/2025_10_images.jpeg`,
    description: p.description,
    brand: { "@type": "Brand", name: SITE.name },
    offers: { "@type": "AggregateOffer", priceCurrency: "PKR", lowPrice: 650, highPrice: 1350, availability: "https://schema.org/InStock" },
  };

  return (
    <>
      <section className="pb-16 pt-10 sm:pt-14">
        <Container>
          <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
            <Link href="/" className="hover:text-brand">Home</Link>
            <span className="mx-2 text-turq-dark">/</span>Shop<span className="mx-2 text-turq-dark">/</span>
            <span className="text-navy-900">Soothex Pain Relief Oil</span>
          </nav>
          <div className="mt-8 grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="relative overflow-hidden rounded-3xl bg-navy-50 p-8 lg:sticky lg:top-36">
              <div className="absolute -right-10 -top-10 size-48 rounded-full bg-turq/20 blur-2xl" aria-hidden="true" />
              <Image src="/images/2025_10_images.jpeg" alt="Soothex Pain Relief Oil bottle" width={800} height={800} priority className="relative mx-auto w-full max-w-md rounded-2xl object-contain" />
            </div>
            <div>
              <span className="rounded-full bg-turq px-3 py-1 text-xs font-bold uppercase tracking-wider text-navy-950">Sale</span>
              <h1 className="mt-4 text-4xl font-extrabold leading-tight text-navy-900 sm:text-5xl">Soothex Pain Relief Oil</h1>
              <p className="mt-4 text-lg leading-relaxed text-slate-600">{paras(p.sections.find((s) => s.level === 1))[3] ?? desc}</p>
              <OrderBox />
              {text && (
                <figure className="mt-8 rounded-2xl border border-navy-100 bg-white p-5 shadow-sm">
                  <p className="tracking-widest text-amber-500" aria-label="5 out of 5 stars">★★★★★</p>
                  <blockquote className="mt-2 text-[15px] text-slate-700">“{text.trim()}”</blockquote>
                  <figcaption className="mt-2 text-sm font-bold text-navy-900">{who}</figcaption>
                </figure>
              )}
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-navy-50 py-20">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div data-reveal>
            <Eyebrow>About the Oil</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold text-navy-900">Deep relief for joint, muscle &amp; back pain</h2>
            <p className="mt-4 text-[16px] leading-relaxed text-slate-700">{desc}</p>
            <h3 className="mt-8 text-xl font-bold text-navy-900">How to use</h3>
            <ol className="mt-4 space-y-3">
              {how.map((h, i) => (
                <li key={h} className="flex gap-3">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand font-heading text-sm font-bold text-white">{i + 1}</span>
                  <span className="text-[15px] leading-relaxed text-slate-700">{h.trim()}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="space-y-3">
            {ingredients.map(([n, e], i) => (
              <div key={n} data-reveal style={{ "--reveal-delay": `${i * 70}ms` } as CSSProperties} className="flex items-center gap-4 rounded-2xl border border-navy-100 bg-white p-5 shadow-sm">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-turq-50 text-turq-dark">
                  <LeafIcon className="size-6" />
                </span>
                <div>
                  <h3 className="font-heading font-bold text-navy-900">{n}</h3>
                  <p className="text-sm text-slate-600">{e}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow>Benefits</Eyebrow>
            <h2 className="mb-6 mt-4 text-3xl font-extrabold text-navy-900">What it helps with</h2>
            <Checklist items={benefits} />
          </div>
          <div>
            <Eyebrow>Why Soothex</Eyebrow>
            <h2 className="mb-6 mt-4 text-3xl font-extrabold text-navy-900">Recommended by physiotherapists</h2>
            <Checklist items={why} />
          </div>
        </Container>
      </section>
      <CtaBand title="Need more than pain relief oil?" />
      <JsonLd data={schema} />
    </>
  );
}
