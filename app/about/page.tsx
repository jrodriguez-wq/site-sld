import { About } from "@/components/sections/about";
import { ContactCta } from "@/components/sections/contact-cta";
import { PageHero } from "@/components/ui/page-hero";
import { LogosSlider } from "@/components/sections/logos-slider";
import { JsonLd } from "@/components/seo/json-ld";
import { generateBreadcrumbSchema } from "@/lib/seo/structured-data";
import { SITE_IMAGES } from "@/config/site-images";
import { pageMetadata } from "@/lib/seo/metadata";
import { SEO_CONFIG } from "@/config/seo";

const { siteUrl } = SEO_CONFIG;

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "Founded in 2016 by Michael J. Newell, Standard Land Development develops land and builds homes from its office in LaBelle, Florida. Meet the team.",
  path: "/about",
});

export default function AboutPage() {
  const breadcrumb = generateBreadcrumbSchema([
    { name: "Home", url: siteUrl },
    { name: "About Us", url: `${siteUrl}/about` },
  ]);

  return (
    <>
      <JsonLd data={breadcrumb} />
      <PageHero
        title="About us"
        description="A land developer and home builder based in LaBelle, Florida. Founded in 2016 by Michael J. Newell."
        backgroundImage={SITE_IMAGES.finishedHome}
      />
      <div id="about" className="scroll-mt-20 sm:scroll-mt-24">
        <About />
      </div>
      <LogosSlider />
      <ContactCta />
    </>
  );
}
