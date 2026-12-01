import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { children, faqs, find, getPage, lists, paras } from "@/lib/content";
import { posts, fmtDate } from "@/lib/blogs";
import { SERVICES, SITE, wa } from "@/lib/site";
import {
  ButtonLink,
  Checklist,
  Container,
  CtaBand,
  Eyebrow,
  FaqList,
  FlowLine,
  JsonLd,
  Reveal,
  SectionHead,
  ServiceCard,
  WhatsAppButton,
  faqSchema,
} from "./components/ui";
import { ActivityIcon, ArrowRightIcon, CheckIcon, ClockIcon, ShieldIcon, UsersIcon, WalletIcon } from "./components/Icons";

const home = getPage("home");

const HIGHLIGHTS = [
  { icon: ClockIcon, title: "24/7 home visits", text: `A physiotherapist at your door anywhere in ${SITE.cities}.` },
  { icon: ShieldIcon, title: "Certified DPT doctors", text: `${SITE.years}+ years treating patients in the twin cities.` },
  { icon: UsersIcon, title: "Female physiotherapists", text: "Available on request, for women’s health and comfort." },
  { icon: WalletIcon, title: `${SITE.price} per session`, text: `${SITE.sessionLength}, all equipment included.` },
];

const STEPS = [
  { title: "Book in a minute", text: `Message us on WhatsApp or call ${SITE.phone}. Choose a home visit or a clinic session at a time that suits you.` },
  { title: "Assessment & plan", text: "A certified physiotherapist assesses your condition and builds a treatment plan around your goals." },
  { title: "Move & feel better", text: "Hands-on treatment plus a home exercise programme, so you recover and stay pain free." },
];

