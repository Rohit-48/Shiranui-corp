"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";

const LINKS = [
  { href: "#manifesto", label: "Manifesto" },
  { href: "#work", label: "What we make" },
  { href: "#principles", label: "Principles" },
  { href: "#roadmap", label: "Roadmap" },
  { href: "#faq", label: "FAQ" },
];

export function Nav() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 24));

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "mx-auto mt-3 flex h-14 max-w-6xl items-center justify-between rounded-full px-4 transition-all duration-500 sm:px-5",
          "w-[calc(100%-1.5rem)]",
          scrolled || open
            ? "border border-border/70 bg-paper/75 shadow-[0_8px_30px_-12px_rgb(20_32_26/0.18)] backdrop-blur-xl"
            : "border border-transparent",
        )}
      >
        <a href="#top" aria-label="Shiranui Corp — home">
          <Logo />
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-ink/5 hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#join"
            className={cn(buttonVariants(), "hidden h-9 rounded-full px-4 sm:inline-flex")}
          >
            Join early
          </a>
          <button
            type="button"
            className="inline-flex size-9 items-center justify-center rounded-full hover:bg-ink/5 md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="mx-auto mt-2 w-[calc(100%-1.5rem)] rounded-3xl border border-border/70 bg-paper/90 p-3 backdrop-blur-xl md:hidden"
          >
            {[...LINKS, { href: "#join", label: "Join early" }].map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-2xl px-4 py-3 text-lg hover:bg-ink/5"
              >
                {l.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
