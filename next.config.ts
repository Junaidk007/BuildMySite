import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static, frontend-only configuration ready for Vercel deployment.
  images: {
    formats: ["image/avif", "image/webp"],
  },
  experimental: {
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
};

export default nextConfig;
