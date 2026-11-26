import type { Metadata } from "next";
import { AboutContent } from "@/components/about/AboutContent";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Mono Ingredients Private Limited — a global ingredient sourcing, import and distribution partner for pharmaceutical, food and nutraceutical businesses.",
  openGraph: {
    title: "About Us | Mono Ingredients",
    description:
      "Learn about Mono Ingredients Private Limited — global ingredient sourcing, import and distribution.",
  },
};

export default function AboutPage() {
  return <AboutContent />;
}
