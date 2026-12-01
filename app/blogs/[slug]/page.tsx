import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, CtaBand, JsonLd, PageHero } from "../../components/ui";
import { CheckIcon } from "../../components/Icons";
import { fmtDate, getPost, posts } from "@/lib/blogs";
import { SITE } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blogs/[slug]">): Promise<Metadata> {
  const p = getPost((await params).slug);
  if (!p) return {};
  return { title: p.title, description: p.excerpt, alternates: { canonical: `/blogs/${p.slug}/` }, openGraph: { type: "article", images: [p.image] } };
}

export default async function PostPage({ params }: PageProps<"/blogs/[slug]">) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    description: p.excerpt,
    datePublished: p.date,
    image: `${SITE.url}${p.image}`,
    author: { "@type": "Organization", name: SITE.name },
    publisher: { "@type": "Organization", name: SITE.name, logo: { "@type": "ImageObject", url: `${SITE.url}/logo.svg` } },
  };
  return (
    <>
      <PageHero
        eyebrow={p.category}
        title={p.title}
        crumbs={[{ label: "Blogs", href: "/blogs/" }, { label: p.category }]}
        intro={<p className="text-base text-white/70">{fmtDate(p.date)}</p>}
      />
      <article className="py-14 sm:py-20">
        <Container className="max-w-3xl">
          <div className="relative aspect-video overflow-hidden rounded-3xl shadow-xl">
            <Image src={p.image} alt="" fill priority sizes="(min-width: 768px) 768px, 100vw" className="object-cover" />
          </div>
          <div className="mt-10">
            {p.body.map((b, i) =>
              b.h ? (
                <h2 key={i} className="mb-3 mt-10 text-2xl font-extrabold text-navy-900">
                  {b.h}
                </h2>
              ) : b.list ? (
                <ul key={i} className="my-4 space-y-2.5">
                  {b.list.map((x) => (
                    <li key={x} className="flex gap-3 text-[17px] leading-relaxed text-slate-700">
                      <CheckIcon className="mt-1.5 size-4 shrink-0 text-turq-dark" strokeWidth={3} />
                      {x}
                    </li>
                  ))}
                </ul>
              ) : (
                <p key={i} className="my-4 text-[17px] leading-relaxed text-slate-700">
                  {b.p}
                </p>
              ),
            )}
          </div>
          <p className="mt-12">
            <Link href="/blogs/" className="font-semibold text-brand hover:underline">
              ← All articles
            </Link>
          </p>
        </Container>
      </article>
      <CtaBand />
      <JsonLd data={schema} />
    </>
  );
}
