/**
 * Featured ingredient families on /featured-ingredients (excluding Gums,
 * which has its own dedicated interactive experience on /products).
 * Soft sourcing copy only — grades and certificates are confirmed during enquiry.
 */

export type FeaturedVisualStateId = string;

export interface FeaturedVisualState {
  id: FeaturedVisualStateId;
  label: string;
  description: string;
  image: string;
  /** object-position hint for balanced framing */
  objectPosition?: string;
  /** Particle cue for the cinematic stage */
  particleCue?: "powder" | "ambient" | "gold";
}

export interface FeaturedSpecRow {
  label: string;
  value: string;
}

export interface FeaturedPropertyCard {
  title: string;
  description: string;
}

export interface FeaturedIngredient {
  id: string;
  name: string;
  shortName: string;
  tagline: string;
  summary: string;
  source: string;
  properties: string[];
  propertyCards: FeaturedPropertyCard[];
  applications: { id: string; label: string }[];
  useCases: string[];
  typicalSpecs: FeaturedSpecRow[];
  /** Card / selector thumbnail used on the Home featured grid */
  thumbnail: string;
  /** Large cinematic category image for the featured-ingredients showcase */
  showcaseImage: string;
  /** Layout accent so each category does not reuse the same composition */
  presentation: "crystalline" | "dairy" | "botanical" | "cocoa" | "fibre";
  visuals: FeaturedVisualState[];
  exampleProducts: string[];
}

/**
 * Interactive featured experience — cinematic visuals + soft sourcing details.
 * Numeric grades, certifications and fixed lab values are confirmed during enquiry.
 */
