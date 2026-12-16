import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "@/components/fx/reveal";

const FAQS = [
  {
    q: "Is Shiranui Corp a registered company?",
    a: "Not yet. Shiranui is in formation — we are building the team, the charter and the first research before registering. This site will be updated the moment that changes.",
  },
  {
    q: "What does “solarpunk” mean to you?",
    a: "A hopeful vision of the future where technology works with nature instead of against it: renewable, repairable, community-owned and beautiful. We treat it as a design brief, not just an aesthetic.",
  },
  {
    q: "Where does the name come from?",
    a: "Shiranui (不知火) are the mysterious lights that appear over the sea in Japanese folklore. We like the idea of small, warm lights appearing on the horizon — and of energy that comes from somewhere unexpected.",
  },
  {
    q: "Can I buy something today?",
    a: "Not yet. Everything you see here is an open research track. Join the first circle and you’ll be the first to test prototypes and hear about launches.",
  },
  {
    q: "How can I get involved?",
    a: "Makers, designers, engineers, gardeners and community organisers are all welcome. Leave your email below and tell us what you’d like to build.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-28 sm:py-36 lg:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <p className="mb-5 font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase">
            ( 05 ) Questions
          </p>
          <h2 className="font-serif text-[clamp(2.5rem,5vw,4rem)] leading-[1] tracking-tight">
            Honest <em className="text-moss">answers.</em>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <Accordion defaultValue={[0]} className="border-t border-border">
            {FAQS.map((f, i) => (
              <AccordionItem key={f.q} value={i} className="border-b border-border">
                <AccordionTrigger className="py-6 font-serif text-2xl tracking-tight hover:no-underline sm:text-[1.7rem]">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-base leading-relaxed text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
