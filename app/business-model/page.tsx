import { BusinessModel } from "@/components/sections/business-model";
import { PageHero } from "@/components/ui/page-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { generateBreadcrumbSchema } from "@/lib/seo/structured-data";
import { SITE_IMAGES } from "@/config/site-images";
import { pageMetadata } from "@/lib/seo/metadata";
import { SEO_CONFIG } from "@/config/seo";

const { siteUrl } = SEO_CONFIG;

export const metadata = pageMetadata({
  title: "Our Mission",
  description:
    "Why Standard Land Development builds homes at attainable prices in Southwest Florida, and how we choose where to build.",
  path: "/business-model",
});

export default function BusinessModelPage() {
  const breadcrumb = generateBreadcrumbSchema([
    { name: "Home", url: siteUrl },
    { name: "Our Mission", url: `${siteUrl}/business-model` },
  ]);

  return (
    <>
      <JsonLd data={breadcrumb} />
      <PageHero
        title="Our mission"
        description="Good homes at attainable prices in Southwest Florida."
        backgroundImage={SITE_IMAGES.homeHero}
      />
      <div id="business-model" className="scroll-mt-20 sm:scroll-mt-24">
        <BusinessModel />
      </div>
    </>
  );
}
