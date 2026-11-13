import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  // Anciennes adresses du site, remplacées lors de la fusion avec ags_website.
  async redirects() {
    return [
      { source: "/entreprise", destination: "/a-propos", permanent: true },
      { source: "/galerie", destination: "/realisations", permanent: true },
    ]
  },
  experimental: {
    serverActions: {
      bodySizeLimit: "6mb",
    },
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
