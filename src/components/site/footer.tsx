import Link from "next/link";
import { LogoMark, Wordmark } from "./logo";

const COLS = [
  {
    title: "Explore",
    links: [
      { label: "Research", href: "/research" },
      { label: "Articles", href: "/articles" },
      { label: "Manifesto", href: "/#manifesto" },
      { label: "Principles", href: "/#principles" },
      { label: "Roadmap", href: "/#roadmap" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Join early", href: "/#join" },
      { label: "FAQ", href: "/#faq" },
      { label: "hello@shiranui.corp", href: "mailto:hello@shiranui.corp" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="px-6 pt-24 pb-10">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <LogoMark className="size-10" />
            <p className="mt-6 max-w-xs text-muted-foreground">
              Solar-powered, repairable, open technology for communities that
              want to live well.
            </p>
          </div>
          {COLS.map((c) => (
            <div key={c.title}>
              <p className="mb-4 font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">
                {c.title}
              </p>
              <ul className="space-y-2.5">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="transition-colors hover:text-moss">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div aria-hidden className="mt-24 select-none">
          <Wordmark className="block text-[clamp(4.5rem,21vw,17.5rem)] leading-[0.85] tracking-[-0.04em]" />
        </div>

        <div className="mt-10 flex flex-wrap justify-between gap-4 border-t border-border pt-6 font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
          <span>© 2026 Shiranui Corp — in formation, not yet registered</span>
          <span>Made with sunlight 不知火</span>
        </div>
      </div>
    </footer>
  );
}
