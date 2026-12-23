import { Contact } from "@/components/sections/contact";
import { PageHero } from "@/components/ui/page-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { generateBreadcrumbSchema } from "@/lib/seo/structured-data";
import { SITE_IMAGES } from "@/config/site-images";
import { pageMetadata } from "@/lib/seo/metadata";
import { SEO_CONFIG } from "@/config/seo";

const { siteUrl } = SEO_CONFIG;

export const metadata = pageMetadata({
  title: "Contact Our LaBelle Office",
  description:
    "Schedule a visit or ask about floor plans. Call Michael at (561) 818-4530 or Nader at (518) 536-4008. 45 N Bridge St, LaBelle, FL 33935.",
  path: "/contact",
});

export default function ContactPage() {
  const breadcrumb = generateBreadcrumbSchema([
    { name: "Home", url: siteUrl },
    { name: "Contact", url: `${siteUrl}/contact` },
  ]);

  return (
    <>
      <JsonLd data={breadcrumb} />
      <PageHero
        title="Contact us"
        description="Schedule a visit, ask about a floor plan or tell us about a commercial project."
        backgroundImage={SITE_IMAGES.elevation}
      />
      <div id="contact" className="scroll-mt-20 sm:scroll-mt-24">
        <Contact />
      </div>
    </>
  );
}
