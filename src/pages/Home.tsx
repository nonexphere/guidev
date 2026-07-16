import { EcosystemSection } from "../components/EcosystemSection/EcosystemSection";
import { Hero } from "../components/Hero/Hero";
import { PillarCards } from "../components/PillarCards/PillarCards";

export function Home() {
  return (
    <>
      <Hero />
      <PillarCards />
      <EcosystemSection />
    </>
  );
}
