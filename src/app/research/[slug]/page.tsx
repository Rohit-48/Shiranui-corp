import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Reveal } from "@/components/fx/reveal";
import { OpenFolder } from "@/components/site/open-folder";
import { cn } from "@/lib/utils";
import { WORK, getWork } from "@/lib/work";

export function generateStaticParams() {
  return WORK.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: PageProps<"/research/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const item = getWork(slug);
  if (!item) return {};
  return {
    title: `${item.title} — Shiranui Corp`,
    description: `${item.tagline} ${item.body}`,
  };
}

function Label({ n, children }: { n: string; children: string }) {
  return (
    <p className="mb-6 font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">
      ( {n} ) {children}
    </p>
  );
}

export default async function WorkPage({ params }: PageProps<"/research/[slug]">) {
  const { slug } = await params;
  const item = getWork(slug);
  if (!item) notFound();

  const index = WORK.indexOf(item);
  const next = WORK[(index + 1) % WORK.length];
  const prev = WORK[(index - 1 + WORK.length) % WORK.length];

  return (
    <main className="flex-1">
      {/* header */}
      <section className="mx-auto max-w-6xl px-6 pt-32 pb-20 sm:pt-40">
        <nav aria-label="Breadcrumb" className="mb-12 font-mono text-xs text-muted-foreground">
          <Link href="/research" className="inline-flex items-center gap-1.5 hover:text-foreground">
            <ArrowLeft className="size-3.5" />
            Research
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground" aria-current="page">
            {item.title.toLowerCase()}
          </span>
        </nav>

        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.05fr]">
          <Reveal>
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 py-1 pr-3 pl-1.5 text-xs text-muted-foreground">
              <span className="rounded-full bg-moss px-2 py-0.5 font-mono text-[10px] tracking-wider text-paper uppercase">
                Folder {item.n}
              </span>
              Concept · open research · Phase 0
            </div>
            <h1 className="font-serif text-[clamp(3rem,7vw,5.75rem)] leading-[0.95] tracking-[-0.02em]">
              {item.title}
            </h1>
            <p className="mt-5 font-serif text-[clamp(1.5rem,2.6vw,2.1rem)] leading-tight text-moss italic">
              {item.tagline}
            </p>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">{item.body}</p>
            <div className="mt-8 flex flex-wrap gap-2">
              {item.tags.map((t) => (
                <Badge key={t} variant="outline" className="rounded-full px-3 font-normal">
                  {t}
                </Badge>
              ))}
              <Badge className="rounded-full bg-sun/30 px-3 font-normal text-ink">Concept</Badge>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <OpenFolder item={item} />
          </Reveal>
        </div>
      </section>

      {/* the idea */}
      <section className="border-t border-border">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-24 lg:grid-cols-[1fr_2fr]">
          <Reveal>
            <Label n="01">The idea</Label>
          </Reveal>
          <Reveal className="space-y-6 text-[clamp(1.25rem,2vw,1.6rem)] leading-snug tracking-tight">
            {item.idea.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
        </div>
      </section>

      {/* exploring */}
      <section className="border-t border-border bg-paper-2/60">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <Reveal>
            <Label n="02">What we’re exploring</Label>
          </Reveal>
          <div className="grid gap-4 md:grid-cols-3">
            {item.exploring.map((e, i) => (
              <Reveal key={e.title} delay={i * 0.08} className="h-full">
                <article className="flex h-full flex-col rounded-3xl border border-border bg-card p-7">
                  <span className="font-mono text-xs text-muted-foreground">
                    {item.n}.{i + 1}
                  </span>
                  <h2 className="mt-10 font-serif text-3xl tracking-tight">{e.title}</h2>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{e.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* bench notes + open questions */}
      <section className="border-t border-border bg-[#fbf8f0]">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-2">
          <Reveal>
            <Label n="03">From the bench</Label>
            <div
              className="relative -rotate-1 rounded-sm bg-[#fffdf7] px-6 pt-7 pb-8 shadow-[0_10px_30px_-14px_rgb(0_0_0/0.35)]"
            >
              <span className="tape -top-2.5 left-10 -rotate-6" />
              <p className="font-mono text-lg font-bold lowercase">notes:</p>
              {/* ruled lines live on the list so every line of text sits on one */}
              <ul
                className="mt-3 font-mono text-[15px] leading-[32px] text-ink/85"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(transparent 0 31px, oklch(0.82 0.04 230 / 0.55) 31px 32px)",
                }}
              >
                {item.bench.map((b) => (
                  <li key={b}>— {b}</li>
                ))}
              </ul>
              <p className="mt-6 text-right font-hand text-2xl text-moss">dec 2026 ☼</p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <Label n="04">Open questions</Label>
            <ul className="divide-y divide-border border-y border-border">
              {item.questions.map((q) => (
                <li key={q} className="flex gap-5 py-6">
                  <span className="font-serif text-4xl leading-none text-sun italic">?</span>
                  <p className="font-serif text-2xl leading-snug tracking-tight">{q}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-muted-foreground">
              Have an answer, or a better question? We’d love to hear it.
            </p>
            <Link
              href="/#join"
              className={cn(buttonVariants({ size: "lg" }), "group mt-6 h-12 rounded-full px-6 text-[15px]")}
            >
              Build this with us
              <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* prev / next */}
      <nav aria-label="Other folders" className="border-t border-border">
        <div className="mx-auto grid max-w-6xl gap-4 px-6 py-16 sm:grid-cols-2">
          {[
            { label: "Previous folder", w: prev, align: "" },
            { label: "Next folder", w: next, align: "sm:text-right" },
          ].map(({ label, w, align }) => (
            <Link
              key={label}
              href={`/research/${w.slug}`}
              className={cn(
                "group rounded-3xl border border-border bg-card/70 p-7 transition-colors hover:bg-paper-2",
                align,
              )}
            >
              <p className="font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">
                {label} · {w.n}
              </p>
              <p className="mt-4 font-serif text-3xl tracking-tight transition-transform duration-300 group-hover:translate-x-1">
                {w.title}
              </p>
              <p className="mt-2 text-muted-foreground">{w.tagline}</p>
            </Link>
          ))}
        </div>
      </nav>
    </main>
  );
}
