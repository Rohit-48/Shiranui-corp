const ITEMS = [
  "Solar first",
  "Built to be repaired",
  "Open by default",
  "Biophilic design",
  "Local makers",
  "Circular materials",
  "Community owned",
];

export function Marquee() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <section aria-label="Values" className="overflow-hidden border-y border-border py-5">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {row.map((item, i) => (
          <span
            key={i}
            aria-hidden={i >= ITEMS.length}
            className="flex items-center gap-8 pr-8 font-serif text-3xl whitespace-nowrap italic sm:text-4xl"
          >
            {item}
            <span className="size-2 rounded-full bg-sun" />
          </span>
        ))}
      </div>
    </section>
  );
}
