import dynamic from "next/dynamic";
import { AboutIntroSection } from "@/components/home/AboutIntroSection";
import { CapabilitiesSection } from "@/components/home/CapabilitiesSection";
import { FeaturedProductsSection } from "@/components/home/FeaturedProductsSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { HeroSection } from "@/components/home/HeroSection";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { WhyMonoSection } from "@/components/home/WhyMonoSection";
import { siteConfig } from "@/data/company";
import type { Metadata } from "next";

const ProcessSection = dynamic(
  () =>
    import("@/components/home/ProcessSection").then((m) => m.ProcessSection),
  { ssr: true },
);

export const metadata: Metadata = {
  title: {
    absolute: siteConfig.defaultTitle,
  },
  description: siteConfig.defaultDescription,
  openGraph: {
    title: siteConfig.defaultTitle,
    description: siteConfig.defaultDescription,
    url: siteConfig.url,
    images: [{ url: siteConfig.ogImage }],
  },
};

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <CapabilitiesSection />
      <IndustriesSection />
      <AboutIntroSection />
      <FeaturedProductsSection />
      <WhyMonoSection />
      <ProcessSection />
      <FinalCtaSection />
    </main>
  );
}
