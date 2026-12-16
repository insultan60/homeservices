import type { Metadata } from "next";
import { Container, CtaBand, PageHero, Reveal, ServiceCard, WhatsAppButton } from "../components/ui";
import { SERVICES, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Physiotherapy Services in Rawalpindi & Islamabad",
  description:
    "Home physiotherapy for stroke, bed-bound patients, spinal cord injury, Parkinson’s, knee & hip replacement, fractures, post-ICU recovery, back pain, arthritis, frozen shoulder, Bell’s palsy, chest physio, cerebral palsy, amputation and palliative care.",
  alternates: { canonical: "/services/" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="15 conditions we treat at home"
        image="https://images.pexels.com/photos/11581442/pexels-photo-11581442.jpeg?auto=compress&cs=tinysrgb&w=1600"
        crumbs={[{ label: "Services" }]}
        intro={<p>A certified physiotherapist comes to your home with the equipment needed, anywhere in {SITE.cities}, 24/7. Choose a condition to see how we help.</p>}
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

      <CtaBand />
    </>
  );
}
