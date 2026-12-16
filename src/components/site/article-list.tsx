import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Article } from "@/lib/articles";
import { Reveal } from "@/components/fx/reveal";

/** Plain, scannable article rows: date · kind · title. */
export function ArticleList({ articles }: { articles: Article[] }) {
  return (
    <ul className="border-t border-border">
      {articles.map((a, i) => (
        <li key={a.slug} className="border-b border-border">
          <Reveal delay={i * 0.05}>
            <Link
              href={`/articles/${a.slug}`}
              className="group grid gap-2 py-7 sm:grid-cols-[9rem_7rem_1fr_auto] sm:items-baseline sm:gap-6"
            >
              <time dateTime={a.date} className="font-mono text-xs text-muted-foreground">
                {a.dateLabel}
              </time>
              <span className="font-mono text-xs tracking-wider text-moss uppercase">{a.kind}</span>
              <span>
                <span className="font-serif text-2xl leading-snug tracking-tight transition-colors group-hover:text-moss sm:text-[1.75rem]">
                  {a.title}
                </span>
                <span className="mt-1 block text-[15px] text-muted-foreground">{a.dek}</span>
              </span>
              <ArrowUpRight className="hidden size-5 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground sm:block" />
            </Link>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
