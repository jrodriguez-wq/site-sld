import { Communities } from "@/components/sections/communities";
import { OfficeVisit } from "@/components/sections/office-visit";
import { PageHero } from "@/components/ui/page-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { generateBreadcrumbSchema } from "@/lib/seo/structured-data";
import { SITE_IMAGES } from "@/config/site-images";
import { pageMetadata } from "@/lib/seo/metadata";
import { SEO_CONFIG } from "@/config/seo";

const { siteUrl } = SEO_CONFIG;

export const metadata = pageMetadata({
  title: "New Homes in LaBelle and Lehigh Acres",
  description:
    "See what we build in LaBelle and Lehigh Acres, Florida: floor plans and prices in each community, plus directions to our LaBelle office.",
  path: "/locations",
});

export default function LocationsPage() {
  const breadcrumb = generateBreadcrumbSchema([
    { name: "Home", url: siteUrl },
    { name: "Locations", url: `${siteUrl}/locations` },
  ]);

  return (
    <>
      <JsonLd data={breadcrumb} />
      <PageHero
        title="Where we build"
        description="New homes in LaBelle and Lehigh Acres, in Southwest Florida."
        backgroundImage={SITE_IMAGES.aerial}
      />
      <Communities />
      <OfficeVisit />
    </>
  );
}
