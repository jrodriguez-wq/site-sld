import { PageHero } from "@/components/ui/page-hero";
import { CommercialIntro } from "@/components/sections/commercial-intro";
import { CommercialShowcase } from "@/components/sections/commercial-showcase";
import { TeamWorkSection } from "@/components/sections/team-work-section";
import { ContactCta } from "@/components/sections/contact-cta";

import { JsonLd } from "@/components/seo/json-ld";
import { generateBreadcrumbSchema } from "@/lib/seo/structured-data";
import { pageMetadata } from "@/lib/seo/metadata";
import { SEO_CONFIG } from "@/config/seo";

const { siteUrl } = SEO_CONFIG;

export const metadata = pageMetadata({
  title: "Commercial Construction in Southwest Florida",
  description:
    "Standard Land Development builds retail, office and commercial space from LaBelle, Florida. Tell us about your site and your schedule.",
  path: "/commercial",
});

export default function CommercialPage() {
  const breadcrumb = generateBreadcrumbSchema([
    { name: "Home", url: siteUrl },
    { name: "Commercial Spaces", url: `${siteUrl}/commercial` },
  ]);

  return (
    <>
      <JsonLd data={breadcrumb} />
      <PageHero
        title="Commercial construction"
        description="Retail, office and commercial space, built by the same team that builds our homes."
        backgroundImage="/blog/1w5a0741-1.webp"
      />
      <div id="commercial-content" className="scroll-mt-28">
        <CommercialIntro />
        <CommercialShowcase />
        <TeamWorkSection />
        <ContactCta
          title="Tell us about your project"
          description="Send us the site, the size and your target date, and we will tell you what it takes."
        />
      </div>
    </>
  );
}
