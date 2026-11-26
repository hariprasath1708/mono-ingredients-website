import type { Metadata } from "next";
import { CareersContent } from "@/components/careers/CareersContent";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Explore career opportunities with Mono Ingredients Private Limited. Share your profile for future roles in a growing ingredient sourcing business.",
  openGraph: {
    title: "Careers | Mono Ingredients",
    description:
      "Build your future with Mono Ingredients — a growing ingredient sourcing business.",
  },
};

export default function CareersPage() {
  return <CareersContent />;
}
