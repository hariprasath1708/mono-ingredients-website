import type { Metadata } from "next";
import { ProductCatalogue } from "@/components/products/ProductCatalogue";

export const metadata: Metadata = {
  title: "Our Products",
  description:
    "Browse Mono Ingredients' portfolio across amino acids, proteins, botanical extracts, cocoa, gums, fibres, excipients, sweeteners and speciality ingredients.",
  openGraph: {
    title: "Our Products | Mono Ingredients",
    description:
      "Explore ingredient categories and product examples from Mono Ingredients' sourcing portfolio.",
  },
};

export default function ProductsPage() {
  return <ProductCatalogue />;
}
