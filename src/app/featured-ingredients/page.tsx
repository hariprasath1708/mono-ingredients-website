import type { Metadata } from "next";
import { Suspense } from "react";
import { FeaturedIngredientsShowcase } from "@/components/featured/FeaturedIngredientsShowcase";

export const metadata: Metadata = {
  title: "Featured Ingredients",
  description:
    "Explore Mono Ingredients' featured ingredient families — amino acids, proteins & dairy, botanical extracts, cocoa and fibres — with interactive visuals and enquiry-led specifications.",
  openGraph: {
    title: "Featured Ingredients | Mono Ingredients",
    description:
      "Interactive showcase of featured ingredient families from Mono Ingredients' sourcing portfolio.",
  },
};

function FeaturedIngredientsFallback() {
  return (
    <div className="bg-[#102B1C] py-24">
      <div className="container-site">
        <p className="font-serif text-3xl text-[#F5F0E8]">
          Loading featured ingredients…
        </p>
      </div>
    </div>
  );
}

export default function FeaturedIngredientsPage() {
  return (
    <Suspense fallback={<FeaturedIngredientsFallback />}>
      <FeaturedIngredientsShowcase />
    </Suspense>
  );
}
