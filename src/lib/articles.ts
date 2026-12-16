export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "quote"; text: string };

export type Article = {
  slug: string;
  title: string;
  dek: string;
  kind: "Essay" | "Field notes" | "Explainer";
  date: string; // ISO, for <time dateTime>
  dateLabel: string; // shown to readers
  readTime: string;
  research?: string; // related research slug
  body: Block[];
};

/** Newest first. */
export const ARTICLES: Article[] = [
  {
    slug: "starting-before-we-exist",
    title: "Why we’re starting before we officially exist",
    dek: "Shiranui isn’t a registered company yet. Here’s why we’re building in public anyway.",
    kind: "Essay",
    date: "2026-12-12",
    dateLabel: "12 Dec 2026",
    readTime: "4 min read",
    body: [
      { type: "p", text: "Most companies appear fully formed: a logo, a product, a launch. We’re doing it the other way round. Shiranui is still in formation. There’s no registration number, no office and no investors, just a small founding circle and a lot of sketches." },
      { type: "p", text: "We could have waited until everything was polished. But solarpunk is about building the future together, and it felt wrong to design tools for communities without those communities in the room." },
      { type: "h2", text: "What “in formation” means" },
      { type: "p", text: "It means our research is open, our plans can change, and nothing we show is for sale yet. Every product on this site is labelled as a concept, because that’s exactly what it is." },
      { type: "quote", text: "We’d rather be honestly early than impressively fake." },
      { type: "h2", text: "What happens next" },
      { type: "p", text: "Over the coming year we’ll write our charter, register the company and build the first open-hardware prototypes. If you join the first circle, you’ll see each step as it happens, and help decide what we build first." },
    ],
  },
  {
    slug: "the-ten-year-lamp",
    title: "The ten-year lamp: notes from six teardowns",
    dek: "We took apart six dead desk lamps to learn why they died. Five had batteries glued in place.",
    kind: "Field notes",
    date: "2026-11-28",
    dateLabel: "28 Nov 2026",
    readTime: "5 min read",
    research: "repairable-objects",
    body: [
      { type: "p", text: "Before we draw a single product, we take apart three or more broken ones. This month it was desk lamps: six of them, collected from a local repair café." },
      { type: "h2", text: "What we found" },
      { type: "p", text: "Five of the six had a battery glued to the housing. Four used three or more screw types. Only one came with a published wiring diagram. None of the LEDs had actually failed. The lamps died because something small, a switch, a cable or a battery, could not be replaced." },
      { type: "quote", text: "The light was fine. The lamp was designed to die around it." },
      { type: "h2", text: "What we’re changing" },
      { type: "p", text: "Our lamp concept uses two screw sizes, a battery that slides out like a drawer, and an LED board held by clips rather than glue. Every part will be numbered and documented, and the parts you can 3D-print will be free to download." },
      { type: "p", text: "It’s still a sketch. But it starts from a simple promise: if it breaks, you should be able to fix it with a screwdriver and an afternoon." },
    ],
  },
  {
    slug: "plug-in-solar-explained",
    title: "Plug-in solar, explained simply",
    dek: "A friendly guide to balcony solar: what it is, what it can power, and the questions to ask first.",
    kind: "Explainer",
    date: "2026-11-14",
    dateLabel: "14 Nov 2026",
    readTime: "6 min read",
    research: "solar-micro-grids",
    body: [
      { type: "p", text: "Plug-in or “balcony” solar is a small set of panels with a micro-inverter that plugs into an ordinary outlet. It doesn’t power your whole home, but it can quietly cover your fridge, router and phone chargers on a sunny day." },
      { type: "h2", text: "What can it actually power?" },
      { type: "p", text: "A typical small kit makes a few hundred watts at noon. Over a year, that can cover a real share of the electricity a small flat uses just sitting there: fridges, routers and devices on standby." },
      { type: "h2", text: "Questions to ask first" },
      { type: "p", text: "Is plug-in solar allowed where you live, and up to what size? Does your building or landlord need to agree? Which way does your balcony face, and how many hours of direct sun does it get in winter? These rules differ a lot from country to country, so always check your local regulations." },
      { type: "quote", text: "Start with one panel. Learn your sun. Then grow." },
      { type: "p", text: "Our own research is about the next step: kits that click together so neighbours can share surplus power. But a single panel on a single balcony is a wonderful place to begin." },
    ],
  },
  {
    slug: "what-solarpunk-means-to-us",
    title: "What solarpunk means to us",
    dek: "Not an aesthetic. A design brief for a future that’s worth wanting.",
    kind: "Essay",
    date: "2026-10-30",
    dateLabel: "30 Oct 2026",
    readTime: "3 min read",
    body: [
      { type: "p", text: "Solarpunk is often shown as gleaming towers covered in vines. We love those pictures, but for us solarpunk is less about how the future looks and more about how it works." },
      { type: "h2", text: "Three tests" },
      { type: "p", text: "When we judge an idea, we ask three questions. Can sunlight run it? Can an ordinary person repair it? Does it leave the community that uses it stronger and more independent? If the answer to any of them is no, we keep working." },
      { type: "quote", text: "Hope is a design problem, and design problems can be solved." },
      { type: "p", text: "That’s why our first projects are small and practical: a balcony kit, a repairable lamp, a living wall, a calm piece of software. Small things, done well, are how big futures start." },
    ],
  },
];

export function getArticle(slug: string) {
  return ARTICLES.find((a) => a.slug === slug);
}
