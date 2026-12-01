import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Container, CtaBand, PageHero, Reveal, SectionHead, ServiceCard, WhatsAppButton } from "../components/ui";
import { children, getPage, paras } from "@/lib/content";
import { SERVICES, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Physiotherapy Services in Rawalpindi & Islamabad",
  description:
    "Home physiotherapy, pre and post-operative rehab, women’s health, pediatric, neurological rehabilitation and hijama in Rawalpindi & Islamabad.",
  alternates: { canonical: "/services/" },
};

export default function ServicesPage() {
  const specialties = children(getPage("home"), "Our Comprehensive");
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title={`Physiotherapy services in ${SITE.cities}`}
        image="/images/leg-mobility-stretch.jpg"
        crumbs={[{ label: "Services" }]}
        intro={<p>Every service is available as a home visit: a certified physiotherapist comes to you with the equipment needed, anywhere in {SITE.cities}. Clinic sessions are available too.</p>}
      >
        <WhatsAppButton />
      </PageHero>

      <section className="py-20">
        <Container>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 120}>
                <ServiceCard service={s} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-navy-50 py-20">
        <Container>
          <SectionHead eyebrow="Specialties" title="Everything our physiotherapists treat" />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {specialties.map((x, i) => (
              <div
                key={x.heading}
                data-reveal
                style={{ "--reveal-delay": `${(i % 3) * 90}ms` } as CSSProperties}
                className="rounded-2xl border border-navy-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="font-heading text-sm font-extrabold text-brand">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 text-lg font-bold text-navy-900">{x.heading}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{paras(x)[0]}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
