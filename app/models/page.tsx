import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { ContactCta } from "@/components/sections/contact-cta";
import { ModelsBrowser } from "@/components/models/models-browser";
import { JsonLd } from "@/components/seo/json-ld";
import { SITE_IMAGES } from "@/config/site-images";
import { SEO_CONFIG } from "@/config/seo";
import { LOWEST_PRICE, MODEL_CATALOG } from "@/lib/models/catalog";
import { pageMetadata } from "@/lib/seo/metadata";
import { generateBreadcrumbSchema } from "@/lib/seo/structured-data";

export const metadata = pageMetadata({
  title: "Floor Plans and Prices",
  description: `Seven new-construction floor plans in LaBelle and Lehigh Acres, Florida, from ${LOWEST_PRICE}. Compare bedrooms, square footage and price.`,
  path: "/models",
});

export default function ModelsPage() {
  return (
    <>
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: "Home", url: SEO_CONFIG.siteUrl },
          { name: "Floor plans", url: `${SEO_CONFIG.siteUrl}/models` },
        ])}
      />
      <PageHero
        title="Floor plans"
        description={`Seven concrete block homes from ${LOWEST_PRICE}. Prices are for the finished home and vary by community.`}
        backgroundImage={SITE_IMAGES.models}
      />
      <Container className="py-10 sm:py-14">
        <h2 className="sr-only">Available floor plans</h2>
        <ModelsBrowser models={MODEL_CATALOG} />
        <p className="mt-8 text-sm text-slate-600">
          Photos show model homes, not a specific lot. Prices and specifications can change, so
          confirm them with our office.
        </p>
      </Container>
      <ContactCta />
    </>
  );
}
