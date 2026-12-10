import rawSiteData from "@/data.json";
import type { BentoAccent } from "@/components/BentoCard";
import type { StepAccent } from "@/components/StepCard";

export type ServiceIconKey =
  | "globe"
  | "whatsapp"
  | "smartphone"
  | "search"
  | "calendar-check"
  | "shopping-bag"
  | "layers"
  | "film"
  | "camera"
  | "mouse-pointer-click";

export interface SiteData {
  brand: {
    name: string;
    tagline: string;
    copyright: string;
    whatsappDisplay: string;
    telephone: string;
    instagramHandle: string;
    instagramUrl: string;
    seo: {
      title: string;
      description: string;
      ogImage: string;
      keywords: string[];
    };
  };
  navigation: {
    ctaLabel: string;
    links: { label: string; href: string }[];
  };
  hero: {
    eyebrow: string;
    headlineLead: string;
    headlineHighlight: string;
    subtext: string;
    primaryCta: string;
    secondaryCta: string;
    badgeText: string;
    whatsappMessage: string;
  };
  marquee: {
    items: string[];
  };
  services: {
    eyebrow: string;
    heading: string;
    items: {
      id: string;
      title: string;
      description: string;
      icon: ServiceIconKey;
      accent: BentoAccent;
      colSpan: 1 | 2;
    }[];
  };
  pricing: {
    eyebrow: string;
    heading: string;
    filterNote: string;
    ctaLabel: string;
    tabs: { id: "all" | "business" | "store"; label: string }[];
    packages: {
      id: "business" | "store";
      name: string;
      price: string;
      numericPrice: string;
      currency: string;
      paymentType: string;
      tag?: string;
      featured: boolean;
      schemaDescription: string;
      features: string[];
    }[];
  };
  howItWorks: {
    eyebrow: string;
    heading: string;
    steps: {
      stepNumber: string;
      title: string;
      description: string;
      accent: StepAccent;
    }[];
  };
  builtToSell: {
    eyebrow: string;
    heading: string;
    items: {
      id: string;
      title: string;
      description: string;
      icon: ServiceIconKey;
      accent: BentoAccent;
      colSpan: 1 | 2;
    }[];
  };
  samples: {
    eyebrow: string;
    heading: string;
    ctaLabel: string;
    items: {
      id: string;
      title: string;
      descriptor: string;
      url: string;
      imageSrc: string;
      imageAlt: string;
    }[];
  };
  team: {
    eyebrow: string;
    heading: string;
    members: {
      id: string;
      name: string;
      initials: string;
      role: string;
      avatarTone: "violet" | "coral" | "lime";
      imageSrc: string;
      imageAlt: string;
      imagePosition?: string;
      instagramUrl: string;
      linkedinUrl: string;
    }[];
  };
  enquiry: {
    eyebrow: string;
    heading: string;
    subtext: string;
    whatsappCta: string;
    whatsappMessage: string;
    floatingWhatsAppMessage: string;
    packageOptions: string[];
  };
  footer: {
    wordmark: string;
    whatsappMessage: string;
  };
}

export const siteData = rawSiteData as SiteData;
