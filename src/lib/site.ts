import { ARTICLES } from "./articles";
import { WORK } from "./work";

export type SearchEntry = {
  href: string;
  title: string;
  group: "Research" | "Articles" | "Company";
  description: string;
};

/** Home-page sections that also live in the "Company" menu. */
export const COMPANY_LINKS = [
  { href: "/#manifesto", title: "Manifesto", description: "Why Shiranui exists." },
  { href: "/#principles", title: "Principles", description: "Five rules we hold ourselves to." },
  { href: "/#roadmap", title: "Roadmap", description: "From seed to forest." },
  { href: "/#faq", title: "FAQ", description: "Honest answers, including our status." },
] as const;

/** Everything the search box can find. */
export const SEARCH_INDEX: SearchEntry[] = [
  { href: "/research", title: "All research", group: "Research", description: "Four open research tracks." },
  ...WORK.map((w) => ({
    href: `/research/${w.slug}`,
    title: w.title,
    group: "Research" as const,
    description: `${w.tagline} ${w.body} ${w.tags.join(" ")}`,
  })),
  { href: "/articles", title: "All articles", group: "Articles", description: "Essays, field notes and explainers." },
  ...ARTICLES.map((a) => ({
    href: `/articles/${a.slug}`,
    title: a.title,
    group: "Articles" as const,
    description: `${a.kind}. ${a.dek}`,
  })),
  ...COMPANY_LINKS.map((c) => ({ ...c, group: "Company" as const })),
  { href: "/#join", title: "Join the first circle", group: "Company", description: "Get letters and early prototypes." },
];

export function searchSite(query: string) {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) {
    // Suggestions: the four research tracks and the two newest articles.
    const research = SEARCH_INDEX.filter((e) => e.group === "Research").slice(1);
    const articles = SEARCH_INDEX.filter((e) => e.group === "Articles").slice(1, 3);
    return [...research, ...articles];
  }
  return SEARCH_INDEX.map((e) => {
    const title = e.title.toLowerCase();
    const text = `${title} ${e.description.toLowerCase()}`;
    if (!terms.every((t) => text.includes(t))) return null;
    const score = terms.reduce((s, t) => s + (title.includes(t) ? 2 : 1), 0);
    return { e, score };
  })
    .filter((x): x is { e: SearchEntry; score: number } => x !== null)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.e);
}
