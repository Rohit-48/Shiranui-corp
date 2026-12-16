import type { ReactNode } from "react";
import { Reveal } from "@/components/fx/reveal";

/** Shared header for index pages like Research and Articles. */
export function PageHeader({
  label,
  title,
  children,
}: {
  label: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="mx-auto max-w-6xl px-6 pt-36 pb-16 sm:pt-44">
      <Reveal>
        <p className="mb-6 font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">{label}</p>
        <h1 className="font-serif text-[clamp(3rem,8vw,6.5rem)] leading-[0.92] tracking-[-0.02em]">{title}</h1>
        {children ? (
          <div className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">{children}</div>
        ) : null}
      </Reveal>
    </header>
  );
}
