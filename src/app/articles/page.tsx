import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/site/page-header";
import { ArticleList } from "@/components/site/article-list";
import { Reveal } from "@/components/fx/reveal";
import { ARTICLES } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Articles — Shiranui Corp",
  description: "Essays, field notes and explainers from the Shiranui founding circle.",
};

export default function ArticlesPage() {
  const [featured, ...rest] = ARTICLES;

  return (
    <main className="flex-1">
      <PageHeader
        label="Articles"
        title={
          <>
            Notes from the <em className="text-moss">workbench.</em>
          </>
        }
      >
        Essays, field notes and plain-language explainers, written while we
        build.
      </PageHeader>

      <section className="mx-auto max-w-6xl px-6 pb-16">
        <Reveal>
          <Link
            href={`/articles/${featured.slug}`}
            className="group grid overflow-hidden rounded-[32px] border border-border bg-card md:grid-cols-[1.1fr_1fr]"
          >
            <div className="relative min-h-[260px] overflow-hidden bg-moss">
              <div className="absolute -bottom-24 left-1/2 size-80 -translate-x-1/2 rounded-full bg-sun transition-transform duration-700 group-hover:-translate-y-4" />
              <div className="absolute inset-x-8 bottom-[38%] h-px bg-paper/40" />
              <p className="absolute top-6 left-7 font-mono text-xs tracking-[0.2em] text-paper/70 uppercase">
                Latest · {featured.kind}
              </p>
            </div>
            <div className="flex flex-col p-8 sm:p-10">
              <time dateTime={featured.date} className="font-mono text-xs text-muted-foreground">
                {featured.dateLabel} · {featured.readTime}
              </time>
              <h2 className="mt-6 font-serif text-[clamp(2rem,3.5vw,3rem)] leading-[1.02] tracking-tight transition-colors group-hover:text-moss">
                {featured.title}
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">{featured.dek}</p>
              <span className="mt-auto inline-flex items-center gap-2 pt-8 text-[15px] font-medium">
                Read the essay
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </Link>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-28">
        <ArticleList articles={rest} />
      </section>
    </main>
  );
}
