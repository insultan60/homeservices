import type { CSSProperties } from "react";
import type { Section } from "@/lib/content";
import { paras } from "@/lib/content";
import { Checklist, Container, Eyebrow } from "./ui";

/**
 * Renders a page's extracted sections as designed blocks:
 * a level-2 section becomes a two-column text block; level-3 sections after it become a card grid;
 * short sections after a "process / how it works" heading become numbered steps.
 */
type Group = { head: Section; cards: Section[]; steps: Section[] };

function group(sections: Section[]): Group[] {
  const out: Group[] = [];
  const list = sections.filter((s) => !s.faq && s.level !== 1);
  for (let i = 0; i < list.length; i++) {
    const s = list[i];
    const hasChildren = (list[i + 1]?.level ?? 0) > s.level;
    const last = out[out.length - 1];
    if (s.level >= 3 && last) {
      last.cards.push(s);
      continue;
    }
    if (last && /process|how .*work|steps/i.test(last.head.heading) && !last.cards.length && !hasChildren && s.blocks.length <= 1 && (paras(s)[0]?.length ?? 0) < 260) {
      last.steps.push(s);
      continue;
    }
    out.push({ head: s, cards: [], steps: [] });
  }
  return out.filter((g) => g.head.blocks.length || g.cards.length || g.steps.length);
}

export default function Sections({ sections }: { sections: Section[] }) {
  return (
    <>
      {group(sections).map((g, i) => {
        const ps = paras(g.head);
        const items = g.head.blocks.flatMap((b) => (b.type === "ul" ? b.items : []));
        return (
          <section key={g.head.heading + i} className={`py-16 sm:py-20 ${i % 2 === 0 ? "bg-white" : "bg-navy-50"}`}>
            <Container>
              <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
                <div data-reveal>
                  <Eyebrow>{String(i + 1).padStart(2, "0")}</Eyebrow>
                  <h2 className="mt-4 text-2xl font-extrabold leading-tight text-navy-900 sm:text-3xl">{g.head.heading}</h2>
                </div>
                <div data-reveal className="space-y-4">
                  {ps.map((p) => (
                    <p key={p} className="text-[16px] leading-relaxed text-slate-700">
                      {p}
                    </p>
                  ))}
                  {items.length > 0 && <Checklist items={items} two={items.length > 5} />}
                </div>
              </div>

              {g.cards.length > 0 && (
                <div className={`mt-10 grid gap-4 sm:grid-cols-2 ${g.cards.length % 3 === 0 || g.cards.length > 4 ? "lg:grid-cols-3" : ""}`}>
                  {g.cards.map((c, k) => {
                    const cp = paras(c);
                    const ci = c.blocks.flatMap((b) => (b.type === "ul" ? b.items : []));
                    return (
                      <div
                        key={c.heading}
                        data-reveal
                        style={{ "--reveal-delay": `${(k % 3) * 90}ms` } as CSSProperties}
                        className="rounded-2xl border border-navy-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-lg"
                      >
                        <span className="block h-1 w-10 rounded-full bg-linear-to-r from-brand to-turq" aria-hidden="true" />
                        <h3 className="mt-4 text-lg font-bold text-navy-900">{c.heading}</h3>
                        {cp.map((p) => (
                          <p key={p} className="mt-2 text-[15px] leading-relaxed text-slate-600">
                            {p}
                          </p>
                        ))}
                        {ci.length > 0 && (
                          <div className="mt-3">
                            <Checklist items={ci} />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {g.steps.length > 0 && (
                <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {g.steps.map((s, k) => (
                    <li key={s.heading} data-reveal style={{ "--reveal-delay": `${(k % 3) * 90}ms` } as CSSProperties} className="relative rounded-2xl bg-navy-900 p-6 text-white">
                      <span className="font-heading text-3xl font-extrabold text-turq">{String(k + 1).padStart(2, "0")}</span>
                      <h3 className="mt-3 text-lg font-bold">{s.heading}</h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-white/75">{paras(s)[0]}</p>
                    </li>
                  ))}
                </ol>
              )}
            </Container>
          </section>
        );
      })}
    </>
  );
}
