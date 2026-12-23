import type { Metadata } from "next";
import { SEO_CONFIG } from "@/config/seo";

interface PageMetadataOptions {
  /** Page title without the company name; the suffix is added here. */
  title: string;
  /** Aim for 160 characters or less. */
  description: string;
  /** Site path, e.g. "/models". Use "/" for the home page. */
  path: string;
  /** Absolute URL or site path. Defaults to the site-wide share image. */
  image?: string;
  /** Skip the company suffix when the title already contains the name. */
  absoluteTitle?: boolean;
}

export const absoluteUrl = (path: string): string =>
  path.startsWith("http")
    ? path
    : `${SEO_CONFIG.siteUrl}${path === "/" ? "" : path}`;

/** Single source for title, description, canonical and share tags. */
export const pageMetadata = ({
  title,
  description,
  path,
  image = SEO_CONFIG.ogImage,
  absoluteTitle = false,
}: PageMetadataOptions): Metadata => {
  const fullTitle = absoluteTitle ? title : `${title} | ${SEO_CONFIG.siteName}`;
  const url = absoluteUrl(path);
  const images = [{ url: absoluteUrl(image), alt: title }];

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: SEO_CONFIG.siteName,
      title: fullTitle,
      description,
      url,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: images.map((item) => item.url),
    },
  };
};
