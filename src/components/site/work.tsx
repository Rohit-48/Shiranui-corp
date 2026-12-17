"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/fx/reveal";
import { WORK, type WorkItem } from "@/lib/work";
import { cn } from "@/lib/utils";
import { Folder } from "./folder";

export function Work() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-6 py-28 sm:py-36">
      <div className="mb-16 grid gap-6 md:grid-cols-2 md:items-end">
        <Reveal>
          <p className="mb-5 font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">
            ( 02 ) What we make
          </p>
          <h2 className="font-serif text-[clamp(2.5rem,5vw,4rem)] leading-[1] tracking-tight">
            Five folders of <em className="text-moss">ideas.</em>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="max-w-md text-muted-foreground md:ml-auto">
            We are starting small and practical. Each folder is an open research
            track today — open one to see what’s inside.
          </p>
        </Reveal>
      </div>

      <WorkGrid />
    </section>
  );
}

/** The research folders, each linking to its own page (3 + 2 on wide screens). */
export function WorkGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
      {WORK.map((item, i) => (
        <Reveal
          key={item.slug}
          delay={i * 0.08}
          className={cn(
            "h-full lg:col-span-2",
            i >= 3 && "lg:col-span-3",
            i === WORK.length - 1 && WORK.length % 2 === 1 && "sm:col-span-2 lg:col-span-3",
          )}
        >
          <Card item={item} />
        </Reveal>
      ))}
    </div>
  );
}

const MotionLink = motion.create(Link);

function Card({ item }: { item: WorkItem }) {
  return (
    <MotionLink
      href={`/research/${item.slug}`}
      initial="rest"
      animate="rest"
      whileHover="hover"
      whileFocus="hover"
      className="group flex h-full flex-col rounded-[28px] border border-border bg-card/70 p-5 outline-none transition-colors duration-500 hover:bg-paper-2 focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <div className="rounded-[22px] bg-paper-2/70 px-4 pt-9 pb-5 transition-colors duration-500 group-hover:bg-paper">
        <Folder
          tone={item.tone}
          glyph={item.glyph}
          icon={item.icon}
          chip={`concept · ${item.n}`}
          sheets={item.sheets}
        />
      </div>

      <div className="mt-5 flex flex-1 flex-col px-1">
        <h3 className="flex items-start justify-between gap-2 font-serif text-[1.7rem] leading-tight tracking-tight">
          {item.title}
          <ArrowUpRight className="mt-1.5 size-5 shrink-0 text-muted-foreground transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
        </h3>
        <p className="mt-1 font-mono text-[11px] text-muted-foreground">{item.meta}</p>
        <p className="mt-3 text-[14.5px] leading-relaxed text-muted-foreground">{item.body}</p>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
          {item.tags.map((t) => (
            <Badge key={t} variant="outline" className="rounded-full font-normal">
              {t}
            </Badge>
          ))}
        </div>
      </div>
    </MotionLink>
  );
}
