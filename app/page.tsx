import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import HeroVideo from "./components/HeroVideo";
import { ServiceIcon } from "./components/Icons";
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
import { ArrowRightIcon, CheckIcon, ClockIcon, ShieldIcon, UsersIcon, WalletIcon } from "./components/Icons";

const home = getPage("home");

const HIGHLIGHTS = [
  { icon: ClockIcon, title: "24/7 home visits", text: `A physiotherapist at your door anywhere in ${SITE.cities}.` },
  { icon: ShieldIcon, title: "Certified DPT doctors", text: `${SITE.years}+ years treating patients in the twin cities.` },
  { icon: UsersIcon, title: "Female physiotherapists", text: "Available on request, for women’s health and comfort." },
  { icon: WalletIcon, title: `${SITE.price} per session`, text: `${SITE.sessionLength}, all equipment included.` },
];

const STEPS = [
  { title: "Book your home visit", text: `Message us on WhatsApp or call ${SITE.phone}. Tell us your area and a time that suits you, day or night.` },
  { title: "We come to your door", text: "A certified physiotherapist arrives with the equipment needed, assesses you and plans your treatment." },
  { title: "Recover at home", text: "Hands-on treatment plus a simple exercise plan for between visits, so you recover where you are comfortable." },
];

const HOME_FOR = [
  "Stroke, paralysis and bed-bound patients",
  "After knee or hip replacement and fractures",
  "Recovery after ICU or a hospital stay",
  "Parkinson’s and other neurological disorders",
  "Children with cerebral palsy or delayed milestones",
  "Severe back pain, neck pain and sciatica",
];

