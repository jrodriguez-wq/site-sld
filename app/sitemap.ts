import { MetadataRoute } from "next";
import { SITE_UNDER_CONSTRUCTION } from "@/config/site-mode";
import { blogPosts } from "@/data/blog-posts";
import { MODEL_CATALOG } from "@/lib/models/catalog";
import { absoluteUrl } from "@/lib/seo/metadata";

const STATIC_PATHS = [
  "/",
  "/models",
  "/locations",
  "/commercial",
  "/about",
  "/business-model",
  "/contact",
  "/blog",
  "/sld-news",
  "/help",
  "/privacy",
  "/cookies",
  "/terms",
  "/accessibility",
];

export default function sitemap(): MetadataRoute.Sitemap {
  if (SITE_UNDER_CONSTRUCTION) {
    return [];
  }

  return [
    ...STATIC_PATHS.map((path) => ({ url: absoluteUrl(path) })),
    ...MODEL_CATALOG.map((model) => ({
      url: absoluteUrl(`/models/${model.key}`),
      images: [model.image],
    })),
    // Only blog posts carry a date we can stand behind.
    ...blogPosts.map((post) => ({
      url: absoluteUrl(`/blog/${post.slug}`),
      lastModified: new Date(post.date),
    })),
  ];
}
