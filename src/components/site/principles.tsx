import { Reveal } from "@/components/fx/reveal";

const PRINCIPLES = [
  {
    title: "Sun first",
    body: "Every product starts with the question: can sunlight run this? Energy budgets are a design constraint, not an afterthought.",
  },
  {
    title: "Built to be repaired",
    body: "Standard fasteners, published schematics, spare parts for a decade. A product that can’t be fixed isn’t finished.",
  },
  {
    title: "Open by default",
    body: "Designs, firmware and research are released under open licences so anyone, anywhere, can build on them.",
  },
  {
    title: "Rooted in place",
    body: "We build with local makers and local materials, and we let each community shape what it needs.",
  },
  {
    title: "Beautiful on purpose",
    body: "Hope is a design problem. We make sustainable things people genuinely want to live with.",
  },
];

export function Principles() {
  return (
    <section id="principles" className="border-t border-border bg-paper-2/60">
      <div className="mx-auto grid max-w-6xl gap-14 px-6 py-28 sm:py-36 lg:grid-cols-[1fr_1.4fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <p className="mb-5 font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase">
              ( 03 ) Principles
            </p>
            <h2 className="font-serif text-[clamp(2.5rem,5vw,4rem)] leading-[1] tracking-tight">
              How we <em className="text-moss">decide.</em>
            </h2>
            <p className="mt-6 max-w-sm text-muted-foreground">
              Five rules we hold ourselves to — before we have investors,
              customers, or a logo on a door.
            </p>
          </Reveal>
        </div>

        <ol className="divide-y divide-border border-y border-border">
          {PRINCIPLES.map((p, i) => (
            <li key={p.title}>
              <Reveal delay={i * 0.05} className="group grid grid-cols-[3rem_1fr] gap-4 py-8 sm:grid-cols-[4rem_1fr]">
                <span className="pt-2 font-mono text-xs text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-serif text-3xl tracking-tight transition-transform duration-500 group-hover:translate-x-1 sm:text-4xl">
                    {p.title}
                  </h3>
                  <p className="mt-3 max-w-lg leading-relaxed text-muted-foreground">
                    {p.body}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
