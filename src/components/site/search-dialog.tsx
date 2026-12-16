"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { searchSite } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Site search across research, articles and home sections. */
export function SearchDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const results = useMemo(() => searchSite(query), [query]);

  function go(href: string) {
    onOpenChange(false);
    router.push(href);
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        onOpenChange(o);
        if (!o) {
          setQuery("");
          setActive(0);
        }
      }}
    >
      <DialogContent
        showCloseButton={false}
        className="top-[12vh] translate-y-0 gap-0 overflow-hidden rounded-3xl border border-border bg-paper p-0 shadow-[0_30px_80px_-30px_rgb(20_32_26/0.45)] sm:max-w-xl"
      >
        <DialogTitle className="sr-only">Search Shiranui</DialogTitle>
        <div className="flex items-center gap-3 border-b border-border px-5">
          <Search className="size-5 text-muted-foreground" aria-hidden />
          <input
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setActive((i) => Math.min(i + 1, results.length - 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setActive((i) => Math.max(i - 1, 0));
              } else if (e.key === "Enter" && results[active]) {
                e.preventDefault();
                go(results[active].href);
              }
            }}
            placeholder="Search research, articles…"
            aria-label="Search the site"
            aria-controls="search-results"
            aria-activedescendant={results[active] ? `search-result-${active}` : undefined}
            role="combobox"
            aria-expanded
            className="h-16 flex-1 bg-transparent text-lg outline-none placeholder:text-muted-foreground"
          />
          <kbd className="hidden rounded-md border border-border px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground sm:block">
            esc
          </kbd>
        </div>

        <ul id="search-results" role="listbox" className="max-h-[55vh] overflow-y-auto p-2">
          {!query && (
            <li className="px-3 pt-2 pb-1 font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase">
              Suggested
            </li>
          )}
          {results.map((r, i) => (
            <li key={r.href} id={`search-result-${i}`} role="option" aria-selected={i === active}>
              <Link
                href={r.href}
                onClick={() => onOpenChange(false)}
                onMouseEnter={() => setActive(i)}
                className={cn(
                  "flex items-center gap-4 rounded-2xl px-3 py-3 transition-colors",
                  i === active && "bg-paper-2",
                )}
              >
                <span className="w-20 shrink-0 font-mono text-[11px] tracking-wider text-moss uppercase">
                  {r.group}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium">{r.title}</span>
                  <span className="block truncate text-sm text-muted-foreground">{r.description}</span>
                </span>
                <ArrowRight className={cn("size-4 shrink-0 text-muted-foreground", i !== active && "opacity-0")} />
              </Link>
            </li>
          ))}
          {query && results.length === 0 && (
            <li className="px-3 py-10 text-center text-muted-foreground">
              Nothing found for “{query}”. Try “solar” or “repair”.
            </li>
          )}
        </ul>
      </DialogContent>
    </Dialog>
  );
}
