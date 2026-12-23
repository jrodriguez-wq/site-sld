import { Hero } from "@/components/sections/hero";
import { ModelsPreview } from "@/components/home/models-preview";
import { BuildSteps } from "@/components/home/build-steps";
import { Communities } from "@/components/sections/communities";
import { TeamSection } from "@/components/sections/team-section";
import { GalleryPremium } from "@/components/sections/gallery-premium";
import { LogosSlider } from "@/components/sections/logos-slider";
import { ContactCta } from "@/components/sections/contact-cta";
import { LOWEST_PRICE } from "@/lib/models/catalog";

/** Full marketing home, used only when SITE_UNDER_CONSTRUCTION is false. */
export function HomePageContent() {
  return (
    <>
      <Hero lowestPrice={LOWEST_PRICE} />
      <ModelsPreview />
      <BuildSteps />
      <Communities />
      <TeamSection />
      <GalleryPremium />
      <LogosSlider />
      <ContactCta />
    </>
  );
}