export default function Home() {
  const what = paras(find(home, "So, What is"))[0];
  const why = children(home, "Why Choose");
  const who = lists(find(home, "Who Needs"));
  const benefits = lists(find(home, "What are the benefits"));
  const qa = faqs(home);

  return (
    <>
      {/* Hero: full-bleed photo behind the see-through header */}
      <section>
        <div className="relative isolate overflow-hidden bg-navy-900 pt-[112px]">
          <HeroVideo src="/videos/physio-hero.mp4" poster="/images/home-session-poster.jpg" rate={0.85} />
          <div className="absolute inset-0 -z-10 bg-navy-950/35" />
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-navy-950/90 via-navy-950/65 to-brand/30" />
          <Container className="py-20 sm:py-28 lg:py-32">
            <div className="max-w-2xl">
              <div className="animate-rise">
                <Eyebrow light>Home Physiotherapy · {SITE.cities}</Eyebrow>
              </div>
              <h1 style={{ "--d": "100ms" } as CSSProperties} className="animate-rise mt-6 text-4xl font-extrabold leading-[1.08] text-white sm:text-5xl lg:text-6xl">
                Physiotherapy at Home in Rawalpindi &amp; Islamabad
              </h1>
              <p style={{ "--d": "180ms" } as CSSProperties} className="animate-rise mt-5 font-heading text-lg font-bold uppercase tracking-wider text-turq">We come to you. 24/7.</p>
              <p style={{ "--d": "250ms" } as CSSProperties} className="animate-rise mt-4 max-w-xl text-lg leading-relaxed text-white/85">
                Certified physiotherapists treat you in your own home across {SITE.cities}, bringing everything your session needs. No travel, no waiting rooms, just recovery where you are most comfortable.
              </p>
              <div style={{ "--d": "400ms" } as CSSProperties} className="animate-rise mt-9 flex flex-wrap gap-3">
                <WhatsAppButton label="Book a Home Visit" text="Hello Home Physiotherapy, I would like to book a physiotherapy home visit." />
                <ButtonLink href="/services/" variant="outline-light">
                  Our 15 Services
                </ButtonLink>
              </div>
              <ul style={{ "--d": "500ms" } as CSSProperties} className="animate-rise mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/80">
                {["Physiotherapist at your door", "All equipment brought", "Female staff available"].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <CheckIcon className="size-4 text-turq" />
                    {t}
                  </li>
                ))}
              </ul>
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

      {/* Home visits: the core service */}
      <section className="px-3 py-3 sm:px-4">
        <div className="overflow-hidden rounded-3xl bg-navy-900">
          <div className="grid lg:grid-cols-2">
            <div data-reveal="left" className="relative min-h-72 overflow-hidden lg:min-h-full">
              <Image src="https://images.pexels.com/photos/6111585/pexels-photo-6111585.jpeg?auto=compress&cs=tinysrgb&w=1600" alt="Physiotherapist guiding an elderly patient through strength exercises at home" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              <span className="absolute left-5 top-5 rounded-full bg-turq px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-navy-950">Home visits 24/7</span>
            </div>
            <div data-reveal="right" className="px-6 py-14 sm:px-12 lg:py-20">
              <Eyebrow light>Physiotherapy at Home</Eyebrow>
              <h2 className="mt-4 text-3xl font-extrabold leading-tight text-white sm:text-4xl">Expert treatment in the comfort of your own home</h2>
              <p className="mt-4 text-[17px] leading-relaxed text-white/75">
                Travelling to a clinic is hard when you are in pain, recovering from surgery or caring for a parent. Our physiotherapists
                come to you anywhere in {SITE.cities}, with the equipment needed, for {SITE.price} per {SITE.sessionLength} session.
              </p>
              <p className="mt-8 text-sm font-bold uppercase tracking-wider text-turq">Who we treat at home</p>
              <ul className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {HOME_FOR.map((t) => (
                  <li key={t} className="flex items-center gap-2.5 text-[15px] text-white/90">
                    <CheckIcon className="size-5 shrink-0 text-turq" />
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-sm font-bold uppercase tracking-wider text-turq">Areas we visit</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {SITE.areas.map((a) => (
                  <span key={a} className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-sm text-white/85">{a}</span>
                ))}
              </div>
              <div className="mt-10 flex flex-wrap gap-3">
                <WhatsAppButton label="Book a Home Visit" text="Hello Home Physiotherapy, I would like to book a physiotherapy home visit." />
                <ButtonLink href="/services/" variant="outline-light">All 15 Services</ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-navy-50 py-20">
        <Container>
          <SectionHead
            eyebrow="Our Services"
            title="Most booked home services"
            intro="We treat 15 conditions at home. These are the ones families call us for most."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.filter((s) => s.popular).map((s, i) => (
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
              <Image src="https://images.pexels.com/photos/20860596/pexels-photo-20860596.jpeg?auto=compress&cs=tinysrgb&w=1600" alt="Physiotherapist assessing a patient's neck and shoulders" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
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
            <SectionHead light eyebrow="What We Treat" title="All 15 conditions we treat at home" intro={`Every one of these is treated at your home by a certified physiotherapist, anywhere in ${SITE.cities}.`} />
            <div className="-mx-4 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
              {SERVICES.map((x, i) => (
                <Link
                  key={x.slug}
                  href={x.path}
                  data-reveal
                  style={{ "--reveal-delay": `${(i % 3) * 90}ms` } as CSSProperties}
                  className="group relative flex w-[82%] shrink-0 snap-start items-start gap-4 overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 sm:w-auto transition-all duration-300 hover:-translate-y-1 hover:border-turq/40 hover:bg-white/10"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-turq/15 text-turq">
                    <ServiceIcon name={x.icon} className="size-6" />
                  </span>
                  <span>
                    <span className="font-heading text-xs font-extrabold text-turq">{String(i + 1).padStart(2, "0")}</span>
                    <span className="mt-1 block font-bold leading-snug text-white">{x.name}</span>
                    <span className="mt-2 inline-block text-sm font-semibold text-turq group-hover:underline">Learn more →</span>
                  </span>
                </Link>
              ))}
            </div>
          </Container>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20">
        <Container>
          <SectionHead eyebrow="How It Works" title="How a home visit works" intro="Three simple steps, and you never have to leave the house." />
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
            <SectionHead center={false} eyebrow="Why Home Physiotherapy" title="The reliable choice for lasting pain relief" />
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
              <Image src="https://images.pexels.com/photos/20860594/pexels-photo-20860594.jpeg?auto=compress&cs=tinysrgb&w=1600" alt="Physiotherapist helping a patient stand at home" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-3xl shadow-lg">
              <Image src="https://images.pexels.com/photos/20860609/pexels-photo-20860609.jpeg?auto=compress&cs=tinysrgb&w=1600" alt="Physiotherapist stretching a patient's leg" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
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
            <SectionHead center={false} eyebrow="Why At Home" title="Why families choose home physiotherapy" intro="For patients who are weak, in pain or recovering from surgery, the journey to a clinic is often the hardest part. We remove it." />
            <div className="mt-8">
              <Checklist
                two
                items={[
                  "No travel for weak or bed-bound patients",
                  "Treatment in the rooms the patient lives in",
                  "Family can watch and learn the exercises",
                  "Lower infection risk after surgery or ICU",
                  "Visits available 24/7, at a time that suits you",
                  "Female physiotherapists on request",
                ]}
              />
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
