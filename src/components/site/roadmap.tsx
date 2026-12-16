"use client";

import { motion } from "motion/react";
import { Reveal } from "@/components/fx/reveal";
import { cn } from "@/lib/utils";

const PHASES = [
  {
    phase: "Phase 0",
    when: "2026",
    title: "Seed",
    body: "Forming the founding circle, writing the charter, open research on solar kits.",
    now: true,
  },
  {
    phase: "Phase 1",
    when: "2027",
    title: "Sprout",
    body: "Company registration, first open-hardware prototypes, community workshops.",
  },
  {
    phase: "Phase 2",
    when: "2028",
    title: "Canopy",
    body: "Pilot micro-grids and living walls with partner neighbourhoods.",
  },
  {
    phase: "Phase 3",
    when: "Beyond",
    title: "Forest",
    body: "A network of local Shiranui workshops, each owned by its community.",
  },
];

export function Roadmap() {
  return (
    <section id="roadmap" className="mx-auto max-w-6xl px-6 py-28 sm:py-36">
      <Reveal className="mb-16 max-w-2xl">
        <p className="mb-5 font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase">
          ( 04 ) Roadmap
        </p>
        <h2 className="font-serif text-[clamp(2.5rem,5vw,4rem)] leading-[1] tracking-tight">
          From seed <em className="text-moss">to forest.</em>
        </h2>
      </Reveal>

      <div className="relative">
        {/* the growing line */}
        <div className="absolute top-[7px] right-0 left-0 hidden h-px bg-border md:block" />
        <motion.div
          aria-hidden
          className="absolute top-[7px] left-0 hidden h-px w-full origin-left bg-moss md:block"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 0.25 }}
          viewport={{ once: true, margin: "-20% 0px" }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        />

        <ol className="grid gap-10 md:grid-cols-4 md:gap-6">
          {PHASES.map((p, i) => (
            <li key={p.title} className="relative">
              <Reveal delay={i * 0.1}>
                <span className="relative flex size-[15px] items-center justify-center">
                  {p.now && (
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-sun opacity-60" />
                  )}
                  <span
                    className={cn(
                      "relative size-[15px] rounded-full border-2",
                      p.now ? "border-sun bg-sun" : "border-border bg-paper",
                    )}
                  />
                </span>
                <div className="mt-6 flex items-center gap-3 font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
                  <span>{p.phase}</span>
                  <span className="h-px w-4 bg-border" />
                  <span>{p.when}</span>
                  {p.now && (
                    <span className="rounded-full bg-ink px-2 py-0.5 text-[10px] text-paper">Now</span>
                  )}
                </div>
                <h3 className="mt-3 font-serif text-3xl tracking-tight">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{p.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