export default function Home() {
  const intro = paras(home.sections[0]);
  const what = paras(find(home, "So, What is"))[0];
  const why = children(home, "Why Choose");
  const specialties = children(home, "Our Comprehensive");
  const who = lists(find(home, "Who Needs"));
  const conditions = lists(find(home, "What Physical Conditions"));
  const benefits = lists(find(home, "What are the benefits"));
  const qa = faqs(home);

  return (
    <>
      {/* Hero: full-bleed photo behind the see-through header */}
      <section>
        <div className="relative isolate overflow-hidden bg-navy-900 pt-[112px]">
          <Image src="/images/physio-hero.jpg" alt="" fill priority sizes="100vw" className="animate-slow-zoom -z-20 object-cover object-[70%_center]" />
          <div className="absolute inset-0 -z-10 bg-navy-950/35" />
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-navy-950/90 via-navy-950/65 to-brand/30" />
          <Container className="grid items-center gap-12 py-20 sm:py-24 lg:grid-cols-[1.25fr_0.75fr] lg:py-28">
            <div className="max-w-2xl">
              <div className="animate-rise">
                <Eyebrow light>Physiotherapy in {SITE.cities}</Eyebrow>
              </div>
              <h1 style={{ "--d": "100ms" } as CSSProperties} className="animate-rise mt-6 text-4xl font-extrabold leading-[1.08] text-white sm:text-5xl lg:text-6xl">
                Heal faster with expert <span className="text-turq">physiotherapy</span> at home
              </h1>
              <p style={{ "--d": "250ms" } as CSSProperties} className="animate-rise mt-5 max-w-xl text-lg leading-relaxed text-white/85">
                {intro[0]}
              </p>
              <div style={{ "--d": "400ms" } as CSSProperties} className="animate-rise mt-9 flex flex-wrap gap-3">
                <WhatsAppButton />
                <ButtonLink href="/services/" variant="outline-light">
                  Explore Services
                </ButtonLink>
              </div>
              <ul style={{ "--d": "500ms" } as CSSProperties} className="animate-rise mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/80">
                {["Certified DPT physiotherapists", "Home visits 24/7", "Female staff available"].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <CheckIcon className="size-4 text-turq" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            {/* Floating "next visit" card: unique to this site */}
            <div style={{ "--d": "600ms" } as CSSProperties} className="animate-rise hidden lg:block">
              <div className="animate-float rounded-3xl border border-white/15 bg-white/10 p-6 text-white shadow-2xl backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <span className="grid size-12 place-items-center rounded-2xl bg-turq text-navy-950">
                    <ActivityIcon className="size-6" />
                  </span>
                  <div>
                    <p className="font-heading text-lg font-bold">Home visit</p>
                    <p className="text-sm text-white/70">Physiotherapist on the way</p>
                  </div>
                </div>
                <dl className="mt-6 grid grid-cols-2 gap-3 text-sm">
                  {[
                    ["Session", SITE.sessionLength],
                    ["Fee", SITE.price],
                    ["Available", "24/7"],
                    ["Experience", `${SITE.years}+ years`],
                  ].map(([k, v]) => (
                    <div key={k} className="rounded-2xl bg-white/10 p-3">
                      <dt className="text-white/60">{k}</dt>
                      <dd className="mt-1 font-heading font-bold">{v}</dd>
                    </div>
                  ))}
                </dl>
                <a href={SITE.phoneHref} className="mt-5 flex items-center justify-center gap-2 rounded-full bg-white py-3 text-sm font-semibold text-navy-900 hover:bg-turq">
                  Call {SITE.phone}
                </a>
              </div>
            </div>
          </Container>
          <FlowLine className="absolute inset-x-0 bottom-8 -z-10 h-20 w-full opacity-70" />
        </div>
      </section>

      {/* Highlights */}
      <section className="py-14">
        <Container>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HIGHLIGHTS.map(({ icon: Icon, title, text }, i) => (
              <li
                key={title}
                data-reveal
                style={{ "--reveal-delay": `${i * 90}ms` } as CSSProperties}
                className="group flex gap-4 rounded-2xl border border-navy-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-lg"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                  <Icon className="size-6" />
                </span>
                <div>
                  <p className="font-heading font-bold">{title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Services */}
      <section className="bg-navy-50 py-20">
        <Container>
          <SectionHead
            eyebrow="Our Services"
            title="Physiotherapy care for every stage of recovery"
            intro="Six dedicated services, each delivered at your home or in our clinics by a certified physiotherapist."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 120}>
                <ServiceCard service={s} />
              </Reveal>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-slate-600">
            Not sure which service you need?{" "}
            <a href={wa("Hello, I'm not sure which physiotherapy service I need. Can you advise?")} target="_blank" rel="noopener" className="font-semibold text-brand underline">
              Ask a physiotherapist on WhatsApp
            </a>{" "}
            or call{" "}
            <a href={SITE.phoneHref} className="font-semibold text-navy-900 underline">
              {SITE.phone}
            </a>
            .
          </p>
        </Container>
      </section>

      {/* What is physiotherapy + who needs it */}
      <section className="py-20">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <div data-reveal="left" className="relative">
            <div className="relative aspect-4/3 overflow-hidden rounded-3xl shadow-xl">
              <Image src="/images/physio-leg-stretch.jpg" alt="Physiotherapist guiding a patient through a hamstring stretch" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="absolute -bottom-6 right-4 rounded-2xl bg-white p-5 shadow-xl ring-1 ring-navy-100 sm:right-8">
              <p className="font-heading text-3xl font-extrabold text-brand">{SITE.years}+</p>
              <p className="text-sm font-medium text-slate-600">years in the twin cities</p>
            </div>
          </div>
          <div>
            <SectionHead center={false} eyebrow="Who It Helps" title={<>Who needs <span className="mark-turq">physical therapy?</span></>} intro={what} />
            <div className="mt-8">
              <Checklist items={who} />
            </div>
          </div>
        </Container>
      </section>

      {/* Specialties: dark band */}
      <section className="px-3 py-3 sm:px-4">
        <div className="overflow-hidden rounded-3xl bg-navy-900 py-20">
          <Container>
            <SectionHead light eyebrow="Our Specialties" title="Comprehensive physiotherapy services" intro={paras(find(home, "Our Comprehensive"))[0]} />
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {specialties.map((x, i) => (
                <div
                  key={x.heading}
                  data-reveal
                  style={{ "--reveal-delay": `${(i % 3) * 90}ms` } as CSSProperties}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-turq/40 hover:bg-white/10"
                >
                  <span className="font-heading text-sm font-extrabold text-turq">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-3 text-lg font-bold text-white">{x.heading}</h3>
                  <p className="mt-2 line-clamp-4 text-[15px] leading-relaxed text-white/70">{paras(x)[0]}</p>
                </div>
              ))}
            </div>
          </Container>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20">
        <Container>
          <SectionHead eyebrow="How It Works" title="Three steps to moving better" intro="Every plan ends with the same goal: you, back to the life you want, without pain." />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {STEPS.map(({ title, text }, i) => (
              <div
                key={title}
                data-reveal
                style={{ "--reveal-delay": `${i * 120}ms` } as CSSProperties}
                className="group relative overflow-hidden rounded-3xl border border-navy-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <span className="absolute inset-0 translate-y-full bg-navy-900 transition-transform duration-500 ease-out group-hover:translate-y-0" aria-hidden="true" />
                <span className="absolute right-6 top-5 font-heading text-6xl font-extrabold text-navy-50 transition-colors duration-500 group-hover:text-white/10" aria-hidden="true">
                  0{i + 1}
                </span>
                <span className="relative grid size-14 place-items-center rounded-2xl bg-linear-to-br from-brand to-turq-dark font-heading text-xl font-extrabold text-white shadow-lg shadow-brand/30">
                  {i + 1}
                </span>
                <h3 className="relative mt-6 text-xl font-bold transition-colors duration-500 group-hover:text-white">{title}</h3>
                <p className="relative mt-3 text-[15px] leading-relaxed text-slate-600 transition-colors duration-500 group-hover:text-white/75">{text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Why us */}
      <section className="bg-navy-50 py-20">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHead center={false} eyebrow="Why Home Physio Pro" title="The reliable choice for lasting pain relief" />
            <ul className="mt-8 space-y-4">
              {why.map((w, i) => (
                <li key={w.heading} data-reveal style={{ "--reveal-delay": `${i * 90}ms` } as CSSProperties} className="flex gap-3">
                  <CheckIcon className="mt-1 size-5 shrink-0 text-brand" />
                  <p className="text-[15px] leading-relaxed text-slate-700">
                    <strong className="text-navy-900">{w.heading}.</strong> {paras(w)[0]}
                  </p>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/about-us/" variant="navy">
                About Us
                <ArrowRightIcon className="size-4" />
              </ButtonLink>
            </div>
          </div>
          <div data-reveal="right" className="grid grid-cols-2 gap-4">
            <div className="relative col-span-2 aspect-video overflow-hidden rounded-3xl shadow-xl">
              <Image src="/images/physio-exercise.jpg" alt="Physiotherapist supporting a patient during a balance exercise" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-3xl shadow-lg">
              <Image src="/images/physio-shoulder.jpg" alt="Physiotherapist treating a patient's shoulder" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
            </div>
            <div className="flex flex-col justify-center rounded-3xl bg-linear-to-br from-brand to-turq-dark p-6 text-white shadow-lg">
              <p className="font-heading text-4xl font-extrabold">24/7</p>
              <p className="mt-2 text-sm text-white/90">Home physiotherapy across {SITE.cities}</p>
            </div>
          </div>
        </Container>
      </section>

      {/* Conditions & benefits */}
      <section className="py-20">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHead center={false} eyebrow="Conditions We Treat" title="Back pain, frozen shoulder, sciatica and more" intro={paras(find(home, "What Physical Conditions"))[0]} />
            <div className="mt-8">
              <Checklist items={conditions} two />
            </div>
          </div>
          <div className="rounded-3xl border border-navy-100 bg-white p-8 shadow-sm" data-reveal>
            <Eyebrow>Benefits</Eyebrow>
            <h2 className="mt-4 text-2xl font-extrabold text-navy-900">What are the benefits of physiotherapy?</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-600">{paras(find(home, "What are the benefits"))[0]}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {benefits.map((b) => (
                <span key={b} className="rounded-full bg-turq-50 px-3.5 py-1.5 text-sm font-medium text-navy-800">
                  {b}
                </span>
              ))}
            </div>
            <div className="mt-8 flex items-center gap-4 rounded-2xl bg-navy-50 p-4">
              <Image src="/images/2025_10_images.jpeg" alt="Soothex Pain Relief Oil bottle" width={72} height={72} className="size-18 rounded-xl object-cover" />
              <div className="flex-1">
                <p className="font-heading font-bold">Soothex Pain Relief Oil</p>
                <p className="text-sm text-slate-600">Recommended between sessions · Rs 650 – Rs 1,350</p>
              </div>
              <Link href="/product/soothex-pain-relief-oil/" className="grid size-10 shrink-0 place-items-center rounded-full bg-navy-900 text-white hover:bg-brand" aria-label="View Soothex Pain Relief Oil">
                <ArrowRightIcon className="size-4" />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Blog teaser */}
      <section className="bg-navy-50 py-20">
        <Container>
          <SectionHead eyebrow="From Our Blog" title="Guides & recovery tips" intro="Practical advice from our physiotherapists." />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {posts.map((p, i) => (
              <Reveal key={p.slug} delay={i * 120}>
                <Link href={`/blogs/${p.slug}/`} className="group block h-full overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-navy-100 transition-all hover:-translate-y-1 hover:shadow-xl">
                  <div className="relative aspect-16/10 overflow-hidden">
                    <Image src={p.image} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="p-6">
                    <p className="text-xs font-bold uppercase tracking-wider text-brand">
                      {p.category} · {fmtDate(p.date)}
                    </p>
                    <h3 className="mt-2 text-lg font-bold text-navy-900 group-hover:text-brand">{p.title}</h3>
                    <p className="mt-2 line-clamp-2 text-sm text-slate-600">{p.excerpt}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQ */}
      {qa.length > 0 && (
        <section className="py-20">
          <Container className="max-w-3xl">
            <SectionHead eyebrow="FAQ" title="Common questions" />
            <div className="mt-10">
              <FaqList items={qa} openFirst />
            </div>
          </Container>
          <JsonLd data={faqSchema(qa)} />
        </section>
      )}

      <CtaBand />
    </>
  );
}
