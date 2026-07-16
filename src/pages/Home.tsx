import { EcosystemSection } from "../components/EcosystemSection/EcosystemSection";
import { Hero } from "../components/Hero/Hero";
import { PillarCards } from "../components/PillarCards/PillarCards";
import { Reveal } from "../components/Reveal/Reveal";

export function Home() {
  return (
    <>
      <Hero />
      <Reveal delayIndex={0} as="div">
        <PillarCards />
      </Reveal>
      <Reveal delayIndex={1} as="div">
        <EcosystemSection />
      </Reveal>
    </>
  );
}
