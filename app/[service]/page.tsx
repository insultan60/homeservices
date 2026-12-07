import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ButtonLink, Checklist, Container, CtaBand, FaqList, JsonLd, PageHero, Reveal, SectionHead, ServiceCard, WhatsAppButton, faqSchema } from "../components/ui";
import { ClockIcon, PhoneIcon, UsersIcon, WalletIcon } from "../components/Icons";
import { SERVICES, SITE } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ service: s.slug }));
}

const bySlug = (slug: string) => SERVICES.find((s) => s.slug === slug);

export async function generateMetadata({ params }: PageProps<"/[service]">): Promise<Metadata> {
  const svc = bySlug((await params).service);
  if (!svc) return {};
  return {
    title: `${svc.short} Physiotherapy at Home in Rawalpindi & Islamabad`,
    description: svc.blurb,
    alternates: { canonical: svc.path },
    openGraph: { images: [svc.image] },
  };
}

export default async function ServicePage({ params }: PageProps<"/[service]">) {
  const svc = bySlug((await params).service);
  if (!svc) notFound();
  const idx = SERVICES.indexOf(svc);
  const more = [1, 2, 3].map((d) => SERVICES[(idx + d) % SERVICES.length]);

  const schema = {
    "@context": "https://schema.org",
    "@type": "MedicalTherapy",
    name: svc.name,
    url: `${SITE.url}${svc.path}`,
    description: svc.blurb,
    provider: { "@type": "MedicalBusiness", name: SITE.name, telephone: "+92-313-6127383" },
  };

  return (
    <>
      <PageHero
        eyebrow="Home Physiotherapy"
        title={svc.name}
        image={svc.image}
        crumbs={[{ label: "Services", href: "/services/" }, { label: svc.short }]}
        intro={<p>{svc.blurb}</p>}
      >
        <WhatsAppButton text={`Hello, I would like to book a home visit for ${svc.name}.`} />
        <ButtonLink href={SITE.phoneHref} variant="outline-light">
          <PhoneIcon className="size-4" />
          {SITE.phone}
        </ButtonLink>
      </PageHero>

      {/* Key facts */}
      <section className="py-10">
        <Container>
          <ul className="grid gap-4 sm:grid-cols-3">
            {[
              { icon: WalletIcon, t: `${SITE.price} per session`, d: `${SITE.sessionLength}, all equipment included` },
              { icon: ClockIcon, t: "Home visits 24/7", d: `We come to you anywhere in ${SITE.cities}` },
              { icon: UsersIcon, t: "Female physiotherapists", d: "Available on request" },
            ].map(({ icon: Icon, t, d }) => (
              <li key={t} data-reveal className="flex items-center gap-4 rounded-2xl border border-navy-100 bg-white p-5 shadow-sm">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand">
                  <Icon className="size-6" />
                </span>
                <span>
                  <b className="block font-heading text-navy-900">{t}</b>
                  <span className="text-sm text-slate-600">{d}</span>
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* About the condition */}
      <section className="py-14 sm:py-20">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <div data-reveal="left" className="relative aspect-4/3 overflow-hidden rounded-3xl shadow-xl">
            <Image src={svc.image} alt={svc.imageAlt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div>
            <SectionHead center={false} eyebrow="About the condition" title={`${svc.short}: physiotherapy at home`} />
            <div className="mt-6 space-y-4 text-[17px] leading-relaxed text-slate-600">
              {svc.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Who it's for + what we do */}
      <section className="bg-navy-50 py-14 sm:py-20">
        <Container className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-navy-100 bg-white p-7 shadow-sm sm:p-9" data-reveal>
            <h2 className="text-2xl font-extrabold text-navy-900">Who this helps</h2>
            <div className="mt-6">
              <Checklist items={svc.helps} />
            </div>
          </div>
          <div className="rounded-3xl bg-navy-900 p-7 text-white shadow-sm sm:p-9" data-reveal>
            <h2 className="text-2xl font-extrabold">What we do at your home</h2>
            <div className="mt-6">
              <Checklist items={svc.treat} light />
            </div>
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-20">
        <Container className="max-w-3xl">
          <SectionHead eyebrow="FAQ" title="Frequently asked questions" />
          <div className="mt-10">
            <FaqList items={svc.faqs} openFirst />
          </div>
        </Container>
        <JsonLd data={faqSchema(svc.faqs)} />
      </section>

      <section className="bg-navy-50 py-20">
        <Container>
          <SectionHead eyebrow="More Services" title="Other conditions we treat at home" />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {more.map((s, i) => (
              <Reveal key={s.slug} delay={i * 120}>
                <ServiceCard service={s} />
              </Reveal>
            ))}
          </div>
          <div className="mt-10 text-center">
            <ButtonLink href="/services/" variant="outline">View all 15 services</ButtonLink>
          </div>
        </Container>
      </section>

      <CtaBand />
      <JsonLd data={schema} />
    </>
  );
}
