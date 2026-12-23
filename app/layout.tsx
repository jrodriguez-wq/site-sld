import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { SEO_CONFIG } from "@/config/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { ConsentRuntime } from "@/components/consent/consent-runtime";
import { UnderConstruction } from "@/components/under-construction";
import { SITE_UNDER_CONSTRUCTION } from "@/config/site-mode";
import {
  generateOrganizationSchema,
  generateWebSiteSchema,
  generatePersonSchema,
} from "@/lib/seo/structured-data";

const fontSans = Plus_Jakarta_Sans({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
});

const siteName = SEO_CONFIG.siteName;
const siteUrl = SEO_CONFIG.siteUrl;

const constructionDescription =
  "Standard Land Development is rebuilding its website. Please check back soon.";

const defaultTitle = "New Homes in LaBelle & Lehigh Acres, FL";
const defaultDescription =
  "Land developer and home builder in LaBelle, Florida. New concrete block homes in LaBelle and Lehigh Acres. Compare floor plans and prices.";

export const metadata: Metadata = SITE_UNDER_CONSTRUCTION
  ? {
      metadataBase: new URL(siteUrl),
      title: {
        default: `Website Under Construction | ${siteName}`,
        template: `%s | ${siteName}`,
      },
      description: constructionDescription,
      robots: {
        index: false,
        follow: false,
        googleBot: { index: false, follow: false },
      },
      icons: {
        icon: [
          { url: "/favicon/SLD16X16.png", sizes: "16x16", type: "image/png" },
          { url: "/favicon/SLD16X16.svg", type: "image/svg+xml" },
        ],
        apple: [{ url: "/favicon/SLD16X16.svg", type: "image/svg+xml" }],
      },
      openGraph: {
        type: "website",
        locale: "en_US",
        url: siteUrl,
        siteName: siteName,
        title: `Website Under Construction | ${siteName}`,
        description: constructionDescription,
      },
      other: {
        "theme-color": "#090040",
      },
    }
  : {
      metadataBase: new URL(siteUrl),
      title: {
        default: `${defaultTitle} | ${siteName}`,
        template: `%s | ${siteName}`,
      },
      description: defaultDescription,
      authors: [{ name: "Standard Land Development" }],
      creator: "Standard Land Development",
      publisher: "Standard Land Development",
      formatDetection: {
        email: false,
        address: false,
        telephone: false,
      },
      icons: {
        icon: [
          { url: "/favicon/SLD16X16.png", sizes: "16x16", type: "image/png" },
          { url: "/favicon/SLD16X16.svg", type: "image/svg+xml" },
        ],
        apple: [{ url: "/favicon/SLD16X16.svg", type: "image/svg+xml" }],
      },
      appleWebApp: {
        capable: true,
        statusBarStyle: "default",
        title: siteName,
      },
      openGraph: {
        type: "website",
        locale: "en_US",
        url: siteUrl,
        siteName: siteName,
        title: `${defaultTitle} | ${siteName}`,
        description: defaultDescription,
        images: [
          {
            url: `${siteUrl}/og-image.jpg`,
            width: 1200,
            height: 630,
            alt: "Aerial view of the Caloosahatchee River in LaBelle, Florida",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: `${defaultTitle} | ${siteName}`,
        description: defaultDescription,
        images: [`${siteUrl}/og-image.jpg`],
      },
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-video-preview": -1,
          "max-image-preview": "large",
          "max-snippet": -1,
        },
      },
      verification: {
        google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION,
      },
      other: {
        "facebook-domain-verification": "52y0vaxl4stj4h9bpzby361n3bo68f",
        "msapplication-TileColor": "#090040",
        "theme-color": "#090040",
      },
    };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  if (SITE_UNDER_CONSTRUCTION) {
    // Ignore route children entirely — no contact, models, blog, or schema can leak.
    return (
      <html lang="en" suppressHydrationWarning>
        <body
          className={`${fontSans.variable} ${geistMono.variable} ${playfair.variable} font-sans antialiased min-h-screen touch-manipulation bg-[#090040]`}
          suppressHydrationWarning
        >
          <UnderConstruction />
        </body>
      </html>
    );
  }

  const globalSchemas = [
    generateOrganizationSchema(),
    generateWebSiteSchema(),
    generatePersonSchema(),
  ];

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${fontSans.variable} ${geistMono.variable} ${playfair.variable} font-sans antialiased min-h-screen touch-manipulation bg-background`}
        suppressHydrationWarning
      >
        <ConsentRuntime />
        <JsonLd data={globalSchemas} />
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="flex-1 min-h-0">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
