import { ScrollText } from "@/components/fx/scroll-text";

const TEXT =
  "We think the future should feel less like a server farm and more like a *greenhouse.* Warm, bright, full of life. Shiranui exists to build the quiet tools of that future — machines that drink sunlight, outlive their warranties, and belong to the people who use them. Not a utopia. A *practice.*";

export function Manifesto() {
  return (
    <section id="manifesto" className="bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-6 py-28 sm:py-40">
        <p className="mb-10 font-mono text-[11px] tracking-[0.2em] text-paper/50 uppercase">
          ( 01 ) Manifesto
        </p>
        <ScrollText
          text={TEXT}
          className="max-w-5xl text-[clamp(1.75rem,4vw,3.25rem)] leading-[1.15] tracking-tight"
        />
        <p className="mt-14 font-mono text-[11px] tracking-[0.2em] text-paper/50 uppercase">
          — The Shiranui founding circle
        </p>
      </div>
    </section>
  );
}
