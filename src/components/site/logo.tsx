import { cn } from "@/lib/utils";

/**
 * Mark: the "leaf-flame". A leaf that grows upward and curls at the tip
 * like a flame (shiranui, the "unknown fire"), holding a small sun.
 * Growth, fire and sunlight in one shape.
 */
export function LogoMark({ className, glow = false }: { className?: string; glow?: boolean }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden className={cn("size-8", className)}>
      <defs>
        <linearGradient id="lf-leaf" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="oklch(0.56 0.09 145)" />
          <stop offset="1" stopColor="oklch(0.3 0.05 155)" />
        </linearGradient>
        <radialGradient id="lf-sun" cx="0.4" cy="0.35" r="0.7">
          <stop offset="0" stopColor="oklch(0.92 0.11 88)" />
          <stop offset="1" stopColor="var(--sun)" />
        </radialGradient>
      </defs>
      {/* leaf with a flame-curl tip */}
      <path
        d="M15.6 30C8.4 27.6 5.6 20.9 8.3 14.6 10.1 10.4 13.8 8.6 14.6 4.6c.2-1 .1-1.9-.3-2.6 3.3 1.3 5.1 4.2 4.6 7.4 2.5-1.2 3.6-3.5 3.6-3.5 3.8 4.6 4.9 10.9 2.6 15.9-1.8 4.1-5.4 6.9-9.5 8.2Z"
        fill="url(#lf-leaf)"
      />
      {/* sun */}
      <circle cx="16" cy="20" r="5" fill="url(#lf-sun)" className={glow ? "animate-[glow_3.2s_ease-in-out_infinite]" : undefined} />
      {/* vein, rising out of the sun */}
      <path d="M16 15C16.2 11.6 16.9 9 18.6 7" stroke="oklch(0.93 0.04 120 / 0.85)" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M16 25v3.6" stroke="oklch(0.93 0.04 120 / 0.7)" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Wordmark: "shiranui" in the serif, with both i's dotted by tiny
 * flickering lights (the two "unknown fires").
 */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("font-serif leading-none tracking-[-0.01em]", className)} aria-label="shiranui">
      <span aria-hidden>
        sh<DotlessI delay="0s" />ranu<DotlessI delay="1.3s" />
      </span>
    </span>
  );
}

function DotlessI({ delay }: { delay: string }) {
  return (
    <span className="relative inline-block">
      ı
      <span
        className="absolute top-[0.2em] left-1/2 size-[0.17em] -translate-x-1/2 rounded-full bg-sun shadow-[0_0_0.35em_0.08em_var(--sun)] motion-safe:animate-[flicker_4s_ease-in-out_infinite]"
        style={{ animationDelay: delay }}
      />
    </span>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("group inline-flex items-center gap-2", className)}>
      <LogoMark className="size-8 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105" />
      <span className="flex items-baseline gap-1">
        <Wordmark className="text-[26px]" />
        <span className="font-mono text-[10px] tracking-[0.15em] text-muted-foreground uppercase">corp</span>
      </span>
    </span>
  );
}
