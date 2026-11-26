/**
 * Full-object hit areas for Home hero ingredients.
 * Percent boxes are relative to the hero section and track
 * object-cover crops on hero-showcase-desktop.jpg / hero-showcase-mobile.jpg.
 *
 * Visual mapping (six distinct objects in the hero still):
 * - Amino Acids / Creatine → bright white creatine mound (center foreground)
 * - Proteins & Dairy → whey protein glass jar (mid-back)
 * - Botanical Extracts → green powder bowl (far right)
 * - Cocoa & Food → brown wooden cocoa bowl (right mid)
 * - Gums → translucent hydrocolloid pearls → /products#gums-experience
 * - Fibres & Carbohydrates → beige ceramic powder bowl (left of jar, behind creatine)
 */

export interface HeroHotspotBox {
  left: string;
  top: string;
  width: string;
  height: string;
  /** Object-shaped radius (not a small circular pin) */
  radius?: string;
}

export interface HeroIngredientHotspot {
  id: string;
  label: string;
  description: string;
  href: string;
  desktop: HeroHotspotBox;
  tablet: HeroHotspotBox;
  mobile: HeroHotspotBox;
}

export const heroIngredientHotspots: HeroIngredientHotspot[] = [
  {
    id: "fibres-carbohydrates",
    label: "Fibres & Carbohydrates",
    description: "Open featured fibres and carbohydrates showcase",
    href: "/featured-ingredients?item=fibres-carbohydrates",
    desktop: {
      left: "43.5%",
      top: "40%",
      width: "9%",
      height: "15%",
      radius: "48%",
    },
    tablet: {
      left: "39%",
      top: "42%",
      width: "11%",
      height: "14%",
      radius: "48%",
    },
    mobile: {
      left: "10%",
      top: "56%",
      width: "24%",
      height: "12%",
      radius: "48%",
    },
  },
  {
    id: "amino-acids",
    label: "Amino Acids / Creatine",
    description: "Open featured amino acids showcase",
    href: "/featured-ingredients?item=amino-acids",
    desktop: {
      left: "49%",
      top: "55%",
      width: "14%",
      height: "27%",
      radius: "42% 38% 48% 46%",
    },
    tablet: {
      left: "44%",
      top: "56%",
      width: "18%",
      height: "24%",
      radius: "42% 38% 48% 46%",
    },
    mobile: {
      left: "28%",
      top: "66%",
      width: "34%",
      height: "16%",
      radius: "42% 40% 48% 46%",
    },
  },
  {
    id: "cocoa-food",
    label: "Cocoa & Food",
    description: "Open featured cocoa and food showcase",
    href: "/featured-ingredients?item=cocoa-food",
    desktop: {
      left: "69%",
      top: "34%",
      width: "18%",
      height: "26%",
      radius: "44% 40% 50% 48%",
    },
    tablet: {
      left: "66%",
      top: "38%",
      width: "20%",
      height: "24%",
      radius: "44% 40% 50% 48%",
    },
    mobile: {
      left: "58%",
      top: "52%",
      width: "34%",
      height: "16%",
      radius: "42% 40% 48% 48%",
    },
  },
  {
    id: "proteins-dairy",
    label: "Proteins & Dairy",
    description: "Open featured proteins and dairy showcase",
    href: "/featured-ingredients?item=proteins-dairy",
    desktop: {
      left: "56%",
      top: "26%",
      width: "12%",
      height: "36%",
      radius: "46% 46% 28% 28%",
    },
    tablet: {
      left: "52%",
      top: "30%",
      width: "14%",
      height: "32%",
      radius: "46% 46% 28% 28%",
    },
    mobile: {
      left: "46%",
      top: "48%",
      width: "28%",
      height: "18%",
      radius: "40% 40% 32% 32%",
    },
  },
  {
    id: "gums",
    label: "Gums",
    description: "Open gums interactive experience on Products",
    href: "/products#gums-experience",
    desktop: {
      left: "62%",
      top: "72%",
      width: "16%",
      height: "16%",
      radius: "48%",
    },
    tablet: {
      left: "58%",
      top: "72%",
      width: "18%",
      height: "14%",
      radius: "48%",
    },
    mobile: {
      left: "50%",
      top: "76%",
      width: "30%",
      height: "11%",
      radius: "48%",
    },
  },
  {
    id: "botanical-extracts",
    label: "Botanical Extracts",
    description: "Open featured botanical extracts showcase",
    href: "/featured-ingredients?item=botanical-extracts",
    desktop: {
      left: "79%",
      top: "54%",
      width: "12%",
      height: "18%",
      radius: "48%",
    },
    tablet: {
      left: "76%",
      top: "56%",
      width: "14%",
      height: "16%",
      radius: "48%",
    },
    mobile: {
      left: "72%",
      top: "64%",
      width: "24%",
      height: "12%",
      radius: "48%",
    },
  },
];
