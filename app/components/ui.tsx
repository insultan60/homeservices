import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { SITE, wa, type Service } from "@/lib/site";
import { ArrowRightIcon, CheckIcon, ClockIcon, PhoneIcon, ServiceIcon, WhatsAppIcon } from "./Icons";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-7xl px-4 sm:px-6 ${className}`}>{children}</div>;
}

/** Small pill above a section heading. */
export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p
      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] ${
        light ? "bg-white/10 text-turq" : "bg-brand-50 text-brand"
      }`}
    >
      <span className={`size-1.5 rounded-full ${light ? "bg-turq" : "bg-brand"}`} aria-hidden="true" />
      {children}
    </p>
  );
}

export function SectionHead({
  eyebrow,
  title,
  intro,
  center = true,
  light = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <div data-reveal className={`${center ? "mx-auto text-center" : ""} max-w-2xl`}>
      {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
      <h2 className={`mt-4 text-3xl font-extrabold leading-tight sm:text-4xl ${light ? "text-white" : "text-navy-900"}`}>{title}</h2>
      {intro && <p className={`mt-4 text-[17px] leading-relaxed ${light ? "text-white/75" : "text-slate-600"}`}>{intro}</p>}
    </div>
  );
}

type Variant = "brand" | "turq" | "navy" | "outline" | "outline-light" | "white" | "wa";

export function ButtonLink({
  href,
  children,
  variant = "brand",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  const styles = {
    brand: "bg-brand text-white hover:bg-brand-dark",
    turq: "bg-brand text-white hover:bg-brand hover:text-white-dark",
    navy: "bg-navy-900 text-white hover:bg-navy-800",
    outline: "border border-navy-900 text-navy-900 hover:bg-navy-900 hover:text-white",
    "outline-light": "border border-white/60 text-white hover:bg-white hover:text-navy-900",
    white: "bg-white text-navy-900 hover:bg-navy-50",
    wa: "bg-wa text-white hover:brightness-110",
  }[variant];
  const cls = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-semibold shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${styles} ${className}`;
  if (/^https?:/.test(href))
    return (
      <a href={href} target="_blank" rel="noopener" className={cls}>
        {children}
      </a>
    );
  if (/^(tel|mailto):/.test(href))
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

/** "Book on WhatsApp" button, the main way patients book. */
export function WhatsAppButton({ text, label = "Book a Session", className = "" }: { text?: string; label?: string; className?: string }) {
  return (
    <ButtonLink href={wa(text)} variant="wa" className={className}>
      <WhatsAppIcon className="size-5" />
      {label}
    </ButtonLink>
  );
}

/** Service card: photo with title over it, then the essentials. Links to the service page. */
export function ServiceCard({ service }: { service: Service }) {
  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-3xl bg-white ring-1 transition-all duration-300 hover:-translate-y-1.5 ${
        service.popular
          ? "shadow-[0_1px_3px_rgba(6,38,58,0.06),0_18px_40px_-14px_rgba(2,128,192,0.4)] ring-brand/35 hover:shadow-[0_28px_56px_-18px_rgba(2,128,192,0.5)]"
          : "shadow-[0_1px_3px_rgba(6,38,58,0.06),0_12px_32px_-12px_rgba(6,38,58,0.18)] ring-navy-100 hover:shadow-[0_28px_56px_-18px_rgba(6,38,58,0.32)]"
      }`}
    >
      <div className="relative aspect-4/3 overflow-hidden">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-navy-950/90 via-navy-950/25 to-transparent" />
        <div className="absolute left-4 right-4 top-4 flex items-start justify-between gap-2">
          <span className="grid size-11 place-items-center rounded-2xl bg-white/95 text-brand shadow-sm backdrop-blur">
            <ServiceIcon name={service.icon} className="size-6" />
          </span>
          {service.popular && (
            <span className="rounded-full bg-turq px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-navy-950 shadow-md">Most booked</span>
          )}
        </div>
        <div className="absolute inset-x-0 bottom-0 p-6">
          <h3 className="text-2xl font-extrabold leading-tight text-white">
            <Link href={service.path} className="after:absolute after:inset-0">
              {service.name}
            </Link>
          </h3>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] font-medium text-navy-700">
          <span className="inline-flex items-center gap-1.5">
            <ClockIcon className="size-4 text-brand" />
            {SITE.sessionLength}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CheckIcon className="size-4 text-brand" strokeWidth={3} />
            Home or clinic
          </span>
        </div>
        <p className="mt-4 line-clamp-3 text-[15px] leading-6 text-slate-600">{service.blurb}</p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Per session</p>
            <p className="font-heading text-2xl font-extrabold text-navy-900">{SITE.price}</p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition-all group-hover:bg-brand group-hover:shadow-md">
            Learn more
            <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </article>
  );
}

