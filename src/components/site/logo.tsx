import { cn } from "@/lib/utils";

/**
 * Mark: the "sun-sprout" seal. A sun rising over the water, its light
 * breaking into ripples (shiranui: the lights seen over the sea), with a
 * sprout growing from the top. Solar power and growth in one badge.
 * Flat colours and no defs, so it stays crisp at 16px and many copies can
 * share a page without id clashes.
 */
export function LogoMark({ className, glow = false }: { className?: string; glow?: boolean }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden className={cn("size-8", className)}>
      <circle cx="24" cy="24" r="24" fill="var(--ink, #17241d)" />
      {/* sun resting on the horizon */}
      <path
        d="M13 31a11 11 0 0 1 22 0Z"
        fill="var(--sun, #eda53c)"
        className={glow ? "motion-safe:animate-[glow_3.2s_ease-in-out_infinite]" : undefined}
      />
      {/* its light on the water */}
      <rect x="11" y="33.5" width="26" height="2.2" rx="1.1" fill="var(--sun, #eda53c)" />
      <rect x="15" y="37.6" width="18" height="2.2" rx="1.1" fill="var(--sun, #eda53c)" opacity="0.8" />
      <rect x="19.5" y="41.7" width="9" height="2.2" rx="1.1" fill="var(--sun, #eda53c)" opacity="0.6" />
      {/* sprout */}
      <path d="M24 20.6V12.4" stroke="#cfe3b8" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M24 14.6c.3-4 3.2-6.8 7.8-6.9-.2 4.2-3.2 6.8-7.8 6.9Z" fill="#9cc58a" />
      <path d="M24 17.2c-.2-3.5-2.8-5.9-6.8-6 .1 3.7 2.7 5.9 6.8 6Z" fill="#cfe3b8" />
    </svg>
  );
}

/** Wordmark: "shiranui" in the serif, closed with a small sun. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("font-serif leading-none tracking-[-0.015em]", className)}>
      shiranui<span className="text-sun">.</span>
    </span>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("group inline-flex items-center gap-2.5", className)}>
      <LogoMark className="size-9 transition-transform duration-500 ease-out group-hover:rotate-[-8deg]" />
      <span className="flex flex-col">
        <Wordmark className="text-[25px]" />
        <span className="mt-0.5 font-mono text-[9px] tracking-[0.32em] text-muted-foreground uppercase">
          Corp · 2026
        </span>
      </span>
    </span>
  );
}
