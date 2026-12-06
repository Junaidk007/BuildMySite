import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "https://buildmysite.vercel.app"
  ).replace(/\/$/, "");

  return [
    {
      url: baseUrl,
      lastModified: new Date("2026-12-06"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
