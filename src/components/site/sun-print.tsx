"use client";

import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect } from "react";
import { LogoMark } from "./logo";

/*
 * Hero artwork: a solarpunk seaside village, drawn as a flat vector
 * illustration (public/illustrations/solarpunk-village.svg, made in Figma).
 * On top of it: drifting "shiranui" lights over the sea, a slow pointer
 * parallax, and a rotating seal.
 */

const LIGHTS = [
  { x: "12%", y: "60%", d: "0s", t: "8s", s: 14 },
  { x: "24%", y: "72%", d: "2.2s", t: "9s", s: 10 },
  { x: "33%", y: "55%", d: "1.1s", t: "7.5s", s: 12 },
  { x: "8%", y: "82%", d: "3.6s", t: "10s", s: 9 },
  { x: "42%", y: "66%", d: "5s", t: "8.5s", s: 8 },
];

export function SunPrint() {
  const reduce = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 50, damping: 18 });
  const my = useSpring(rawY, { stiffness: 50, damping: 18 });
  const x = useTransform(mx, (v) => v * -10);
  const y = useTransform(my, (v) => v * -8);

  useEffect(() => {
    if (reduce) return;
    function onMove(e: PointerEvent) {
      if (e.pointerType !== "mouse") return;
      rawX.set((e.clientX / window.innerWidth) * 2 - 1);
      rawY.set((e.clientY / window.innerHeight) * 2 - 1);
    }
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, rawX, rawY]);

  return (
    <div className="relative mx-auto w-full max-w-[460px]">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="relative aspect-[880/1120] overflow-hidden rounded-[36px] shadow-[0_40px_80px_-40px_rgb(20_32_26/0.55)] ring-1 ring-ink/10"
      >
        {/* slightly oversized so the parallax never shows an edge */}
        <motion.div style={{ x, y }} className="absolute -inset-4">
          <Image
            src="/illustrations/solarpunk-village.svg"
            alt="A solarpunk seaside village at sunset: white houses with solar roofs and rooftop gardens on a green hillside, a glass greenhouse, wind turbines on the ridge, and lanterns floating on a calm teal sea."
            fill
            preload
            sizes="(min-width: 1024px) 460px, 90vw"
            className="object-cover"
          />
        </motion.div>

        {/* drifting lights over the sea */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          {LIGHTS.map((l, i) => (
            <span
              key={i}
              className="svg-drift absolute rounded-full bg-[radial-gradient(circle,oklch(0.97_0.08_95)_0%,var(--sun)_35%,transparent_70%)]"
              style={{
                left: l.x,
                top: l.y,
                width: l.s * 2,
                height: l.s * 2,
                ["--drift" as string]: l.t,
                animationDelay: l.d,
              }}
            />
          ))}
        </div>

        <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[36px] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.25)]" />
      </motion.div>

      {/* rotating seal */}
      <div className="absolute -bottom-8 -left-2 size-24 sm:-left-10 sm:size-32">
        <svg viewBox="0 0 120 120" className="svg-spin absolute inset-0 h-full w-full" style={{ ["--spin" as string]: "26s" }} aria-hidden>
          <defs>
            <path id="seal-ring" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
          </defs>
          <circle cx="60" cy="60" r="58" fill="#fffdf7" stroke="var(--ink)" strokeOpacity="0.12" />
          <text fontSize="9.5" letterSpacing="1.6" fill="var(--ink)" fontFamily="var(--font-courier)">
            <textPath href="#seal-ring">SOLAR · REPAIRABLE · OPEN · 2026 ·</textPath>
          </text>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <LogoMark className="size-10" glow />
        </div>
      </div>
    </div>
  );
}
