"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Scroll-linked word reveal (a Codrops classic): each word brightens as the
 * paragraph passes through the viewport. Words wrapped in *asterisks* get the
 * serif-italic accent.
 */
export function ScrollText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.45"],
  });
  const words = text.split(" ");

  return (
    <p ref={ref} className={cn("flex flex-wrap", className)}>
      <span className="sr-only">{text.replaceAll("*", "")}</span>
      {words.map((word, i) => {
        const start = i / words.length;
        const end = start + 1 / words.length;
        return (
          <Word key={i} progress={scrollYProgress} range={[start, end]}>
            {word}
          </Word>
        );
      })}
    </p>
  );
}

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  // "*word*" or "*word.*" or "*word*." → accent word + plain punctuation
  const m = children.match(/^\*(.+?)([.,;:!?]?)\*([.,;:!?]?)$/);
  const word = m ? m[1] : children;
  const punct = m ? m[2] || m[3] : "";
  return (
    <span aria-hidden className="mr-[0.25em] mt-[0.1em]">
      <motion.span style={{ opacity }} className={cn(m && "font-serif italic text-sun")}>
        {word}
      </motion.span>
      {punct ? <motion.span style={{ opacity }}>{punct}</motion.span> : null}
    </span>
  );
}
