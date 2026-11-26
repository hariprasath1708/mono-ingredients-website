import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/company";

// Required for `output: "export"` (GitHub Pages static hosting).
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/products",
    "/featured-ingredients",
    "/careers",
    "/contact",
  ];
  const lastModified = new Date();

  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
