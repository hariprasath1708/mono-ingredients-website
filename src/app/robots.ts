import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/company";

// Required for `output: "export"` (GitHub Pages static hosting).
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
