import type { Metadata } from "next";
import Image from "next/image";
import type { CSSProperties } from "react";
import { Container, CtaBand, Eyebrow, PageHero, SectionHead, WhatsAppButton } from "../components/ui";
import { find, getPage, paras, type Section } from "@/lib/content";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us & Our Physiotherapy Team",
  description: "Meet the certified physiotherapists behind Home Physiotherapy, treating patients at home across Rawalpindi & Islamabad.",
  alternates: { canonical: "/about-us/" },
};

const about = getPage("about-us");

function team() {
  const i = about.sections.findIndex((s) => s.heading.startsWith("Meet Our Team"));
  const rest: Section[] = about.sections.slice(i + 1);
  const out: { name: string; role: string; bio: string }[] = [];
  for (let k = 0; k < rest.length; k++) {
    const s = rest[k];
    if (s.blocks.length) {
      const m = s.heading.match(/^(.*?)\s*\((.*)\)$/);
      out.push({ name: m ? m[1] : s.heading, role: m ? m[2] : "", bio: paras(s)[0] ?? "" });
    } else if (rest[k + 1]) {
      out.push({ name: s.heading, role: rest[k + 1].heading.replace(/[()]/g, ""), bio: paras(rest[k + 1])[0] ?? "" });
      k++;
    }
  }
  return out;
}

const initials = (n: string) =>
  n.replace(/^(Dr|Mr|Miss|Mrs|Ms)\.?\s*/i, "").split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

export default function About() {
  const welcome = paras(find(about, "Welcome"));
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Physiotherapy you can trust, in the comfort of home"
        image="https://images.pexels.com/photos/20860613/pexels-photo-20860613.jpeg?auto=compress&cs=tinysrgb&w=1600"
        crumbs={[{ label: "About" }]}
        intro={<p>{welcome[0]}</p>}
      >
        <WhatsAppButton />
      </PageHero>

      <section className="py-20">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <div data-reveal="left">
            <Eyebrow>Who We Are</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold text-navy-900 sm:text-4xl">Welcome to Home Physiotherapy</h2>
            <div className="mt-5 space-y-4 text-[16px] leading-relaxed text-slate-700">
              {welcome.slice(1).map((p) => (
                <p key={p}>{p}</p>
              ))}
              <p className="font-semibold text-navy-900">
                Serving patients across {SITE.cities} for {SITE.years} years.
              </p>
            </div>
          </div>
          <div data-reveal="right" className="relative aspect-4/3 overflow-hidden rounded-3xl shadow-xl">
            <Image src="https://images.pexels.com/photos/20860621/pexels-photo-20860621.jpeg?auto=compress&cs=tinysrgb&w=1600" alt="Physiotherapist exercising with a patient at home" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </Container>
      </section>

      <section className="px-3 sm:px-4">
        <div className="rounded-3xl bg-navy-900 py-16">
          <Container className="grid gap-6 md:grid-cols-2">
            {[
              ["Our vision", paras(find(about, "Our Vision"))[0]],
              ["Our mission", paras(find(about, "Our Mission"))[0]],
            ].map(([t, d], i) => (
              <div key={t} data-reveal style={{ "--reveal-delay": `${i * 120}ms` } as CSSProperties} className="rounded-2xl border border-white/10 bg-white/5 p-8">
                <Eyebrow light>{t}</Eyebrow>
                <p className="mt-4 text-lg leading-relaxed text-white/85">{d}</p>
              </div>
            ))}
          </Container>
        </div>
      </section>

      <section id="team" className="scroll-mt-32 py-20">
        <Container>
          <SectionHead eyebrow="Meet Our Team" title="The people who will treat you" intro={paras(find(about, "Meet Our Team"))[0]} />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {team().map((m, i) => (
              <div
                key={m.name}
                data-reveal
                style={{ "--reveal-delay": `${(i % 3) * 90}ms` } as CSSProperties}
                className="rounded-3xl border border-navy-100 bg-white p-7 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="grid size-16 place-items-center rounded-2xl bg-linear-to-br from-brand to-turq-dark font-heading text-xl font-extrabold text-white">
                  {initials(m.name)}
                </div>
                <h3 className="mt-5 text-lg font-bold text-navy-900">{m.name}</h3>
                {m.role && <p className="mt-1 text-sm font-semibold text-brand">{m.role}</p>}
                <p className="mt-3 text-[15px] leading-relaxed text-slate-600">{m.bio}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
