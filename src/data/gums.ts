export type GumVisualState = "raw" | "powder" | "mixed";

export type GumApplicationId =
  | "food-beverage"
  | "pharmaceutical"
  | "nutraceutical"
  | "personal-care";

export interface GumStateVisual {
  id: GumVisualState;
  label: string;
  description: string;
  image: string;
}

export interface GumSpecRow {
  label: string;
  value: string;
}

export interface GumPropertyCard {
  title: string;
  description: string;
}

export interface GumDetails {
  /** Short functional tagline shown on selector cards */
  tagline: string;
  /** Botanical / process source shown in the left column */
  source: string;
  /** Soft typical-spec rows — grade-dependent; no invented certifications */
  typicalSpecs: GumSpecRow[];
  /** Sector applications for the left column */
  applications: { id: GumApplicationId; label: string }[];
  /** Concise functional property labels */
  properties: string[];
  /** Property cards for the full-width section */
  propertyCards: GumPropertyCard[];
  /** Specific food & beverage use cases for the applications grid */
  foodApplications: string[];
}

export interface GumIngredient {
  id: string;
  name: string;
  summary: string;
  details: GumDetails;
  states: Record<GumVisualState, GumStateVisual>;
}

export const gumVisualStates: { id: GumVisualState; label: string }[] = [
  { id: "raw", label: "Raw Material" },
  { id: "powder", label: "Powder Form" },
  { id: "mixed", label: "Mixed with Water" },
];

/**
 * Interactive gums experience — illustrative cinematic states + soft sourcing details.
 * Numeric grades, certifications and fixed lab values are confirmed during enquiry.
 */
