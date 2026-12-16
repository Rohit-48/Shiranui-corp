"use client";

import { motion } from "motion/react";
import { ArrowUpRight, Code2, Leaf, SunMedium, Wrench, type LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/fx/reveal";

type Item = {
  n: string;
  title: string;
  body: string;
  tags: string[];
  icon: LucideIcon;
};

const ITEMS: Item[] = [
  {
    n: "01",
    title: "Solar micro-grids",
    body: "Modular, plug-together solar kits sized for a balcony, a rooftop, or a whole street — shared and metered by the community.",
    tags: ["Energy", "Hardware"],
    icon: SunMedium,
  },
  {
    n: "02",
    title: "Living architecture",
    body: "Green walls, shade canopies and growing systems that cool buildings, feed people and give the city back to birds and bees.",
    tags: ["Spaces", "Biophilia"],
    icon: Leaf,
  },
  {
    n: "03",
    title: "Repairable objects",
    body: "Everyday devices with standard screws, open schematics and parts you can print. If it breaks, it gets fixed — not thrown away.",
    tags: ["Products", "Right to repair"],
    icon: Wrench,
  },
  {
    n: "04",
    title: "Gentle software",
    body: "Low-energy, offline-first tools to monitor sun, soil and water — designed to run on old hardware and respect your attention.",
    tags: ["Software", "Open source"],
    icon: Code2,
  },
];

export function Work() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-6 py-28 sm:py-36">
      <div className="mb-16 grid gap-6 md:grid-cols-2 md:items-end">
        <Reveal>
          <p className="mb-5 font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase">
            ( 02 ) What we make
          </p>
          <h2 className="font-serif text-[clamp(2.5rem,5vw,4rem)] leading-[1] tracking-tight">
            Four places to <em className="text-moss">begin.</em>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="max-w-md text-muted-foreground md:ml-auto">
            We are starting small and practical. Each of these is an open
            research track today — and a product line tomorrow.
          </p>
        </Reveal>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {ITEMS.map((item, i) => (
          <Reveal key={item.n} delay={i * 0.08}>
            <Card item={item} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Card({ item }: { item: Item }) {
  const Icon = item.icon;
  return (
    <motion.article
      initial="rest"
      whileHover="hover"
      animate="rest"
      className="group relative flex h-full min-h-[300px] flex-col overflow-hidden rounded-3xl border border-border bg-card p-7 sm:p-8"
    >
      {/* sunrise fill on hover */}
      <motion.div
        aria-hidden
        variants={{ rest: { y: "101%" }, hover: { y: "0%" } }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 bg-moss"
      />
      <div className="relative z-10 flex items-start justify-between">
        <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-moss-soft text-ink transition-colors duration-500 group-hover:bg-paper/15 group-hover:text-sun">
          <Icon className="size-5" strokeWidth={1.6} />
        </span>
        <span className="font-mono text-xs text-muted-foreground transition-colors duration-500 group-hover:text-paper/60">
          {item.n}
        </span>
      </div>

      <div className="relative z-10 mt-auto pt-16">
        <h3 className="flex items-center gap-2 font-serif text-3xl tracking-tight transition-colors duration-500 group-hover:text-paper">
          {item.title}
          <ArrowUpRight className="size-5 -translate-x-1 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100" />
        </h3>
        <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-muted-foreground transition-colors duration-500 group-hover:text-paper/75">
          {item.body}
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {item.tags.map((t) => (
            <Badge
              key={t}
              variant="outline"
              className="rounded-full font-normal transition-colors duration-500 group-hover:border-paper/25 group-hover:text-paper/80"
            >
              {t}
            </Badge>
          ))}
          <Badge className="rounded-full bg-sun/25 font-normal text-ink transition-colors duration-500 group-hover:bg-sun group-hover:text-ink">
            Concept
          </Badge>
        </div>
      </div>
    </motion.article>
  );
}
