import { CONTACT_INFO } from "@/config/contact";
import { SEO_CONFIG } from "@/config/seo";
import type { CatalogModel } from "@/lib/models/catalog";

const { siteName, siteUrl } = SEO_CONFIG;
const primaryContact = CONTACT_INFO.contacts[0];
const organizationId = `${siteUrl}/#organization`;

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: CONTACT_INFO.address.street,
  addressLocality: CONTACT_INFO.address.city,
  addressRegion: CONTACT_INFO.address.state,
  postalCode: CONTACT_INFO.address.zip,
  addressCountry: "US",
};

/**
 * One business entity for the whole site. Google reads the phone numbers from
 * here, so only the published contacts in config/contact.ts belong in it.
 */
export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": organizationId,
    name: siteName,
    alternateName: "SLD",
    url: siteUrl,
    logo: `${siteUrl}/logos/sld-azul.svg`,
    image: `${siteUrl}${SEO_CONFIG.ogImage}`,
    description:
      "Land developer and home builder based in LaBelle, Florida. Concrete block homes in LaBelle and Lehigh Acres since 2016.",
    foundingDate: "2016",
    founder: { "@id": `${siteUrl}/#michael-j-newell` },
    telephone: `+1${primaryContact.raw}`,
    email: CONTACT_INFO.email.raw,
    address: postalAddress,
    geo: { "@type": "GeoCoordinates", latitude: 26.7615, longitude: -81.4381 },
    contactPoint: CONTACT_INFO.contacts.map((contact) => ({
      "@type": "ContactPoint",
      name: contact.name,
      telephone: `+1${contact.raw}`,
      contactType: "customer service",
      areaServed: "US-FL",
      availableLanguage: "English",
    })),
    areaServed: [
      { "@type": "City", name: "LaBelle, Florida" },
      { "@type": "City", name: "Lehigh Acres, Florida" },
    ],
    sameAs: [
      CONTACT_INFO.social.facebook,
      CONTACT_INFO.social.instagram,
      CONTACT_INFO.social.linkedInCompany,
    ],
  };
}

export function generateWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: siteName,
    url: siteUrl,
    inLanguage: "en-US",
    publisher: { "@id": organizationId },
  };
}

export function generatePersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteUrl}/#michael-j-newell`,
    name: "Michael J. Newell",
    jobTitle: "Founder & CEO",
    worksFor: { "@id": organizationId },
    url: `${siteUrl}/about`,
    sameAs: [
      CONTACT_INFO.social.linkedInMichael,
      CONTACT_INFO.social.instagramMichael,
    ],
  };
}

/** Floor plan details for a model page. */
export function generateFloorPlanSchema(model: CatalogModel) {
  return {
    "@context": "https://schema.org",
    "@type": "FloorPlan",
    name: `${model.name} floor plan`,
    url: `${siteUrl}/models/${model.key}`,
    image: model.image,
    numberOfBedrooms: Number(model.bedrooms),
    numberOfFullBathrooms: Number(model.bathrooms),
    floorSize: {
      "@type": "QuantitativeValue",
      value: model.sqftNumber,
      unitCode: "FTK",
    },
  };
}

// ─── BreadcrumbList ───────────────────────────────────────────────────────────
export function generateBreadcrumbSchema(
  crumbs: { name: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.name,
      item: crumb.url,
    })),
  };
}

// ─── Article schema (for blog posts) ─────────────────────────────────────────
export function generateArticleSchema(post: {
  title: string;
  excerpt: string;
  slug: string;
  date: string;
  author: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    url: `${siteUrl}/blog/${post.slug}`,
    datePublished: post.date,
    dateModified: post.date,
    author: {
      "@type": post.author.startsWith("Michael") ? "Person" : "Organization",
      name: post.author,
      url: `${siteUrl}/about`,
    },
    publisher: { "@id": `${siteUrl}/#organization` },
    image: post.image ? `${siteUrl}${post.image}` : `${siteUrl}/og-image.jpg`,
    inLanguage: "en-US",
    isPartOf: { "@type": "Blog", name: "Standard Land Development Blog", url: `${siteUrl}/blog` },
  };
}
