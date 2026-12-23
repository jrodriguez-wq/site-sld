import type { Metadata } from "next";
import { SITE_UNDER_CONSTRUCTION } from "@/config/site-mode";
import { HomePageContent } from "@/components/home-page-content";
import { LOWEST_PRICE } from "@/lib/models/catalog";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = SITE_UNDER_CONSTRUCTION
  ? {
      title: "Website Under Construction",
      description:
        "Standard Land Development is rebuilding its website. Please check back soon.",
      robots: { index: false, follow: false },
    }
  : pageMetadata({
      title: "New Homes in LaBelle & Lehigh Acres, FL",
      description: `Standard Land Development builds concrete block homes in LaBelle and Lehigh Acres, Florida, from ${LOWEST_PRICE}. Compare seven floor plans and book a visit.`,
      path: "/",
    });

export default function Home() {
  if (SITE_UNDER_CONSTRUCTION) {
    // Layout already renders UnderConstruction; keep home empty to avoid double UI.
    return null;
  }

  return <HomePageContent />;
}
