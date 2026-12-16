import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container, CtaBand, PageHero, Reveal } from "../components/ui";
import { ArrowRightIcon } from "../components/Icons";
import { fmtDate, posts } from "@/lib/blogs";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Physiotherapy Blog & Health Tips",
  description: `Physiotherapy guides and recovery tips from the Home Physiotherapy team in ${SITE.cities}.`,
  alternates: { canonical: "/blogs/" },
};

export default function BlogsPage() {
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Physiotherapy guides & recovery tips"
        image="https://images.pexels.com/photos/20860591/pexels-photo-20860591.jpeg?auto=compress&cs=tinysrgb&w=1600"
        crumbs={[{ label: "Blogs" }]}
        intro={<p>Practical advice from our physiotherapists on pain relief, rehab after surgery and staying active at home.</p>}
      />
      <section className="py-20">
        <Container>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 120}>
                <Link href={`/blogs/${p.slug}/`} className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-navy-100 transition-all hover:-translate-y-1.5 hover:shadow-xl">
                  <div className="relative aspect-16/10 overflow-hidden">
                    <Image src={p.image} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-bold uppercase tracking-wider text-brand">
                      {p.category} · {fmtDate(p.date)}
                    </p>
                    <h2 className="mt-2 text-xl font-bold text-navy-900 group-hover:text-brand">{p.title}</h2>
                    <p className="mt-2 text-[15px] text-slate-600">{p.excerpt}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-navy-900">
                      Read article <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
