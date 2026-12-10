import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { CustomCursor } from "@/components/CustomCursor";
import { siteData } from "@/lib/data";
import "./globals.css";

config.autoAddCss = false;

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://buildmysite.vercel.app"
).replace(/\/$/, "");

const { brand, pricing } = siteData;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: brand.seo.title,
  description: brand.seo.description,
  keywords: brand.seo.keywords,
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/icon.svg",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: brand.seo.title,
    description: brand.seo.description,
    siteName: brand.name,
    images: [
      {
        url: brand.seo.ogImage,
        width: 1200,
        height: 630,
        alt: brand.seo.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: brand.seo.title,
    description: brand.seo.description,
    images: [brand.seo.ogImage],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: brand.name,
  description: brand.seo.description,
  url: siteUrl,
  telephone: brand.telephone,
  sameAs: [brand.instagramUrl],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Website Packages",
    itemListElement: pricing.packages.map((pkg) => ({
      "@type": "Offer",
      name: pkg.name,
      description: pkg.schemaDescription,
      price: pkg.numericPrice,
      priceCurrency: pkg.currency,
    })),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable}`}
    >
      <body className="min-h-screen bg-dot-light text-[#0A0A0A] font-sans antialiased selection:bg-[#E2FF00] selection:text-[#0A0A0A]">
        <CustomCursor />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
