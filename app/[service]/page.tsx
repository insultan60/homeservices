import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Sections from "../components/Sections";
import { Container, CtaBand, FaqList, JsonLd, PageHero, Reveal, SectionHead, ServiceCard, WhatsAppButton, ButtonLink, faqSchema } from "../components/ui";
import { ClockIcon, PhoneIcon, UsersIcon, WalletIcon } from "../components/Icons";
import { faqs, getPage, paras } from "@/lib/content";
import { SERVICES, SITE } from "@/lib/site";

export const dynamicParams = false;

const CTA_RE = /^(start your|schedule your|get started|contact us)/i;
const fix = (t: string) => t.replace("Isalambad", "Islamabad");

export function generateStaticParams() {
  return SERVICES.map((s) => ({ service: s.path.slice(1, -1) }));
}

const bySegment = (seg: string) => SERVICES.find((s) => s.path === `/${seg}/`);

export async function generateMetadata({ params }: PageProps<"/[service]">): Promise<Metadata> {
  const svc = bySegment((await params).service);
  if (!svc) return {};
  const p = getPage(svc.slug);
  return {
    title: fix(p.title.replace(/\s*[-|]\s*Home Physio Pro$/i, "")),
    description: p.description || svc.blurb,
    alternates: { canonical: svc.path },
    openGraph: { images: [svc.image] },
  };
}

export default async function ServicePage({ params }: PageProps<"/[service]">) {
  const svc = bySegment((await params).service);
  if (!svc) notFound();
  const page = getPage(svc.slug);
  const h1 = page.sections.find((s) => s.level === 1) ?? page.sections[0];
  const intro = paras(h1);
  const body = page.sections.filter((s) => s !== h1 && !CTA_RE.test(s.heading));
  const ctaSec = [...page.sections].reverse().find((s) => CTA_RE.test(s.heading));
  const qa = faqs(page);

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
        eyebrow={svc.short}
        title={fix(h1.heading)}
        image={svc.image}
        crumbs={[{ label: "Services", href: "/services/" }, { label: svc.short }]}
        intro={intro.slice(0, 2).map((p, i) => <p key={p} className={i ? "hidden sm:block" : "line-clamp-5 sm:line-clamp-none"}>{p}</p>)}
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

      <Sections sections={body} />

      {qa.length > 0 && (
        <section className="bg-navy-50 py-20">
          <Container className="max-w-3xl">
            <SectionHead eyebrow="FAQ" title="Frequently asked questions" />
            <div className="mt-10">
              <FaqList items={qa} openFirst />
            </div>
          </Container>
          <JsonLd data={faqSchema(qa)} />
        </section>
      )}

      <section className="py-20">
        <Container>
          <SectionHead eyebrow="More Services" title="Other ways we can help" />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.filter((s) => s.slug !== svc.slug)
              .slice(0, 3)
              .map((s, i) => (
                <Reveal key={s.slug} delay={i * 120}>
                  <ServiceCard service={s} />
                </Reveal>
              ))}
          </div>
        </Container>
      </section>

      <CtaBand
        title={ctaSec && ctaSec.heading.length <= 60 ? ctaSec.heading.replace(/!$/, "") : undefined}
        text={ctaSec ? paras(ctaSec)[0] || undefined : undefined}
      />
      <JsonLd data={schema} />
    </>
  );
}