export const featuredIngredients: FeaturedIngredient[] = [
  {
    id: "amino-acids",
    name: "Amino Acids & Sports Nutrition",
    shortName: "Amino Acids",
    tagline: "Nutrition · Formulation · Performance",
    summary:
      "Amino acids and sports nutrition ingredients explored for nutritional formulations, dietary supplements and suitable specialised applications.",
    source:
      "Amino acid and sports nutrition supply channels — grade confirmed during enquiry",
    properties: [
      "Formulation support",
      "Nutritional applications",
      "Sports nutrition use",
      "Grade flexibility",
    ],
    propertyCards: [
      {
        title: "Formulation support",
        description:
          "Selected amino acids and related ingredients are explored for nutritional and specialised formulation requirements.",
      },
      {
        title: "Nutritional applications",
        description:
          "Suitable for dietary supplement and nutrition conversations where grade clarity matters.",
      },
      {
        title: "Sports nutrition",
        description:
          "Includes ingredients commonly discussed for sports and performance nutrition concepts.",
      },
      {
        title: "Enquiry-led grades",
        description:
          "Appearance, assay and documentation expectations are confirmed against individual requirements.",
      },
    ],
    applications: [
      { id: "nutraceutical", label: "Nutraceutical" },
      { id: "sports", label: "Sports Nutrition" },
      { id: "pharmaceutical", label: "Pharmaceutical" },
      { id: "food", label: "Food & Beverage" },
    ],
    useCases: [
      "Dietary supplements",
      "Sports nutrition concepts",
      "Nutritional powders",
      "Specialised formulations",
      "Capsule & tablet concepts",
      "Ready-to-mix systems",
    ],
    typicalSpecs: [
      { label: "Category", value: "Amino acids & sports nutrition" },
      { label: "Appearance", value: "As per grade" },
      { label: "Assay / composition", value: "As per grade" },
      { label: "Particle size", value: "Confirmed during enquiry" },
      { label: "Documentation", value: "Confirmed during enquiry" },
    ],
    thumbnail: "/images/featured/amino-acids/showcase.jpg",
    showcaseImage: "/images/featured/amino-acids/showcase.jpg",
    presentation: "crystalline",
    visuals: [
      {
        id: "powder",
        label: "Powder Form",
        description:
          "Illustrative crystalline powder presentation for amino acid and sports nutrition sourcing conversations.",
        image: "/images/featured/amino-acids/powder.jpg",
        objectPosition: "center 58%",
        particleCue: "powder",
      },
      {
        id: "tablet",
        label: "Tablet Concepts",
        description:
          "Finished-form tablet presentation used in supplement and specialised formulation conversations.",
        image: "/images/featured/amino-acids/tablet.jpg",
        objectPosition: "center 55%",
        particleCue: "ambient",
      },
      {
        id: "studio",
        label: "Studio Powder",
        description:
          "Studio powder composition highlighting texture and handling character for premium B2B reviews.",
        image: "/images/featured/amino-acids/studio.jpg",
        objectPosition: "center 50%",
        particleCue: "gold",
      },
    ],
    exampleProducts: [
      "L-Leucine",
      "Creatine Monohydrate",
      "Beta-Alanine",
      "BCAAs",
      "L-Arginine",
    ],
  },
  {
    id: "proteins-dairy",
    name: "Proteins & Dairy Ingredients",
    shortName: "Proteins & Dairy",
    tagline: "Protein · Dairy · Nutrition",
    summary:
      "Protein and dairy ingredients for nutritional products, food formulations and specialised applications.",
    source:
      "Plant and dairy protein supply channels — grade confirmed during enquiry",
    properties: [
      "Protein contribution",
      "Dairy functionality",
      "Nutrition systems",
      "Process flexibility",
    ],
    propertyCards: [
      {
        title: "Protein contribution",
        description:
          "Plant and dairy proteins explored for nutritional products where protein content and grade matter.",
      },
      {
        title: "Dairy functionality",
        description:
          "Dairy-derived ingredients discussed for food and specialised formulation requirements.",
      },
      {
        title: "Nutrition systems",
        description:
          "Suitable for beverages, powders and related nutritional concepts when graded appropriately.",
      },
      {
        title: "Process alignment",
        description:
          "Solubility, purity and packaging expectations are clarified during enquiry.",
      },
    ],
    applications: [
      { id: "nutrition", label: "Nutrition" },
      { id: "food", label: "Food & Beverage" },
      { id: "nutraceutical", label: "Nutraceutical" },
      { id: "dairy", label: "Dairy Systems" },
    ],
    useCases: [
      "Protein beverages",
      "Nutrition powders",
      "Dairy alternatives",
      "Bakery & confectionery",
      "Sports nutrition",
      "Specialised foods",
    ],
    typicalSpecs: [
      { label: "Category", value: "Proteins & dairy ingredients" },
      { label: "Appearance", value: "As per grade" },
      { label: "Protein / composition", value: "As per grade" },
      { label: "Solubility", value: "Confirmed during enquiry" },
      { label: "Documentation", value: "Confirmed during enquiry" },
    ],
    thumbnail: "/images/featured/proteins-dairy/showcase.jpg",
    showcaseImage: "/images/featured/proteins-dairy/showcase.jpg",
    presentation: "dairy",
    visuals: [
      {
        id: "powder",
        label: "Powder Form",
        description:
          "Illustrative protein powder pour for nutritional and food sourcing conversations.",
        image: "/images/featured/proteins-dairy/powder.jpg",
        objectPosition: "center 58%",
        particleCue: "powder",
      },
      {
        id: "dairy",
        label: "Dairy & Plant Protein",
        description:
          "Dairy beverage and plant-protein context — soybeans and liquid protein systems under studio light.",
        image: "/images/featured/proteins-dairy/dairy.jpg",
        objectPosition: "center 52%",
        particleCue: "ambient",
      },
      {
        id: "studio",
        label: "Studio Composition",
        description:
          "Premium ingredient composition featuring protein powder textures and complementary botanicals.",
        image: "/images/featured/proteins-dairy/studio.jpg",
        objectPosition: "center 50%",
        particleCue: "gold",
      },
    ],
    exampleProducts: [
      "Whey Protein Concentrate",
      "Whey Protein Isolate",
      "Pea Protein Peptide",
      "Micellar Casein",
      "Lactose",
    ],
  },
  {
    id: "botanical-extracts",
    name: "Botanical Extracts",
    shortName: "Botanicals",
    tagline: "Plant-derived · Extract · Wellness",
    summary:
      "Plant-derived extracts for suitable food, beverage and nutraceutical formulations.",
    source:
      "Botanical extract supply channels — botanical identity and grade confirmed during enquiry",
    properties: [
      "Plant-derived origin",
      "Extract formats",
      "Formulation versatility",
      "Documentation focus",
    ],
    propertyCards: [
      {
        title: "Plant-derived origin",
        description:
          "Extracts discussed for food, beverage and nutraceutical concepts rooted in botanical sources.",
      },
      {
        title: "Extract formats",
        description:
          "Powder and related extract presentations explored according to application needs.",
      },
      {
        title: "Formulation versatility",
        description:
          "Selected botanicals are considered for beverages, supplements and related systems.",
      },
      {
        title: "Identity & grade",
        description:
          "Botanical identity, assay expectations and documents are confirmed during enquiry.",
      },
    ],
    applications: [
      { id: "nutraceutical", label: "Nutraceutical" },
      { id: "food", label: "Food & Beverage" },
      { id: "wellness", label: "Wellness" },
      { id: "pharmaceutical", label: "Pharmaceutical" },
    ],
    useCases: [
      "Dietary supplements",
      "Functional beverages",
      "Herbal concepts",
      "Nutraceutical blends",
      "Food fortification",
      "Wellness formulations",
    ],
    typicalSpecs: [
      { label: "Category", value: "Botanical extracts" },
      { label: "Form", value: "As per grade" },
      { label: "Botanical identity", value: "Confirmed during enquiry" },
      { label: "Assay / markers", value: "As per grade" },
      { label: "Documentation", value: "Confirmed during enquiry" },
    ],
    thumbnail: "/images/featured/botanical-extracts/showcase.jpg",
    showcaseImage: "/images/featured/botanical-extracts/showcase.jpg",
    presentation: "botanical",
    visuals: [
      {
        id: "extract",
        label: "Extract Form",
        description:
          "Illustrative botanical extract powder for plant-derived sourcing conversations.",
        image: "/images/featured/botanical-extracts/extract.jpg",
        objectPosition: "center 58%",
        particleCue: "powder",
      },
      {
        id: "leaf",
        label: "Botanical Leaf",
        description:
          "Leaf and powder composition emphasising plant origin for extract identity discussions.",
        image: "/images/featured/botanical-extracts/leaf.jpg",
        objectPosition: "center 42%",
        particleCue: "gold",
      },
      {
        id: "softgel",
        label: "Softgel Concepts",
        description:
          "Softgel presentation for wellness and nutraceutical finished-form conversations.",
        image: "/images/featured/botanical-extracts/softgel.jpg",
        objectPosition: "center 52%",
        particleCue: "ambient",
      },
    ],
    exampleProducts: [
      "Green Tea Extract",
      "Milk Thistle Extract",
      "Pomegranate Extract",
      "Grape Seed Extract",
      "Aronia Extract",
    ],
  },
  {
    id: "cocoa-food",
    name: "Cocoa & Food Ingredients",
    shortName: "Cocoa & Food",
    tagline: "Cocoa · Flavour · Food systems",
    summary:
      "Cocoa powders and food ingredients for formulation, processing and finished-product requirements.",
    source:
      "Cocoa and food ingredient supply channels — grade confirmed during enquiry",
    properties: [
      "Cocoa character",
      "Food formulation",
      "Colour & flavour",
      "Process fit",
    ],
    propertyCards: [
      {
        title: "Cocoa character",
        description:
          "Natural and alkalised cocoa powders explored for food and confectionery requirements.",
      },
      {
        title: "Food formulation",
        description:
          "Used in conversations around beverages, bakery, desserts and related food systems.",
      },
      {
        title: "Colour & flavour",
        description:
          "Grade selection influences colour depth and flavour profile in finished concepts.",
      },
      {
        title: "Process fit",
        description:
          "Fat content, fineness and documentation needs are clarified during enquiry.",
      },
    ],
    applications: [
      { id: "food", label: "Food & Beverage" },
      { id: "confectionery", label: "Confectionery" },
      { id: "bakery", label: "Bakery" },
      { id: "dairy", label: "Dairy & Desserts" },
    ],
    useCases: [
      "Chocolate beverages",
      "Bakery fillings",
      "Confectionery",
      "Ice cream & desserts",
      "Dairy systems",
      "Compound coatings",
    ],
    typicalSpecs: [
      { label: "Category", value: "Cocoa & food ingredients" },
      { label: "Type", value: "Natural / alkalised — as per enquiry" },
      { label: "Appearance", value: "As per grade" },
      { label: "Fat / fineness", value: "Confirmed during enquiry" },
      { label: "Documentation", value: "Confirmed during enquiry" },
    ],
    thumbnail: "/images/featured/cocoa-food/showcase.jpg",
    showcaseImage: "/images/featured/cocoa-food/showcase.jpg",
    presentation: "cocoa",
    visuals: [
      {
        id: "powder",
        label: "Powder Form",
        description:
          "Illustrative cocoa powder presentation for food ingredient sourcing.",
        image: "/images/featured/cocoa-food/powder.jpg",
        objectPosition: "center 58%",
        particleCue: "powder",
      },
      {
        id: "composition",
        label: "Cocoa Composition",
        description:
          "Wooden bowl cocoa mound from the premium ingredient still — colour and texture reference.",
        image: "/images/featured/cocoa-food/composition.jpg",
        objectPosition: "center 50%",
        particleCue: "ambient",
      },
      {
        id: "studio",
        label: "Studio Splash",
        description:
          "Dynamic cocoa powder motion under studio light for food-system conversations.",
        image: "/images/featured/cocoa-food/studio.jpg",
        objectPosition: "center 48%",
        particleCue: "gold",
      },
    ],
    exampleProducts: ["Natural Cocoa Powder", "Alkalised Cocoa Powder"],
  },
  {
    id: "fibres-carbohydrates",
    name: "Fibres & Functional Carbohydrates",
    shortName: "Fibres",
    tagline: "Fibre · Texture · Functionality",
    summary:
      "Dietary fibres and functional carbohydrates for food-processing and formulation needs.",
    source:
      "Dietary fibre and carbohydrate supply channels — grade confirmed during enquiry",
    properties: [
      "Fibre contribution",
      "Texture support",
      "Process functionality",
      "Formulation range",
    ],
    propertyCards: [
      {
        title: "Fibre contribution",
        description:
          "Dietary fibres explored for food systems seeking fibre enrichment or related claims — grade dependent.",
      },
      {
        title: "Texture support",
        description:
          "Selected fibres and carbohydrates can support mouthfeel and structure in suitable applications.",
      },
      {
        title: "Process functionality",
        description:
          "Discussed for processing needs where water binding or bulk contribution may be relevant.",
      },
      {
        title: "Formulation range",
        description:
          "From plant fibres to functional carbohydrates — options are matched during enquiry.",
      },
    ],
    applications: [
      { id: "food", label: "Food & Beverage" },
      { id: "bakery", label: "Bakery" },
      { id: "nutrition", label: "Nutrition" },
      { id: "dairy", label: "Dairy Systems" },
    ],
    useCases: [
      "Bakery products",
      "Fibre enrichment",
      "Beverages",
      "Dairy systems",
      "Processed foods",
      "Nutrition concepts",
    ],
    typicalSpecs: [
      { label: "Category", value: "Fibres & functional carbohydrates" },
      { label: "Appearance", value: "As per grade" },
      { label: "Fibre / composition", value: "As per grade" },
      { label: "Particle size", value: "Confirmed during enquiry" },
      { label: "Documentation", value: "Confirmed during enquiry" },
    ],
    thumbnail: "/images/featured/fibres-carbohydrates/showcase.jpg",
    showcaseImage: "/images/featured/fibres-carbohydrates/showcase.jpg",
    presentation: "fibre",
    visuals: [
      {
        id: "powder",
        label: "Powder Form",
        description:
          "Illustrative fibre and carbohydrate powder presentation for sourcing conversations.",
        image: "/images/featured/fibres-carbohydrates/powder.jpg",
        objectPosition: "center 58%",
        particleCue: "powder",
      },
      {
        id: "grain",
        label: "Grain & Fibre",
        description:
          "Golden grain accents highlighting plant-derived fibre and carbohydrate character.",
        image: "/images/featured/fibres-carbohydrates/grain.jpg",
        objectPosition: "center 48%",
        particleCue: "gold",
      },
      {
        id: "studio",
        label: "Studio Composition",
        description:
          "Studio composition with grains and powder for texture and process discussions.",
        image: "/images/featured/fibres-carbohydrates/studio.jpg",
        objectPosition: "center 50%",
        particleCue: "ambient",
      },
    ],
    exampleProducts: [
      "Inulin",
      "Oat Fibre",
      "Citrus Fibre",
      "Maltodextrin",
      "Fructooligosaccharides",
    ],
  },
];

export const featuredIngredientIds = new Set(
  featuredIngredients.map((item) => item.id),
);

export function getFeaturedIngredient(id: string | null | undefined) {
  if (!id) return featuredIngredients[0];
  return (
    featuredIngredients.find((item) => item.id === id) ?? featuredIngredients[0]
  );
}
