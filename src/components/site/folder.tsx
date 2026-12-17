"use client";

import { motion } from "motion/react";
import { Code2, Leaf, Orbit, SunMedium, Wrench } from "lucide-react";
import { cn } from "@/lib/utils";
import type { FolderTone, WorkIcon } from "@/lib/work";

const ICONS = { sun: SunMedium, leaf: Leaf, wrench: Wrench, code: Code2, orbit: Orbit } as const;

const TONES: Record<FolderTone, { back: string; front: string; glyph: string; chip: string }> = {
  sun: {
    back: "oklch(0.7 0.13 62)",
    front: "linear-gradient(180deg, oklch(0.9 0.11 85 / 0.92), oklch(0.79 0.15 68 / 0.95))",
    glyph: "oklch(0.97 0.05 90 / 0.75)",
    chip: "bg-white/45 text-ink",
  },
  moss: {
    back: "oklch(0.42 0.07 150)",
    front: "linear-gradient(180deg, oklch(0.74 0.09 145 / 0.9), oklch(0.55 0.09 148 / 0.95))",
    glyph: "oklch(0.93 0.05 140 / 0.6)",
    chip: "bg-white/35 text-ink",
  },
  sea: {
    back: "oklch(0.5 0.1 245)",
    front: "linear-gradient(180deg, oklch(0.8 0.08 230 / 0.9), oklch(0.62 0.11 245 / 0.95))",
    glyph: "oklch(0.95 0.04 230 / 0.65)",
    chip: "bg-white/40 text-ink",
  },
  ink: {
    back: "oklch(0.24 0.02 160)",
    front: "linear-gradient(180deg, oklch(0.5 0.02 160 / 0.72), oklch(0.3 0.02 160 / 0.9))",
    glyph: "oklch(0.95 0.01 95 / 0.5)",
    chip: "bg-white/20 text-paper",
  },
  dusk: {
    back: "oklch(0.36 0.09 290)",
    front: "linear-gradient(180deg, oklch(0.7 0.09 300 / 0.88), oklch(0.47 0.11 285 / 0.95))",
    glyph: "oklch(0.95 0.04 300 / 0.6)",
    chip: "bg-white/30 text-paper",
  },
};

/**
 * A glossy file folder with papers peeking out. On hover the papers rise
 * and the translucent front tips forward — like opening a drawer of ideas.
 */
export function Folder({
  tone,
  glyph,
  icon,
  chip,
  sheets,
  size = "md",
}: {
  tone: FolderTone;
  glyph: string;
  icon: WorkIcon;
  chip: string;
  sheets: string[];
  size?: "md" | "lg";
}) {
  const t = TONES[tone];
  const Icon = ICONS[icon];

  return (
    <div
      className={cn(
        "relative mx-auto aspect-[5/4] w-full [perspective:900px]",
        size === "lg" ? "max-w-[420px]" : "max-w-[260px]",
      )}
      aria-hidden
    >
      {/* back panel + tab */}
      <div className="absolute inset-x-0 bottom-0 h-[80%] rounded-[18px]" style={{ background: t.back }}>
        <div
          className="absolute -top-3 left-0 h-6 w-[42%] rounded-t-[14px]"
          style={{ background: t.back }}
        />
      </div>

      {/* papers */}
      {sheets.map((label, i) => (
        <motion.div
          key={label}
          variants={{
            rest: { y: 0, rotate: i === 0 ? -5 : 4 },
            hover: { y: i === 0 ? -26 : -18, rotate: i === 0 ? -8 : 7 },
          }}
          transition={{ type: "spring", stiffness: 260, damping: 18, delay: i * 0.03 }}
          className={cn(
            "absolute top-[8%] h-[62%] w-[56%] rounded-md bg-[#fffdf7] p-2.5 shadow-[0_4px_14px_-6px_rgb(0_0_0/0.35)]",
            i === 0 ? "left-[12%]" : "right-[12%]",
          )}
        >
          <p className="font-mono text-[8px] leading-none text-ink/60 uppercase">{label}</p>
          <div className="mt-2 space-y-1.5">
            {[90, 70, 82, 55].map((w, j) => (
              <div key={j} className="h-[3px] rounded-full bg-ink/12" style={{ width: `${w}%` }} />
            ))}
          </div>
        </motion.div>
      ))}

      {/* translucent front */}
      <motion.div
        variants={{ rest: { rotateX: 0 }, hover: { rotateX: -16 } }}
        transition={{ type: "spring", stiffness: 220, damping: 20 }}
        style={{ background: t.front, transformOrigin: "50% 100%" }}
        className="absolute inset-x-0 bottom-0 flex h-[62%] items-end justify-between overflow-hidden rounded-[18px] border border-white/40 p-3.5 shadow-[inset_0_1px_0_rgb(255_255_255/0.6),0_18px_30px_-18px_rgb(0_0_0/0.45)] backdrop-blur-md"
      >
        {/* big embossed glyph */}
        <span
          className={cn("pointer-events-none absolute inset-x-0 top-[44%] -translate-y-1/2 text-center font-serif leading-none italic", size === "lg" ? "text-[110px]" : "text-[64px]")}
          style={{ color: t.glyph }}
        >
          {glyph}
        </span>
        {/* gloss */}
        <span className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/30 to-transparent" />
        <span className={cn("relative rounded-full px-2 py-0.5 font-mono text-[10px] backdrop-blur", t.chip)}>
          {chip}
        </span>
      </motion.div>

      {/* sticker badge, like an app icon slapped on the folder */}
      <motion.span
        variants={{ rest: { rotate: 8, y: 0 }, hover: { rotate: -4, y: -6 } }}
        transition={{ type: "spring", stiffness: 300, damping: 16 }}
        className="absolute top-[24%] -right-1 flex size-10 items-center justify-center rounded-xl border border-white/70 bg-[#fffdf7] text-ink shadow-[0_6px_16px_-6px_rgb(0_0_0/0.4)]"
      >
        <Icon className="size-[18px]" strokeWidth={1.7} />
      </motion.span>
    </div>
  );
}
