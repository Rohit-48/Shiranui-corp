"use client";

import { motion } from "motion/react";
import type { CSSProperties, ReactNode, RefObject } from "react";
import { cn } from "@/lib/utils";

/**
 * Something you can pick up and move — like fancycomponents' drag elements.
 * Purely decorative; it snaps nowhere and saves nothing.
 */
export function Sticker({
  children,
  rotate = 0,
  bounds,
  className,
  style,
  label,
}: {
  children: ReactNode;
  rotate?: number;
  bounds?: RefObject<HTMLElement | null>;
  className?: string;
  style?: CSSProperties;
  label?: string;
}) {
  return (
    <motion.div
      drag
      dragConstraints={bounds}
      dragElastic={0.15}
      dragMomentum={false}
      initial={{ rotate }}
      whileHover={{ scale: 1.04, rotate: rotate + 2 }}
      whileDrag={{ scale: 1.08, rotate: rotate - 3, zIndex: 40, cursor: "grabbing" }}
      style={style}
      title={label ? `${label} — drag me` : "Drag me"}
      className={cn("absolute cursor-grab touch-pan-y select-none", className)}
    >
      {children}
    </motion.div>
  );
}

export function Star({ className, color = "var(--sun)" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("size-5", className)} aria-hidden>
      <path
        d="M12 2.5l2.7 6 6.5.6-4.9 4.3 1.5 6.4L12 16.5l-5.8 3.3 1.5-6.4L2.8 9.1l6.5-.6z"
        fill={color}
        stroke="var(--ink)"
        strokeOpacity="0.35"
        strokeWidth="0.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}