/** Navy banner at the top of inner pages. */
export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  crumbs,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  image?: string;
  crumbs?: { label: string; href?: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="px-3 pt-3 sm:px-4 sm:pt-4">
      <div className="relative isolate overflow-hidden rounded-3xl bg-navy-900">
        {image && (
          <>
            <Image src={image} alt="" fill sizes="100vw" priority className="animate-slow-zoom -z-20 object-cover" />
            <div className="absolute inset-0 -z-10 bg-linear-to-r from-navy-950 via-navy-950/85 to-brand/40" />
          </>
        )}
        <Container className="py-16 sm:py-24">
          <div className="max-w-2xl">
            {crumbs && (
              <nav aria-label="Breadcrumb" className="animate-rise mb-5 text-sm text-white/60">
                <Link href="/" className="hover:text-white">Home</Link>
                {crumbs.map((c) => (
                  <span key={c.label}>
                    <span className="mx-2 text-turq">/</span>
                    {c.href ? <Link href={c.href} className="hover:text-white">{c.label}</Link> : <span className="text-white/85">{c.label}</span>}
                  </span>
                ))}
              </nav>
            )}
            <div className="animate-rise">
              <Eyebrow light>{eyebrow}</Eyebrow>
            </div>
            <h1 className="animate-rise mt-5 text-4xl font-extrabold leading-[1.1] text-white sm:text-5xl" style={{ "--d": "90ms" } as CSSProperties}>
              {title}
            </h1>
            {intro && (
              <div className="animate-rise mt-5 space-y-3 text-lg leading-relaxed text-white/80" style={{ "--d": "180ms" } as CSSProperties}>
                {intro}
              </div>
            )}
            {children && (
              <div className="animate-rise mt-8 flex flex-wrap gap-3" style={{ "--d": "270ms" } as CSSProperties}>
                {children}
              </div>
            )}
          </div>
        </Container>
        <FlowLine className="absolute inset-x-0 bottom-6 -z-10 h-16 w-full opacity-60" />
      </div>
    </section>
  );
}

/** Closing call to action, used at the foot of most pages. */
export function CtaBand({
  title = "Ready to move without pain?",
  text = `Book a home visit or clinic session. ${SITE.price} per ${SITE.sessionLength} session, with female physiotherapists available.`,
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="px-3 pb-3 sm:px-4 sm:pb-4">
      <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-brand to-sky">
        <div className="pointer-events-none absolute -right-16 -top-16 size-80" aria-hidden="true">
          <span className="animate-ping-ring absolute inset-0 rounded-full border-2 border-white/30" />
          <span className="animate-ping-ring absolute inset-0 rounded-full border-2 border-white/20 [animation-delay:1.3s]" />
          <span className="absolute inset-16 rounded-full bg-white/10" />
        </div>
        <div className="absolute -bottom-24 left-1/3 size-64 rounded-full bg-navy-950/15" aria-hidden="true" />
        <Container className="relative flex flex-col items-start justify-between gap-8 py-14 md:flex-row md:items-center">
          <div className="max-w-2xl" data-reveal>
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">{title}</h2>
            <p className="mt-3 text-lg text-white/90">{text}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={wa()} variant="white">
              <WhatsAppIcon className="size-5 text-brand" />
              Book a Session
            </ButtonLink>
            <ButtonLink href={SITE.phoneHref} variant="outline-light">
              <PhoneIcon className="size-4" />
              {SITE.phone}
            </ButtonLink>
          </div>
        </Container>
      </div>
    </section>
  );
}

