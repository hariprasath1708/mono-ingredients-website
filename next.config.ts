import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // GitHub Pages static hosting (custom domain at site root — no basePath).
  output: "export",
  // Emit about/index.html so /about/ works on GitHub Pages (direct load / refresh).
  trailingSlash: true,
  images: {
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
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
