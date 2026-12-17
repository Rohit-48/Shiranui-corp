export type FolderTone = "sun" | "moss" | "sea" | "ink" | "dusk";
export type WorkIcon = "sun" | "leaf" | "wrench" | "code" | "orbit";

export type WorkItem = {
  slug: string;
  n: string;
  title: string;
  tagline: string;
  body: string;
  meta: string;
  tags: string[];
  icon: WorkIcon;
  tone: FolderTone;
  glyph: string;
  sheets: [string, string];
  idea: string[];
  exploring: { title: string; body: string }[];
  bench: string[];
  questions: string[];
};

/** The five research tracks — one folder, one page each. */
export const WORK: WorkItem[] = [
  {
    slug: "solar-micro-grids",
    n: "01",
    title: "Solar micro-grids",
    tagline: "Power that a street can own together.",
    body: "Plug-together solar kits for a balcony, a rooftop or a whole street, shared and metered by the community.",
    meta: "3 sketches · energy",
    tags: ["Energy", "Hardware"],
    icon: "sun",
    tone: "sun",
    glyph: "S",
    sheets: ["kit-v0.pdf", "wiring.svg"],
    idea: [
      "Most people can’t put a solar array on a roof they don’t own. But almost everyone has a balcony rail, a shed, a shared wall or a neighbour with a sunny garage.",
      "We are designing small, modular solar kits that start with one panel and one battery, then click together into a neighbourhood grid. Every kit speaks the same open protocol, so energy can be shared, metered fairly and kept local.",
    ],
    exploring: [
      { title: "The balcony kit", body: "One panel, one battery, one plug. Light enough to carry up stairs, safe enough to install without an electrician." },
      { title: "Street-scale sharing", body: "An open metering standard so neighbours can lend and borrow surplus power, settled in kilowatt-hours, not cash." },
      { title: "Second-life batteries", body: "Using retired e-bike and EV cells, tested and rebuilt, instead of mining new ones." },
    ],
    bench: [
      "first kit sketch fits in a hiking backpack (barely)",
      "measured our own balcony: 3.1 sunny hours in December",
      "found a repair café with a box of dead e-bike batteries",
    ],
    questions: [
      "How do we make shared metering simple enough for a group chat?",
      "What do local rules allow for plug-in solar where you live?",
    ],
  },
  {
    slug: "living-architecture",
    n: "02",
    title: "Living architecture",
    tagline: "Buildings that breathe, shade and feed.",
    body: "Green walls, shade canopies and growing systems that cool buildings, feed people and bring back bees.",
    meta: "2 sketches · spaces",
    tags: ["Spaces", "Biophilia"],
    icon: "leaf",
    tone: "moss",
    glyph: "L",
    sheets: ["canopy.dwg", "species.txt"],
    idea: [
      "Cities are getting hotter, and the cheapest air conditioner ever invented is a tree. Not every street has room for one, but almost every wall does.",
      "We are prototyping living facades and shade canopies built from standard, repairable frames: planted with local species, watered by collected rain and monitored by a tiny solar sensor.",
    ],
    exploring: [
      { title: "Modular green walls", body: "Frames you can bolt to brick, wood or metal, with planters that lift out for care and replanting." },
      { title: "Edible shade", body: "Canopies grown from climbing beans, grapes and hops: shade in summer, food in autumn and light in winter." },
      { title: "Pollinator corridors", body: "Planting plans that link balconies and rooftops into routes for bees and butterflies." },
    ],
    bench: [
      "basil on the studio windowsill: 1, us: 0",
      "drew a canopy frame that needs only four bolt sizes",
      "started a list of native climbers that survive a dry summer",
    ],
    questions: [
      "How light can a planted wall be and still hold enough soil?",
      "Who looks after a living wall on a shared building?",
    ],
  },
  {
    slug: "repairable-objects",
    n: "03",
    title: "Repairable objects",
    tagline: "If it breaks, it gets fixed.",
    body: "Everyday devices with standard screws, open schematics and parts you can print. Fixed, not thrown away.",
    meta: "4 sketches · products",
    tags: ["Products", "Repair"],
    icon: "wrench",
    tone: "sea",
    glyph: "R",
    sheets: ["teardown.md", "parts.csv"],
    idea: [
      "Too many things are designed to be replaced, not repaired: glued shut, single-sourced, and out of date within a few years.",
      "We are designing everyday objects (lamps, fans, chargers) the opposite way: standard fasteners, published schematics, printable spare parts and a promise of parts for at least ten years.",
    ],
    exploring: [
      { title: "The ten-year lamp", body: "A solar desk lamp with a swappable battery, an LED board you can replace, and no glue anywhere." },
      { title: "Open parts library", body: "Every part numbered, documented and downloadable, so anyone with a 3D printer can make spares." },
      { title: "Teardown first", body: "Each product starts with taking apart three broken ones to learn what fails, and why." },
    ],
    bench: [
      "took apart 6 dead desk lamps; 5 had glued batteries",
      "standardising on two screw sizes across the whole range",
      "drafted a repair guide before drawing the product",
    ],
    questions: [
      "Can a repairable product still feel beautiful and simple?",
      "How do we keep spare parts available if we’re still small?",
    ],
  },
  {
    slug: "gentle-software",
    n: "04",
    title: "Gentle software",
    tagline: "Tools that sip energy and respect attention.",
    body: "Low-energy, offline-first tools to watch sun, soil and water. Runs on old hardware and respects your attention.",
    meta: "1 sketch · software",
    tags: ["Software", "Open source"],
    icon: "code",
    tone: "ink",
    glyph: "G",
    sheets: ["readme.md", "sensors.rs"],
    idea: [
      "Software has a footprint too: in data centres, in devices that get thrown away when apps stop supporting them, and in our attention.",
      "Our software runs locally first, works without the internet, and is happy on a ten-year-old phone. It tracks the things that matter to a solarpunk home: sunlight, soil moisture, water and the energy you made today.",
    ],
    exploring: [
      { title: "Offline first", body: "Everything works with no connection. Sync, when you choose it, is peer-to-peer between your own devices." },
      { title: "Calm interfaces", body: "No feeds, no streaks, no notifications unless a plant is actually thirsty." },
      { title: "Open by default", body: "Code and data formats published under open licences, so nothing ever gets locked away." },
    ],
    bench: [
      "a soil sensor talking to an old phone over Bluetooth",
      "the dashboard fits in under 100 kB",
      "rule: if it needs the cloud to turn on a light, we won’t ship it",
    ],
    questions: [
      "What is the smallest useful thing we could ship first?",
      "Which old devices do people actually have in a drawer?",
    ],
  },
  {
    slug: "dyson-sphere",
    n: "05",
    title: "Dyson sphere",
    tagline: "Thinking at the scale of a star.",
    body: "A long-horizon thought experiment: what would it take to gather a star’s light, and what does that teach us about solar here on Earth?",
    meta: "1 sketch · long horizon",
    tags: ["Energy", "Space", "Speculative"],
    icon: "orbit",
    tone: "dusk",
    glyph: "D",
    sheets: ["swarm-notes.md", "orbits.svg"],
    idea: [
      "In 1960 the physicist Freeman Dyson pointed out that a civilisation’s energy use might keep growing until it was collecting a large share of its star’s output. He suggested looking for the waste heat such structures would give off, glowing in the infrared.",
      "We will not build one. A solid shell around the Sun is not physically workable: it would be unstable and need more material than a whole planet. The idea that holds up better is a swarm: many separate solar collectors, each on its own orbit. We treat it as a lens. Thinking at the scale of a star makes us sharper about the small, real systems we do want to build: how light is collected, stored, shared and turned into heat in the end.",
    ],
    exploring: [
      { title: "Swarm, not shell", body: "Why countless independent collectors make more sense than one structure, and how the same “many small parts” idea shapes our street-scale micro-grids." },
      { title: "Power from orbit", body: "Following real space-based solar research, from collecting sunlight above the clouds to beaming power down as microwaves, with honest notes on cost and efficiency." },
      { title: "The waste-heat lesson", body: "Every watt we use ends up as heat. Dyson’s infrared signature is a reminder that efficiency, not just more supply, is the real frontier." },
    ],
    bench: [
      "Earth intercepts roughly 170,000 TW of sunlight; people use about 20 TW",
      "the Sun puts out about 3.8 × 10²⁶ W: we wrote it on the whiteboard and just stared",
      "sketched a swarm as balcony kits in orbit (it did not survive review)",
    ],
    questions: [
      "What is the smallest real experiment a tiny studio could run on space-based solar?",
      "How do we talk about far-future ideas without promising things we can’t build?",
    ],
  },
];

export function getWork(slug: string) {
  return WORK.find((w) => w.slug === slug);
}