export const gumIngredients: GumIngredient[] = [
  {
    id: "guar-gum",
    name: "Guar Gum",
    summary:
      "A plant-derived hydrocolloid used to build body, viscosity and stability in suitable food and formulation systems.",
    details: {
      tagline: "Thickening · Stabilizing · Binding",
      source: "Guar beans (Cyamopsis tetragonoloba)",
      properties: [
        "Viscosity enhancement",
        "Thickening support",
        "Stabilization",
        "Water binding",
      ],
      propertyCards: [
        {
          title: "Viscosity",
          description:
            "Builds body and flow control in aqueous systems when graded appropriately.",
        },
        {
          title: "Thickening",
          description:
            "Supports consistent texture development in sauces, fillings and beverages.",
        },
        {
          title: "Stabilization",
          description:
            "Helps maintain uniformity in selected suspensions and emulsions.",
        },
        {
          title: "Water binding",
          description:
            "Contributes moisture retention and mouthfeel in suitable formulations.",
        },
      ],
      typicalSpecs: [
        { label: "Source", value: "Guar beans (Cyamopsis tetragonoloba)" },
        { label: "Appearance", value: "Off-white to cream powder" },
        { label: "Viscosity (1% sol.)", value: "As per grade" },
        { label: "Particle Size", value: "Confirmed during enquiry" },
        { label: "Moisture / pH", value: "Confirmed during enquiry" },
      ],
      applications: [
        { id: "food-beverage", label: "Food & Beverage" },
        { id: "pharmaceutical", label: "Pharmaceutical" },
        { id: "nutraceutical", label: "Nutraceutical" },
        { id: "personal-care", label: "Personal Care" },
      ],
      foodApplications: [
        "Sauces & dressings",
        "Dairy & alternatives",
        "Bakery fillings",
        "Beverages",
        "Processed foods",
        "Ice cream & desserts",
      ],
    },
    states: {
      raw: {
        id: "raw",
        label: "Raw Material",
        description:
          "Illustrative view of guar seeds and pods from Cyamopsis tetragonoloba before milling.",
        image: "/images/gums/guar-raw.jpg",
      },
      powder: {
        id: "powder",
        label: "Powder Form",
        description:
          "Illustrative fine powder form used in ingredient sourcing conversations.",
        image: "/images/gums/guar-powder.jpg",
      },
      mixed: {
        id: "mixed",
        label: "Mixed with Water",
        description: "Illustrative hydration response when dispersed in water.",
        image: "/images/gums/guar-mixed.jpg",
      },
    },
  },
  {
    id: "xanthan-gum",
    name: "Xanthan Gum",
    summary:
      "A fermentation-derived gum valued for viscosity building, suspension and texture control across a wide range of food systems.",
    details: {
      tagline: "Viscosity · Suspension · Stability",
      source: "Microbial fermentation",
      properties: [
        "Viscosity building",
        "Suspension support",
        "Texture control",
        "Gum synergy",
      ],
      propertyCards: [
        {
          title: "Viscosity",
          description:
            "Delivers reliable thickening across a broad range of processing conditions.",
        },
        {
          title: "Suspension",
          description:
            "Helps keep particulates and flavour systems evenly dispersed.",
        },
        {
          title: "Texture",
          description:
            "Contributes mouthfeel and flow behaviour in sauces and beverages.",
        },
        {
          title: "Synergy",
          description:
            "Often paired with complementary gums to refine gel and texture profiles.",
        },
      ],
      typicalSpecs: [
        { label: "Source", value: "Microbial fermentation process" },
        { label: "Appearance", value: "Fine cream to pale powder" },
        { label: "Viscosity (1% sol.)", value: "As per grade" },
        { label: "Particle Size", value: "Confirmed during enquiry" },
        { label: "Moisture / pH", value: "Confirmed during enquiry" },
      ],
      applications: [
        { id: "food-beverage", label: "Food & Beverage" },
        { id: "pharmaceutical", label: "Pharmaceutical" },
        { id: "nutraceutical", label: "Nutraceutical" },
        { id: "personal-care", label: "Personal Care" },
      ],
      foodApplications: [
        "Dressings & sauces",
        "Gluten-free bakery",
        "Beverages",
        "Emulsions",
        "Dairy systems",
        "Ready meals",
      ],
    },
    states: {
      raw: {
        id: "raw",
        label: "Raw Material",
        description: "Illustrative view of xanthan in an early process form.",
        image: "/images/gums/xanthan-raw.jpg",
      },
      powder: {
        id: "powder",
        label: "Powder Form",
        description:
          "Illustrative powder presentation for sourcing discussions.",
        image: "/images/gums/xanthan-powder.jpg",
      },
      mixed: {
        id: "mixed",
        label: "Mixed with Water",
        description: "Illustrative viscous solution after mixing with water.",
        image: "/images/gums/xanthan-mixed.jpg",
      },
    },
  },
  {
    id: "carrageenan",
    name: "Carrageenan",
    summary:
      "A seaweed-derived gum used for gelling, thickening and texture development in dairy, dessert and beverage applications.",
    details: {
      tagline: "Gelling · Texturing · Emulsifying",
      source: "Red seaweed (Rhodophyceae)",
      properties: [
        "Gel formation",
        "Thickening",
        "Texture control",
        "Matrix stability",
      ],
      propertyCards: [
        {
          title: "Gelling",
          description:
            "Supports soft to firm gel structures depending on grade and system.",
        },
        {
          title: "Thickening",
          description:
            "Builds body in dairy, dessert and beverage formulations.",
        },
        {
          title: "Texturing",
          description:
            "Helps define bite, creaminess and set in finished products.",
        },
        {
          title: "Stabilization",
          description:
            "Assists protein and moisture stability in selected food matrices.",
        },
      ],
      typicalSpecs: [
        { label: "Source", value: "Red seaweed (Rhodophyceae)" },
        { label: "Appearance", value: "Fine powder for formulation use" },
        { label: "Gel / viscosity profile", value: "As per grade" },
        { label: "Particle Size", value: "Confirmed during enquiry" },
        { label: "Moisture / pH", value: "Confirmed during enquiry" },
      ],
      applications: [
        { id: "food-beverage", label: "Food & Beverage" },
        { id: "pharmaceutical", label: "Pharmaceutical" },
        { id: "nutraceutical", label: "Nutraceutical" },
        { id: "personal-care", label: "Personal Care" },
      ],
      foodApplications: [
        "Dairy desserts",
        "Plant-based milks",
        "Confectionery gels",
        "Chocolate milk",
        "Processed meats",
        "Jellies & puddings",
      ],
    },
    states: {
      raw: {
        id: "raw",
        label: "Raw Material",
        description: "Illustrative dried seaweed raw material inspiration.",
        image: "/images/gums/carrageenan-raw.jpg",
      },
      powder: {
        id: "powder",
        label: "Powder Form",
        description: "Illustrative powder form for ingredient exploration.",
        image: "/images/gums/carrageenan-powder.jpg",
      },
      mixed: {
        id: "mixed",
        label: "Mixed with Water",
        description: "Illustrative gel-like texture after hydration.",
        image: "/images/gums/carrageenan-mixed.jpg",
      },
    },
  },
  {
    id: "locust-bean-gum",
    name: "Locust Bean Gum",
    summary:
      "A carob-seed gum used for texture, body and synergistic gel systems alongside complementary hydrocolloids.",
    details: {
      tagline: "Thickening · Stabilizing · Synergistic",
      source: "Carob seeds (Ceratonia siliqua)",
      properties: [
        "Texture & body",
        "Thickening",
        "Gum synergy",
        "Stability support",
      ],
      propertyCards: [
        {
          title: "Texture",
          description:
            "Adds body and creaminess in dairy and frozen dessert systems.",
        },
        {
          title: "Thickening",
          description:
            "Supports controlled viscosity in selected food formulations.",
        },
        {
          title: "Synergy",
          description:
            "Works with complementary gums to refine gel strength and elasticity.",
        },
        {
          title: "Stability",
          description:
            "Helps maintain structure and melt behaviour in frozen applications.",
        },
      ],
      typicalSpecs: [
        { label: "Source", value: "Carob seeds (Ceratonia siliqua)" },
        { label: "Appearance", value: "Cream to off-white powder" },
        { label: "Viscosity (1% sol.)", value: "As per grade" },
        { label: "Particle Size", value: "Confirmed during enquiry" },
        { label: "Moisture / pH", value: "Confirmed during enquiry" },
      ],
      applications: [
        { id: "food-beverage", label: "Food & Beverage" },
        { id: "pharmaceutical", label: "Pharmaceutical" },
        { id: "nutraceutical", label: "Nutraceutical" },
        { id: "personal-care", label: "Personal Care" },
      ],
      foodApplications: [
        "Ice cream & frozen desserts",
        "Dairy systems",
        "Bakery products",
        "Fruit preparations",
        "Cheese analogues",
        "Synergistic gel systems",
      ],
    },
    states: {
      raw: {
        id: "raw",
        label: "Raw Material",
        description:
          "Illustrative carob pods and seeds as raw material inspiration.",
        image: "/images/gums/locust-raw.jpg",
      },
      powder: {
        id: "powder",
        label: "Powder Form",
        description: "Illustrative fine powder presentation.",
        image: "/images/gums/locust-powder.jpg",
      },
      mixed: {
        id: "mixed",
        label: "Mixed with Water",
        description: "Illustrative hydrated solution appearance.",
        image: "/images/gums/locust-mixed.jpg",
      },
    },
  },
];
