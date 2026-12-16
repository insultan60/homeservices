import type { Metadata } from "next";
import ContactForm from "../components/ContactForm";
import { Container, PageHero } from "../components/ui";
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from "../components/Icons";
import { SITE, wa } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us & Book a Physiotherapist",
  description: `Book physiotherapy at home or in clinic in Rawalpindi & Islamabad. Call ${SITE.phone}, WhatsApp us or email ${SITE.email}.`,
  alternates: { canonical: "/contact-us/" },
};

export default function Contact() {
  const cards = [
    { icon: WhatsAppIcon, t: "WhatsApp", d: "Fastest way to book", href: wa(), ext: true },
    { icon: PhoneIcon, t: SITE.phone, d: "Call us any time, 24/7", href: SITE.phoneHref },
    { icon: MailIcon, t: SITE.email, d: "We reply within a day", href: `mailto:${SITE.email}` },
  ];
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Book a home visit"
        image="https://images.pexels.com/photos/5473177/pexels-photo-5473177.jpeg?auto=compress&cs=tinysrgb&w=1600"
        crumbs={[{ label: "Contact" }]}
        intro={<p>Call, WhatsApp or send the form with your area. We confirm a time and send a certified physiotherapist to your home, day or night. Clinic visits are available too.</p>}
      />
      <section className="py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-4" data-reveal="left">
            {cards.map(({ icon: Icon, t, d, href, ext }) => (
              <a
                key={t}
                href={href}
                {...(ext ? { target: "_blank", rel: "noopener" } : {})}
                className="group flex items-center gap-4 rounded-2xl border border-navy-100 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-lg"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                  <Icon className="size-6" />
                </span>
                <span className="min-w-0">
                  <b className="block break-all font-heading text-navy-900">{t}</b>
                  <span className="text-sm text-slate-600">{d}</span>
                </span>
              </a>
            ))}
            <div className="rounded-2xl bg-navy-900 p-6 text-white">
              <p className="flex items-center gap-2 font-heading font-bold">
                <ClockIcon className="size-5 text-turq" />
                {SITE.hours}
              </p>
              <ul className="mt-4 space-y-3 text-sm text-white/80">
                {SITE.locations.map((l) => (
                  <li key={l.name} className="flex gap-2">
                    <MapPinIcon className="mt-0.5 size-4 shrink-0 text-turq" />
                    <span>
                      <b className="text-white">{l.name}</b>, {l.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div data-reveal="right">
            <ContactForm />
          </div>
        </Container>
      </section>
    </>
  );
}
