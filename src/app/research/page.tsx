import type { Metadata } from "next";
import { PageHeader } from "@/components/site/page-header";
import { WorkGrid } from "@/components/site/work";
import { ArticleList } from "@/components/site/article-list";
import { Reveal } from "@/components/fx/reveal";
import { ARTICLES } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Research — Shiranui Corp",
  description: "Five open research tracks: solar micro-grids, living architecture, repairable objects, gentle software and the Dyson sphere.",
};

const METHOD = [
  { title: "Take it apart", body: "Every track starts by taking apart what exists today, to learn how it fails." },
  { title: "Sketch in the open", body: "Drawings, notes and dead ends are shared as we go, not after launch." },
  { title: "Prototype small", body: "One balcony, one wall, one lamp. Prove it works before we scale it." },
  { title: "Publish everything", body: "Designs, code and data go out under open licences, so anyone can build on them." },
];

export default function ResearchPage() {
  const notes = ARTICLES.filter((a) => a.research);

  return (
    <main className="flex-1">
      <PageHeader
        label="Research"
        title={
          <>
            Open folders, <em className="text-moss">open work.</em>
          </>
        }
      >
        Shiranui has five research tracks. Each one is a concept today: we
        share what we’re learning while we figure out what to build.
      </PageHeader>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <WorkGrid />
      </section>

      <section className="border-t border-border bg-paper-2/60">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <Reveal>
            <h2 className="mb-12 font-serif text-[clamp(2.25rem,4.5vw,3.5rem)] leading-none tracking-tight">
              How we <em className="text-moss">research.</em>
            </h2>
          </Reveal>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {METHOD.map((m, i) => (
              <li key={m.title}>
                <Reveal delay={i * 0.06} className="h-full rounded-3xl border border-border bg-card p-7">
                  <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                  <h3 className="mt-8 font-serif text-2xl tracking-tight">{m.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{m.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24">
        <Reveal>
          <p className="mb-8 font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">
            Research notes
          </p>
        </Reveal>
        <ArticleList articles={notes} />
      </section>
    </main>
  );
}
