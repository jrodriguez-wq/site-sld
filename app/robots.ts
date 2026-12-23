import { MetadataRoute } from "next";
import { SEO_CONFIG } from "@/config/seo";
import { SITE_UNDER_CONSTRUCTION } from "@/config/site-mode";

const siteUrl = SEO_CONFIG.siteUrl;

export default function robots(): MetadataRoute.Robots {
  if (SITE_UNDER_CONSTRUCTION) {
    return {
      rules: [
        {
          userAgent: "*",
          disallow: "/",
        },
      ],
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: "/api/",
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
