import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { CustomCursor } from "@/components/CustomCursor";
import "./globals.css";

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

const siteDescription =
  "We help small businesses build a professional online presence through affordable websites, custom digital solutions and reliable ongoing support.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Build My Site | Affordable Websites for Small Businesses",
  description: siteDescription,
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/icon.svg",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Build My Site | Affordable Websites for Small Businesses",
    description: siteDescription,
    siteName: "Build My Site",
  },
  twitter: {
    card: "summary_large_image",
    title: "Build My Site | Affordable Websites for Small Businesses",
    description: siteDescription,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Build My Site",
  description: siteDescription,
  url: siteUrl,
  telephone: "+917880731177",
  sameAs: ["https://www.instagram.com/build_mysitein123/"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Website Packages",
    itemListElement: [
      {
        "@type": "Offer",
        name: "Your Online Presence",
        description:
          "Up to 5 pages (Home, About, Services, Gallery, Contact), business introduction and services, WhatsApp integration, contact details, mobile responsive, basic SEO, and 3 revision rounds.",
        price: "2999",
        priceCurrency: "INR",
      },
      {
        "@type": "Offer",
        name: "E-Commerce Website",
        description:
          "Up to 7 pages, e-commerce, WhatsApp integration, booking / enquiry functionality, mobile responsive, SEO, and 5 revision rounds.",
        price: "5999",
        priceCurrency: "INR",
      },
    ],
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
      <body className="min-h-screen bg-[#F5F5F5] text-[#0A0A0A] font-sans antialiased selection:bg-[#0A0A0A] selection:text-[#FFFFFF]">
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
