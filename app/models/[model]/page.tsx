import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ModelPageContent } from "@/components/models/model-page-content";
import { JsonLd } from "@/components/seo/json-ld";
import { SEO_CONFIG } from "@/config/seo";
import { getCatalogModel, MODEL_CATALOG } from "@/lib/models/catalog";
import { getModelDataWithImages } from "@/lib/models/model-data";
import { pageMetadata } from "@/lib/seo/metadata";
import {
  generateBreadcrumbSchema,
  generateFloorPlanSchema,
} from "@/lib/seo/structured-data";

interface ModelPageProps {
  params: Promise<{ model: string }>;
}

/** Only published plans exist; any other slug is a real 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return MODEL_CATALOG.map(({ key }) => ({ model: key }));
}

export async function generateMetadata({ params }: ModelPageProps): Promise<Metadata> {
  const { model: key } = await params;
  const model = getCatalogModel(key);
  if (!model) return {};

  const bedrooms = model.dens
    ? `${model.bedrooms} bedrooms plus ${model.dens} dens`
    : `${model.bedrooms} bedrooms`;
  const places = model.prices.map((item) => item.name).join(" and ");

  return pageMetadata({
    title: `${model.name} Floor Plan, ${model.sqft} sq ft`,
    description: `The ${model.name}: ${bedrooms}, ${model.bathrooms} baths, ${model.sqft} sq ft, from ${model.priceFrom} in ${places}, Florida. Photos, floor plan and features.`,
    path: `/models/${model.key}`,
    image: model.image,
  });
}

export default async function ModelPage({ params }: ModelPageProps) {
  const { model: key } = await params;
  const model = getCatalogModel(key);
  const modelData = await getModelDataWithImages(key);
  if (!model || !modelData) notFound();

  return (
    <>
      <JsonLd
        data={[
          generateFloorPlanSchema(model),
          generateBreadcrumbSchema([
            { name: "Home", url: SEO_CONFIG.siteUrl },
            { name: "Floor plans", url: `${SEO_CONFIG.siteUrl}/models` },
            { name: model.name, url: `${SEO_CONFIG.siteUrl}/models/${model.key}` },
          ]),
        ]}
      />
      <ModelPageContent modelData={modelData} model={model} />
    </>
  );
}
