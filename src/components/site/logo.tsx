import { cn } from "@/lib/utils";

/** Mark: a sun resting on the sea — "shiranui", the lights over the water. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden
      className={cn("size-7", className)}
    >
      <circle cx="16" cy="14" r="7" fill="var(--sun)" />
      <path d="M4 21.5h24" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M8 25.5h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M12 29.25h8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="text-[15px] font-medium tracking-tight">
        shiranui<span className="text-muted-foreground">.corp</span>
      </span>
    </span>
  );
}
