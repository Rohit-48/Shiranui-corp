import { Hero } from "@/components/site/hero";
import { Marquee } from "@/components/site/marquee";
import { Manifesto } from "@/components/site/manifesto";
import { Work } from "@/components/site/work";
import { Principles } from "@/components/site/principles";
import { Roadmap } from "@/components/site/roadmap";
import { Faq } from "@/components/site/faq";
import { Join } from "@/components/site/join";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <Marquee />
      <Manifesto />
      <Work />
      <Principles />
      <Roadmap />
      <Faq />
      <Join />
    </main>
  );
}
