"use client";

import { motion } from "motion/react";
import { useRef } from "react";
import type { WorkItem } from "@/lib/work";
import { Star, Sticker } from "@/components/zine/sticker";
import { Folder } from "./folder";

/** The item's folder, opened up, with a couple of stickers to play with. */
export function OpenFolder({ item }: { item: WorkItem }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <motion.div
      ref={ref}
      initial="rest"
      animate="hover"
      transition={{ delay: 0.4 }}
      className="relative rounded-[32px] bg-paper-2/80 px-8 pt-16 pb-10 sm:px-14"
    >
      <Folder
        size="lg"
        tone={item.tone}
        glyph={item.glyph}
        icon={item.icon}
        chip={`concept · ${item.n}`}
        sheets={item.sheets}
      />
      <Sticker bounds={ref} rotate={12} className="top-6 right-8">
        <Star className="size-7" color="var(--blossom)" />
      </Sticker>
      <Sticker bounds={ref} rotate={-10} className="top-12 right-3">
        <Star className="size-4" color="oklch(0.85 0.01 250)" />
      </Sticker>
      <Sticker bounds={ref} rotate={-6} label="Note" className="bottom-5 left-5">
        <p className="rounded-sm bg-[#fffdf7] px-3 py-1.5 font-hand text-[20px] leading-none text-ink shadow-[0_6px_16px_-8px_rgb(0_0_0/0.35)]">
          work in progress <Star className="inline size-3.5 align-[-2px]" color="var(--sun)" />
        </p>
      </Sticker>
    </motion.div>
  );
}