export type Faq = { q: string; a: string };

/** FAQ accordion on native <details>: works without JavaScript and animates where supported. */
export function FaqList({ items, openFirst = false, start = 1 }: { items: Faq[]; openFirst?: boolean; start?: number }) {
  return (
    <div className="space-y-3">
      {items.map((f, i) => (
        <details
          key={f.q}
          open={openFirst && i === 0}
          data-reveal
          style={{ "--reveal-delay": `${Math.min(i, 6) * 60}ms` } as CSSProperties}
          className="faq-item group relative overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-[0_1px_2px_rgba(6,38,58,0.04)] transition-[border-color,box-shadow] duration-300 open:border-brand/30 open:shadow-[0_18px_40px_-20px_rgba(6,38,58,0.35)] hover:border-navy-700/30"
        >
          <span className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-linear-to-b from-brand to-turq transition-transform duration-300 group-open:scale-y-100" aria-hidden="true" />
          <summary className="flex cursor-pointer list-none items-center gap-4 px-5 py-5 sm:px-6 [&::-webkit-details-marker]:hidden">
            <span className="hidden size-9 shrink-0 place-items-center rounded-xl bg-navy-50 font-heading text-sm font-extrabold text-navy-700 transition-colors group-open:bg-brand group-open:text-white sm:grid">
              {String(start + i).padStart(2, "0")}
            </span>
            <span className="flex-1 font-heading text-[16px] font-bold leading-snug text-navy-900 sm:text-[17px]">{f.q}</span>
            <span className="relative grid size-9 shrink-0 place-items-center rounded-full border border-navy-100 transition-colors group-open:border-brand group-open:bg-brand" aria-hidden="true">
              <span className="absolute h-0.5 w-3.5 rounded-full bg-navy-900 transition-colors group-open:bg-white" />
              <span className="absolute h-3.5 w-0.5 rounded-full bg-navy-900 transition-transform duration-300 group-open:scale-y-0" />
            </span>
          </summary>
          <div className="px-5 pb-6 sm:pl-[4.75rem] sm:pr-16">
            <p className="text-[15px] leading-relaxed text-slate-600">{f.a}</p>
          </div>
        </details>
      ))}
    </div>
  );
}

export function Checklist({ items, two = false, light = false }: { items: string[]; two?: boolean; light?: boolean }) {
  return (
    <ul className={`grid gap-x-6 gap-y-3 ${two ? "sm:grid-cols-2" : ""}`}>
      {items.map((t, i) => (
        <li key={t} data-reveal style={{ "--reveal-delay": `${Math.min(i, 8) * 50}ms` } as CSSProperties} className="flex gap-3">
          <span className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-full ${light ? "bg-turq/15 text-turq" : "bg-turq-50 text-turq-dark"}`}>
            <CheckIcon className="size-3.5" strokeWidth={3} />
          </span>
          <span className={`text-[15px] leading-relaxed ${light ? "text-white/85" : "text-slate-700"}`}>{t}</span>
        </li>
      ))}
    </ul>
  );
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export const faqSchema = (items: Faq[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

/** A smooth movement curve (like a joint's range of motion) that draws itself along the bottom of a hero. */
export function FlowLine({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1200 80" preserveAspectRatio="none" className={`pointer-events-none ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id="flow-grad" x1="0" x2="1">
          <stop offset="0" stopColor="#01a6eb" />
          <stop offset="1" stopColor="#01edc9" />
        </linearGradient>
      </defs>
      <path
        className="flow-line"
        pathLength={1}
        d="M0 52C120 52 160 18 260 18s150 50 260 50 160-46 270-46 150 40 250 40 120-20 160-20"
        fill="none"
        stroke="url(#flow-grad)"
        strokeWidth="2.5"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/** Wraps children in a scroll-reveal, staggered by `delay` milliseconds. */
export function Reveal({
  children,
  delay = 0,
  from,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  from?: "left" | "right" | "zoom";
  className?: string;
}) {
  return (
    <div data-reveal={from ?? ""} style={{ "--reveal-delay": `${delay}ms` } as CSSProperties} className={className}>
      {children}
    </div>
  );
}
