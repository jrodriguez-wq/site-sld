import type { Community, ModelData } from "@/types/model";
import { MODEL_PRICING } from "./model-pricing";
import { getModelMainImage } from "./model-images";
import { extractPrice } from "./model-utils";
import { getCloudinaryImageUrl } from "@/lib/cloudinary";
import aurora from "@/data/models/aurora.json";
import delanie from "@/data/models/delanie.json";
import duplex from "@/data/models/duplex.json";
import emelia from "@/data/models/emelia.json";
import langdon from "@/data/models/langdon.json";
import louisiana from "@/data/models/louisiana.json";
import viana from "@/data/models/viana.json";

export const COMMUNITY_NAMES: Record<Community, string> = {
  labelle: "LaBelle",
  "lehigh-acres": "Lehigh Acres",
};

export interface CommunityPrice {
  community: Community;
  name: string;
  price: string;
}

export interface CatalogModel {
  key: string;
  name: string;
  /** Exterior photo, already resolved to its final URL. */
  image: string;
  bedrooms: string;
  dens?: string;
  bathrooms: string;
  sqft: string;
  sqftNumber: number;
  garage: string;
  /** Lowest published price across communities. */
  priceFrom: string;
  priceNumber: number;
  prices: CommunityPrice[];
}

const toTitleCase = (value: string): string =>
  value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();

const getCommunityPrices = (key: string): CommunityPrice[] =>
  (Object.keys(COMMUNITY_NAMES) as Community[]).flatMap((community) => {
    const pricing = MODEL_PRICING[community][key];
    return pricing
      ? [{ community, name: COMMUNITY_NAMES[community], price: pricing.price }]
      : [];
  });

const toCatalogModel = (data: ModelData): CatalogModel => {
  const prices = getCommunityPrices(data.key);
  const lowest = [...prices].sort(
    (a, b) => extractPrice(a.price) - extractPrice(b.price)
  )[0];
  const priceFrom = lowest?.price ?? data.price;

  return {
    key: data.key,
    name: toTitleCase(data.name),
    image: getCloudinaryImageUrl(getModelMainImage(data.key)),
    bedrooms: data.bedrooms,
    dens: data.dens,
    bathrooms: data.bathrooms,
    sqft: data.sqft,
    sqftNumber: extractPrice(data.sqft),
    garage: data.garage.replace(/[^0-9]/g, ""),
    priceFrom,
    priceNumber: extractPrice(priceFrom),
    prices,
  };
};

/** Every published floor plan, cheapest first. Built at compile time. */
export const MODEL_CATALOG: CatalogModel[] = [
  aurora,
  delanie,
  duplex,
  emelia,
  langdon,
  louisiana,
  viana,
]
  .map((data) => toCatalogModel(data as ModelData))
  .sort((a, b) => a.priceNumber - b.priceNumber);

export const LOWEST_PRICE = MODEL_CATALOG[0].priceFrom;

export const getCatalogModel = (key: string): CatalogModel | undefined =>
  MODEL_CATALOG.find((model) => model.key === key);
