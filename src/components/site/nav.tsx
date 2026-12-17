"use client";

import Link from "next/link";
import { useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import { ArrowRight, Menu, Search, X } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Dialog, DialogClose, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { ARTICLES } from "@/lib/articles";
import { COMPANY_LINKS } from "@/lib/site";
import { WORK } from "@/lib/work";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";
import { SearchDialog } from "./search-dialog";

/** Soft rounded pill — the shared look for every top-level nav control. */
const pill =
  "inline-flex h-10 items-center gap-1.5 rounded-full border border-border/80 bg-paper-2/70 px-4 text-[15px] font-normal text-ink/85 transition-colors hover:bg-paper-2 hover:text-ink focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none";
const iconPill =
  "inline-flex size-10 items-center justify-center rounded-xl border border-border/80 bg-paper-2/70 text-ink/80 transition-colors hover:bg-paper-2 hover:text-ink focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none";

const TONE_DOT = { sun: "bg-sun", moss: "bg-moss", sea: "bg-sea", ink: "bg-ink", dusk: "bg-[oklch(0.47_0.11_285)]" } as const;

export function Nav() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 12));

  // ⌘K / Ctrl+K or "/" opens search
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const typing = e.target instanceof HTMLElement && e.target.closest("input, textarea, [contenteditable]");
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        setSearchOpen(true);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-500",
        scrolled
          ? "border-b border-border/70 bg-paper/80 backdrop-blur-xl"
          : "border-b border-transparent",
      )}
    >
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-4 px-6">
        <Link href="/" aria-label="Shiranui Corp — home" className="shrink-0">
          <Logo />
        </Link>

        <div className="flex items-center gap-2">
          <NavigationMenu align="center" className="hidden lg:flex">
            <NavigationMenuList className="gap-2">
              <NavigationMenuItem>
                <NavigationMenuTrigger className={cn(pill, "data-popup-open:bg-paper-2")}>
                  Research
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <Panel
                    title="Research"
                    blurb="Five open research tracks, from balconies to the scale of a star."
                    all={{ href: "/research", label: "All research" }}
                  >
                    {WORK.map((w) => (
                      <MenuLink key={w.slug} href={`/research/${w.slug}`}>
                        <span className={cn("mt-1.5 size-2 shrink-0 rounded-full", TONE_DOT[w.tone])} />
                        <span>
                          <span className="block font-medium text-ink">{w.title}</span>
                          <span className="block text-sm text-muted-foreground">{w.tagline}</span>
                        </span>
                      </MenuLink>
                    ))}
                  </Panel>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger className={cn(pill, "data-popup-open:bg-paper-2")}>
                  Articles
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <Panel
                    title="Articles"
                    blurb="Essays, field notes and explainers from the workbench."
                    all={{ href: "/articles", label: "All articles" }}
                  >
                    {ARTICLES.slice(0, 3).map((a) => (
                      <MenuLink key={a.slug} href={`/articles/${a.slug}`}>
                        <span>
                          <span className="block font-mono text-[11px] tracking-wider text-moss uppercase">
                            {a.kind} · {a.dateLabel}
                          </span>
                          <span className="mt-0.5 block font-medium text-ink">{a.title}</span>
                        </span>
                      </MenuLink>
                    ))}
                  </Panel>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger className={cn(pill, "data-popup-open:bg-paper-2")}>
                  Company
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <Panel title="Company" blurb="Shiranui is in formation, founding in 2026.">
                    {COMPANY_LINKS.map((c) => (
                      <MenuLink key={c.href} href={c.href}>
                        <span>
                          <span className="block font-medium text-ink">{c.title}</span>
                          <span className="block text-sm text-muted-foreground">{c.description}</span>
                        </span>
                      </MenuLink>
                    ))}
                  </Panel>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          <Link
            href="/#join"
            className={cn(
              pill,
              "hidden border-ink bg-ink text-paper hover:bg-ink/90 hover:text-paper sm:inline-flex",
            )}
          >
            Join early
          </Link>

          <button type="button" className={iconPill} aria-label="Search (⌘K)" onClick={() => setSearchOpen(true)}>
            <Search className="size-[18px]" />
          </button>
          <button
            type="button"
            className={iconPill}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <Menu className="size-[18px]" />
          </button>
        </div>
      </div>

      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
      <MenuSheet open={menuOpen} onOpenChange={setMenuOpen} />
    </header>
  );
}

function Panel({
  title,
  blurb,
  all,
  children,
}: {
  title: string;
  blurb: string;
  all?: { href: string; label: string };
  children: ReactNode;
}) {
  return (
    <div className="grid w-[min(640px,92vw)] grid-cols-[180px_1fr] gap-2 rounded-2xl bg-paper p-2">
      <div className="flex flex-col rounded-xl bg-paper-2/80 p-4">
        <p className="font-serif text-2xl tracking-tight">{title}</p>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{blurb}</p>
        {all ? (
          <NavigationMenuLink
            render={<Link href={all.href} />}
            className="mt-auto inline-flex items-center gap-1.5 px-0 pt-6 text-sm font-medium text-ink hover:bg-transparent hover:text-moss"
          >
            {all.label} <ArrowRight className="size-3.5" />
          </NavigationMenuLink>
        ) : null}
      </div>
      <div className="flex flex-col">{children}</div>
    </div>
  );
}

function MenuLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <NavigationMenuLink
      render={<Link href={href} />}
      className="flex items-start gap-3 rounded-xl px-3 py-2.5 hover:bg-paper-2 focus:bg-paper-2"
    >
      {children}
    </NavigationMenuLink>
  );
}

/** Full menu — the only navigation on small screens, an index on large ones. */
function MenuSheet({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const groups = [
    {
      title: "Research",
      links: [{ href: "/research", title: "All research" }, ...WORK.map((w) => ({ href: `/research/${w.slug}`, title: w.title }))],
    },
    {
      title: "Articles",
      links: [{ href: "/articles", title: "All articles" }, ...ARTICLES.slice(0, 3).map((a) => ({ href: `/articles/${a.slug}`, title: a.title }))],
    },
    { title: "Company", links: COMPANY_LINKS.map((c) => ({ href: c.href, title: c.title })) },
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="top-3 max-h-[calc(100dvh-1.5rem)] translate-y-0 overflow-y-auto rounded-3xl border border-border bg-paper p-6 shadow-[0_30px_80px_-30px_rgb(20_32_26/0.45)] sm:max-w-4xl sm:p-8"
      >
        <div className="flex items-center justify-between">
          <DialogTitle className="font-mono text-xs font-normal tracking-[0.2em] text-muted-foreground uppercase">
            Menu
          </DialogTitle>
          <DialogClose className={iconPill} aria-label="Close menu">
            <X className="size-[18px]" />
          </DialogClose>
        </div>
        <nav aria-label="Site" className="mt-6 grid gap-8 sm:grid-cols-3">
          {groups.map((g) => (
            <div key={g.title}>
              <p className="mb-3 font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">{g.title}</p>
              <ul className="space-y-1">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      onClick={() => onOpenChange(false)}
                      className="block rounded-xl py-1.5 font-serif text-[1.45rem] leading-tight tracking-tight transition-colors hover:text-moss"
                    >
                      {l.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <Link
          href="/#join"
          onClick={() => onOpenChange(false)}
          className={cn(pill, "mt-8 w-fit justify-self-start border-ink bg-ink text-paper hover:bg-ink/90 hover:text-paper")}
        >
          Join the first circle <ArrowRight className="size-4" />
        </Link>
      </DialogContent>
    </Dialog>
  );
}
