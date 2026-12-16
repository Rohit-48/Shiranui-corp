"use client";

import { motion } from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { TextRotate } from "@/components/fx/text-rotate";
import { Magnetic } from "@/components/fx/magnetic";
import Image from "next/image";
import { Star, Sticker } from "@/components/zine/sticker";
import { useRef } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

/** How strongly the background landscape shows through (0 = hidden, 1 = full). */
const BG_OPACITY = 0.85;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  return (
    <section ref={ref} id="top" className="relative isolate overflow-hidden pt-28 pb-16 sm:pt-36 lg:pb-24">
      {/* background landscape */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0, scale: 1.06 }}
        animate={{ opacity: BG_OPACITY, scale: 1 }}
        transition={{ duration: 2, ease }}
        className="absolute inset-0 -z-10"
      >
        <Image
          src="/images/hero-solarpunk.webp"
          alt=""
          fill
          preload
          sizes="100vw"
          className="object-cover object-[62%_center]"
        />
      </motion.div>
      {/* paper wash: keeps the text side readable and fades into the page */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,color-mix(in_oklab,var(--paper)_88%,transparent)_0%,color-mix(in_oklab,var(--paper)_60%,transparent)_38%,transparent_62%)] max-lg:bg-[linear-gradient(180deg,color-mix(in_oklab,var(--paper)_55%,transparent)_0%,color-mix(in_oklab,var(--paper)_72%,transparent)_60%)]"
      />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-56 bg-gradient-to-b from-transparent via-paper/80 via-60% to-paper" />
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-32 bg-gradient-to-b from-paper to-transparent" />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:min-h-[600px] lg:grid-cols-[1.15fr_1fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 py-1 pr-3 pl-1.5 text-xs text-muted-foreground"
          >
            <span className="rounded-full bg-moss px-2 py-0.5 font-mono text-[10px] tracking-wider text-paper uppercase">
              In formation
            </span>
            A solarpunk company, founding 2026
          </motion.div>

          <h1 className="font-serif text-[clamp(3rem,7.5vw,6.25rem)] leading-[0.95] tracking-[-0.02em]">
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease, delay: 0.1 }}
            >
              Technology that
            </motion.span>
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease, delay: 0.2 }}
            >
              <TextRotate
                words={["grows", "breathes", "heals", "lasts"]}
                className="italic text-moss"
              />
            </motion.span>
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease, delay: 0.3 }}
            >
              like a garden.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 0.45 }}
            className="mt-8 max-w-md text-lg leading-relaxed text-muted-foreground"
          >
            Shiranui designs solar-powered, repairable, open technology for
            communities that want to live well — with each other and with the
            planet.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 0.55 }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <Magnetic>
              <a
                href="#join"
                className={cn(buttonVariants({ size: "lg" }), "group h-12 rounded-full px-6 text-[15px]")}
              >
                Join the first circle
                <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
              </a>
            </Magnetic>
            <a
              href="#manifesto"
              className={cn(
                buttonVariants({ variant: "ghost", size: "lg" }),
                "h-12 rounded-full px-5 text-[15px] text-muted-foreground",
              )}
            >
              Read the manifesto
              <ArrowDown />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, delay: 0.6 }}
          className="relative hidden h-[520px] lg:block"
        >
          <Sticker bounds={ref} rotate={-8} label="Note" className="right-[2%] bottom-[8%]">
            <p className="rounded-sm bg-[#fffdf7] px-3 py-1.5 font-hand text-[22px] leading-none text-ink shadow-[0_6px_16px_-8px_rgb(0_0_0/0.35)]">
              made with sunlight <Star className="inline size-4 align-[-2px]" color="var(--blossom)" />
            </p>
          </Sticker>
          <Sticker bounds={ref} rotate={14} className="top-[6%] right-[10%]">
            <Star className="size-7" color="var(--blossom)" />
          </Sticker>
          <Sticker bounds={ref} rotate={-6} className="top-[14%] right-[4%]">
            <Star className="size-4" color="oklch(0.85 0.01 250)" />
          </Sticker>
        </motion.div>
      </div>

      <div className="mx-auto mt-16 flex max-w-6xl flex-wrap justify-between gap-6 border-t border-border px-6 pt-6 font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
        <span>不知火 — “unknown fire”</span>
        <span>Solar · Repairable · Open</span>
        <span>Est. 2026 · Pre-incorporation</span>
      </div>
    </section>
  );
}
