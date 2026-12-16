import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/fx/reveal";
import { ArticleList } from "@/components/site/article-list";
import { ARTICLES, getArticle } from "@/lib/articles";
import { getWork } from "@/lib/work";

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/articles/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  return { title: `${a.title} — Shiranui Corp`, description: a.dek };
}

export default async function ArticlePage({ params }: PageProps<"/articles/[slug]">) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();

  const research = a.research ? getWork(a.research) : undefined;
  const more = ARTICLES.filter((x) => x.slug !== a.slug).slice(0, 2);

  return (
    <main className="flex-1">
      <article className="mx-auto max-w-3xl px-6 pt-36 pb-20 sm:pt-44">
        <Reveal>
          <Link
            href="/articles"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" />
            Articles
          </Link>
          <p className="mt-10 font-mono text-xs tracking-wider text-moss uppercase">{a.kind}</p>
          <h1 className="mt-4 font-serif text-[clamp(2.6rem,6vw,4.5rem)] leading-[0.98] tracking-[-0.02em]">
            {a.title}
          </h1>
          <p className="mt-6 text-xl leading-relaxed text-muted-foreground">{a.dek}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-1 border-y border-border py-4 font-mono text-xs text-muted-foreground">
            <span>The founding circle</span>
            <span aria-hidden>·</span>
            <time dateTime={a.date}>{a.dateLabel}</time>
            <span aria-hidden>·</span>
            <span>{a.readTime}</span>
          </div>
        </Reveal>

        <Reveal className="mt-12 space-y-6 text-[1.15rem] leading-[1.75] text-ink/90">
          {a.body.map((b, i) => {
            if (b.type === "h2")
              return (
                <h2 key={i} className="pt-6 font-serif text-3xl leading-tight tracking-tight text-ink">
                  {b.text}
                </h2>
              );
            if (b.type === "quote")
              return (
                <blockquote
                  key={i}
                  className="my-10 border-l-2 border-sun pl-6 font-serif text-[clamp(1.6rem,3vw,2.1rem)] leading-snug text-moss italic"
                >
                  {b.text}
                </blockquote>
              );
            return <p key={i}>{b.text}</p>;
          })}
        </Reveal>

        {research ? (
          <Reveal className="mt-14">
            <Link
              href={`/research/${research.slug}`}
              className="group flex items-center justify-between gap-6 rounded-3xl border border-border bg-card p-7 transition-colors hover:bg-paper-2"
            >
              <span>
                <span className="font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">
                  Related research · {research.n}
                </span>
                <span className="mt-2 block font-serif text-3xl tracking-tight">{research.title}</span>
                <span className="mt-1 block text-muted-foreground">{research.tagline}</span>
              </span>
              <ArrowRight className="size-5 shrink-0 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        ) : null}
      </article>

      <section className="border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="mb-8 font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">Keep reading</p>
          <ArticleList articles={more} />
        </div>
      </section>
    </main>
  );
}
