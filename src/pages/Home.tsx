import { EcosystemSection } from "../components/EcosystemSection/EcosystemSection";
import { Hero } from "../components/Hero/Hero";
import { PillarCards } from "../components/PillarCards/PillarCards";
import { QuickNavigation } from "../components/QuickNavigation/QuickNavigation";

export function Home() {
  return (
    <>
      <Hero />
      <PillarCards />
      <EcosystemSection />
      <QuickNavigation />
    </>
  );
}
