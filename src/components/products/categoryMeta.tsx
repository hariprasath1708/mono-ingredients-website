import type { LucideIcon } from "lucide-react";
import {
  Candy,
  Coffee,
  Droplets,
  FlaskConical,
  LayoutGrid,
  Leaf,
  Milk,
  Pill,
  Sparkles,
  Wheat,
} from "lucide-react";
import type { ProductCategoryId } from "@/types";

/** Prefer cinematic photography over abstract category placeholders. */
export const categoryVisuals: Record<ProductCategoryId, string> = {
  "amino-acids": "/images/featured/amino-acids/showcase.jpg",
  "proteins-dairy": "/images/featured/proteins-dairy/showcase.jpg",
  "botanical-extracts": "/images/featured/botanical-extracts/showcase.jpg",
  "cocoa-food": "/images/featured/cocoa-food/showcase.jpg",
  gums: "/images/gums/guar-raw.jpg",
  "fibres-carbohydrates": "/images/featured/fibres-carbohydrates/showcase.jpg",
  excipients: "/images/industries/pharma.jpg",
  "sweeteners-starches":
    "/images/featured/fibres-carbohydrates/maltodextrin-powder.jpg",
  specialty: "/images/hero-ingredient-visual.webp",
};

/** Categories using AI showcase stills — prefer contain so ingredients stay fully visible. */
export const featuredShowcaseCategoryIds = new Set<ProductCategoryId>([
  "amino-acids",
  "proteins-dairy",
  "botanical-extracts",
  "cocoa-food",
  "fibres-carbohydrates",
]);

export const categoryIcons: Record<"all" | ProductCategoryId, LucideIcon> = {
  all: LayoutGrid,
  "amino-acids": FlaskConical,
  "proteins-dairy": Milk,
  "botanical-extracts": Leaf,
  "cocoa-food": Coffee,
  gums: Droplets,
  "fibres-carbohydrates": Wheat,
  excipients: Pill,
  "sweeteners-starches": Candy,
  specialty: Sparkles,
};
