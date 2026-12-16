"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

const RAYS = 48;
const LIGHTS = [
  { x: 70, y: 330, d: 0 },
  { x: 128, y: 352, d: 1.4 },
  { x: 300, y: 338, d: 0.7 },
  { x: 352, y: 362, d: 2.1 },
  { x: 214, y: 376, d: 1.1 },
];

/**
 * Hero illustration: a slow-turning sun over a calm sea, with the drifting
 * "shiranui" lights on the water. Pure SVG + Motion, no images.
 */
export function Sun() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const sunY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 40]);

  return (
    <div ref={ref} className="relative aspect-square w-full max-w-[520px]">
      <svg viewBox="0 0 420 420" className="h-full w-full" aria-hidden>
        <defs>
          <radialGradient id="sun-fill" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="oklch(0.88 0.12 85)" />
            <stop offset="100%" stopColor="var(--sun)" />
          </radialGradient>
          <radialGradient id="sun-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--sun)" stopOpacity="0.35" />
            <stop offset="100%" stopColor="var(--sun)" stopOpacity="0" />
          </radialGradient>
          <clipPath id="above-sea">
            <rect x="0" y="0" width="420" height="292" />
          </clipPath>
          <filter id="soft" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="8" />
          </filter>
          <linearGradient id="reflect" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="var(--sun)" stopOpacity="0.55" />
            <stop offset="100%" stopColor="var(--sun)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* orbit rings */}
        <g stroke="var(--ink)" strokeOpacity="0.12" fill="none">
          <circle cx="210" cy="210" r="196" />
          <circle cx="210" cy="210" r="160" strokeDasharray="2 6" />
        </g>

        <motion.g style={{ y: sunY }} clipPath="url(#above-sea)">
          <circle cx="210" cy="210" r="150" fill="url(#sun-glow)" />

          {/* rays — slow rotation, plus scroll-linked twist */}
          <motion.g style={{ rotate, originX: "210px", originY: "210px" }}>
            <motion.g
              animate={{ rotate: 360 }}
              transition={{ duration: 120, ease: "linear", repeat: Infinity }}
              style={{ originX: "210px", originY: "210px" }}
            >
              {Array.from({ length: RAYS }).map((_, i) => {
                const a = (i / RAYS) * Math.PI * 2;
                const long = i % 4 === 0;
                const r1 = 104;
                const r2 = long ? 132 : 118;
                return (
                  <line
                    key={i}
                    x1={(210 + Math.cos(a) * r1).toFixed(2)}
                    y1={(210 + Math.sin(a) * r1).toFixed(2)}
                    x2={(210 + Math.cos(a) * r2).toFixed(2)}
                    y2={(210 + Math.sin(a) * r2).toFixed(2)}
                    stroke="var(--ink)"
                    strokeOpacity={long ? 0.55 : 0.22}
                    strokeWidth={long ? 1.4 : 1}
                    strokeLinecap="round"
                  />
                );
              })}
            </motion.g>
          </motion.g>

          <motion.circle
            cx="210"
            cy="210"
            r="88"
            fill="url(#sun-fill)"
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            style={{ originX: "210px", originY: "210px" }}
          />
        </motion.g>

        {/* horizon */}
        <line x1="24" y1="292" x2="396" y2="292" stroke="var(--ink)" strokeWidth="1.2" />

        {/* reflection */}
        <ellipse cx="210" cy="320" rx="62" ry="34" fill="url(#reflect)" opacity="0.7" filter="url(#soft)" />

        {/* sea lines, gently breathing */}
        {[310, 328, 348, 370, 394].map((y, i) => {
          const w = 340 - i * 52;
          return (
            <motion.line
              key={y}
              x1={210 - w / 2}
              x2={210 + w / 2}
              y1={y}
              y2={y}
              stroke="var(--ink)"
              strokeOpacity={0.5 - i * 0.07}
              strokeLinecap="round"
              animate={{ x: [0, i % 2 ? 8 : -8, 0] }}
              transition={{ duration: 6 + i, repeat: Infinity, ease: "easeInOut" }}
            />
          );
        })}

        {/* shiranui — the phantom lights on the water */}
        {LIGHTS.map((l, i) => (
          <motion.circle
            key={i}
            cx={l.x}
            cy={l.y}
            r="2.6"
            fill="var(--sun)"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0.3, 1, 0], y: [0, -6, -2, -8, -12] }}
            transition={{ duration: 7, delay: l.d, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </svg>
    </div>
  );
}
