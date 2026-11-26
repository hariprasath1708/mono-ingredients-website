/**
 * Product-level content and image mapping for the five featured categories.
 * Product ids and names come from the existing catalogue in products.ts.
 * No extra products are introduced. Grades stay enquiry-led.
 */
import type { FeaturedVisualState } from "@/data/featuredIngredients";
import { getCategoryById } from "@/data/products";

export type FeaturedStateId = "powder" | "raw" | "mixed";

export interface FeaturedProductProfile {
  id: string;
  categoryId: string;
  summary: string;
  source: string;
  properties: string[];
  applications: { id: string; label: string }[];
  useCases: string[];
  typicalSpecs: { label: string; value: string }[];
  states: FeaturedVisualState[];
}

const FEATURED_CATEGORY_IDS = [
  "amino-acids",
  "proteins-dairy",
  "botanical-extracts",
  "cocoa-food",
  "fibres-carbohydrates",
] as const;

function media(
  categoryId: string,
  productId: string,
  id: FeaturedStateId,
  label: string,
  description: string,
  particleCue: FeaturedVisualState["particleCue"],
): FeaturedVisualState {
  return {
    id,
    label,
    description,
    image: `/images/featured/${categoryId}/${productId}-${id}.jpg`,
    objectPosition: id === "raw" ? "center 42%" : "center 58%",
    particleCue,
  };
}

function powder(
  categoryId: string,
  productId: string,
  description: string,
): FeaturedVisualState {
  return media(categoryId, productId, "powder", "Powder Form", description, "powder");
}

function raw(
  categoryId: string,
  productId: string,
  description: string,
): FeaturedVisualState {
  return media(categoryId, productId, "raw", "Raw Material", description, "gold");
}

function mixed(
  categoryId: string,
  productId: string,
  description: string,
): FeaturedVisualState {
  return media(
    categoryId,
    productId,
    "mixed",
    "Mixed with Water",
    description,
    "ambient",
  );
}

const aminoApps = [
  { id: "nutraceutical", label: "Nutraceutical" },
  { id: "sports", label: "Sports Nutrition" },
  { id: "pharmaceutical", label: "Pharmaceutical" },
  { id: "food", label: "Food & Beverage" },
];

const proteinApps = [
  { id: "nutrition", label: "Nutrition" },
  { id: "food", label: "Food & Beverage" },
  { id: "dairy", label: "Dairy Systems" },
  { id: "sports", label: "Sports Nutrition" },
];

const botanicalApps = [
  { id: "nutraceutical", label: "Nutraceutical" },
  { id: "beverage", label: "Beverages" },
  { id: "food", label: "Food" },
  { id: "wellness", label: "Wellness" },
];

const cocoaApps = [
  { id: "food", label: "Food & Beverage" },
  { id: "confectionery", label: "Confectionery" },
  { id: "bakery", label: "Bakery" },
  { id: "dairy", label: "Dairy & Desserts" },
];

const fibreApps = [
  { id: "food", label: "Food & Beverage" },
  { id: "bakery", label: "Bakery" },
  { id: "nutrition", label: "Nutrition" },
  { id: "dairy", label: "Dairy Systems" },
];

function specs(
  category: string,
  appearance: string,
  composition: string,
): { label: string; value: string }[] {
  return [
    { label: "Category", value: category },
    { label: "Appearance", value: appearance },
    { label: "Composition", value: composition },
    { label: "Particle character", value: "Confirmed during enquiry" },
    { label: "Documentation", value: "Confirmed during enquiry" },
  ];
}

function profile(
  categoryId: string,
  id: string,
  summary: string,
  source: string,
  properties: string[],
  applications: { id: string; label: string }[],
  useCases: string[],
  typicalSpecs: { label: string; value: string }[],
  states: FeaturedVisualState[],
): FeaturedProductProfile {
  return {
    id,
    categoryId,
    summary,
    source,
    properties,
    applications,
    useCases,
    typicalSpecs,
    states,
  };
}

const A = "amino-acids";
const P = "proteins-dairy";
const B = "botanical-extracts";
const C = "cocoa-food";
const F = "fibres-carbohydrates";

export const featuredProductProfiles: Record<string, FeaturedProductProfile> = {
  "l-leucine": profile(
    A,
    "l-leucine",
    "A branched-chain amino acid supplied as a crystalline powder for sports-nutrition and specialised formulation conversations.",
    "Commercial amino-acid supply — production route and grade confirmed during enquiry",
    ["Crystalline powder", "Branched-chain amino acid", "Sports-nutrition use", "Enquiry-led grade"],
    aminoApps,
    ["Sports nutrition powders", "Amino acid blends", "Tablet concepts", "Ready-to-mix systems"],
    specs("Amino acid", "White crystalline powder", "As per grade"),
    [powder(A, "l-leucine", "Fine white crystalline L-leucine powder on a warm ivory surface.")],
  ),
  "l-isoleucine": profile(
    A,
    "l-isoleucine",
    "A branched-chain amino acid explored for nutritional blends where a distinct crystalline amino-acid powder is required.",
    "Commercial amino-acid supply — production route and grade confirmed during enquiry",
    ["Crystalline powder", "Branched-chain amino acid", "Blend component", "Enquiry-led grade"],
    aminoApps,
    ["BCAA concepts", "Nutritional powders", "Capsule fills", "Specialised nutrition"],
    specs("Amino acid", "White crystalline powder", "As per grade"),
    [powder(A, "l-isoleucine", "White L-isoleucine crystals with a slightly plate-like texture.")],
  ),
  "l-valine": profile(
    A,
    "l-valine",
    "A branched-chain amino acid powder discussed for sports-nutrition and amino-acid blend requirements.",
    "Commercial amino-acid supply — production route and grade confirmed during enquiry",
    ["Crystalline powder", "Branched-chain amino acid", "Blend component", "Enquiry-led grade"],
    aminoApps,
    ["Amino acid blends", "Sports powders", "Nutritional tablets", "Specialised formulations"],
    specs("Amino acid", "White crystalline powder", "As per grade"),
    [powder(A, "l-valine", "Bright white L-valine crystalline powder in a low ceramic dish.")],
  ),
  "l-lysine-acetate": profile(
    A,
    "l-lysine-acetate",
    "An acetate form of L-lysine considered for nutritional and specialised applications where this salt form is requested.",
    "Commercial amino-acid supply — salt form and grade confirmed during enquiry",
    ["Acetate salt", "Nutritional use", "Powder handling", "Enquiry-led grade"],
    aminoApps,
    ["Nutritional powders", "Supplement concepts", "Specialised nutrition", "Formulation trials"],
    specs("Amino acid salt", "White to off-white powder", "As per grade"),
    [powder(A, "l-lysine-acetate", "Soft off-white L-lysine acetate powder with a fine, dry texture.")],
  ),
  "l-arginine": profile(
    A,
    "l-arginine",
    "An amino acid powder explored for sports-nutrition and nutritional formulation conversations.",
    "Commercial amino-acid supply — production route and grade confirmed during enquiry",
    ["Free amino acid", "Sports-nutrition use", "Powder form", "Enquiry-led grade"],
    aminoApps,
    ["Sports nutrition", "Amino acid blends", "Powder drinks", "Capsule concepts"],
    specs("Amino acid", "White crystalline powder", "As per grade"),
    [
      powder(A, "l-arginine", "White L-arginine crystals heaped in a sand-beige stone bowl."),
      mixed(A, "l-arginine", "L-arginine dispersed in clear water, shown as a pale solution."),
    ],
  ),
  "l-arginine-hcl": profile(
    A,
    "l-arginine-hcl",
    "The hydrochloride salt of L-arginine, discussed where a more soluble amino-acid salt is requested.",
    "Commercial amino-acid supply — salt form and grade confirmed during enquiry",
    ["Hydrochloride salt", "Powder form", "Solubility conversations", "Enquiry-led grade"],
    aminoApps,
    ["Ready-to-mix concepts", "Sports nutrition", "Nutritional powders", "Specialised formulations"],
    specs("Amino acid salt", "White crystalline powder", "As per grade"),
    [powder(A, "l-arginine-hcl", "Sparkling white L-arginine HCl crystals under studio light.")],
  ),
  "l-glutamic-acid": profile(
    A,
    "l-glutamic-acid",
    "An amino acid powder considered for food and nutritional applications where glutamic acid is specified.",
    "Commercial amino-acid supply — production route and grade confirmed during enquiry",
    ["Free amino acid", "Food and nutrition use", "Crystalline powder", "Enquiry-led grade"],
    aminoApps,
    ["Food formulations", "Nutritional blends", "Specialised powders", "Process trials"],
    specs("Amino acid", "White crystalline powder", "As per grade"),
    [powder(A, "l-glutamic-acid", "Matte white L-glutamic acid powder with a fine crystalline grain.")],
  ),
  "l-phenylalanine": profile(
    A,
    "l-phenylalanine",
    "An aromatic amino acid supplied as a crystalline powder for nutritional and specialised formulation discussions.",
    "Commercial amino-acid supply — production route and grade confirmed during enquiry",
    ["Aromatic amino acid", "Crystalline powder", "Nutritional use", "Enquiry-led grade"],
    aminoApps,
    ["Nutritional powders", "Supplement concepts", "Specialised blends", "Tablet concepts"],
    specs("Amino acid", "White crystalline powder", "As per grade"),
    [powder(A, "l-phenylalanine", "White L-phenylalanine flakes with a soft pearly sheen.")],
  ),
  "l-threonine": profile(
    A,
    "l-threonine",
    "An essential amino acid powder explored for nutritional formulations and specialised applications.",
    "Commercial amino-acid supply — production route and grade confirmed during enquiry",
    ["Essential amino acid", "Crystalline powder", "Nutritional use", "Enquiry-led grade"],
    aminoApps,
    ["Nutritional blends", "Powder systems", "Capsule concepts", "Specialised nutrition"],
    specs("Amino acid", "White crystalline powder", "As per grade"),
    [powder(A, "l-threonine", "Clean white L-threonine powder in a shallow ivory dish.")],
  ),
  "l-tryptophan": profile(
    A,
    "l-tryptophan",
    "An essential amino acid powder discussed for nutritional concepts where tryptophan is specifically requested.",
    "Commercial amino-acid supply — production route and grade confirmed during enquiry",
    ["Essential amino acid", "Crystalline powder", "Nutritional use", "Enquiry-led grade"],
    aminoApps,
    ["Nutritional powders", "Specialised blends", "Capsule concepts", "Formulation trials"],
    specs("Amino acid", "White to cream crystalline powder", "As per grade"),
    [powder(A, "l-tryptophan", "Cream-white L-tryptophan crystals, slightly warmer than leucine.")],
  ),
  "l-proline": profile(
    A,
    "l-proline",
    "An amino acid powder considered for nutritional and specialised formulation requirements.",
    "Commercial amino-acid supply — production route and grade confirmed during enquiry",
    ["Amino acid powder", "Nutritional use", "Crystalline character", "Enquiry-led grade"],
    aminoApps,
    ["Nutritional blends", "Specialised powders", "Tablet concepts", "Formulation trials"],
    specs("Amino acid", "White crystalline powder", "As per grade"),
    [powder(A, "l-proline", "Fine white L-proline powder with a dry, even grain.")],
  ),
  "l-serine": profile(
    A,
    "l-serine",
    "An amino acid powder explored for nutritional formulations where L-serine is specified.",
    "Commercial amino-acid supply — production route and grade confirmed during enquiry",
    ["Amino acid powder", "Nutritional use", "Crystalline character", "Enquiry-led grade"],
    aminoApps,
    ["Nutritional powders", "Specialised blends", "Capsule concepts", "Process trials"],
    specs("Amino acid", "White crystalline powder", "As per grade"),
    [powder(A, "l-serine", "Bright white L-serine crystals scattered across sand-beige stone.")],
  ),
  "l-tyrosine": profile(
    A,
    "l-tyrosine",
    "An aromatic amino acid powder discussed for nutritional and sports-nutrition formulation conversations.",
    "Commercial amino-acid supply — production route and grade confirmed during enquiry",
    ["Aromatic amino acid", "Crystalline powder", "Nutritional use", "Enquiry-led grade"],
    aminoApps,
    ["Sports nutrition", "Nutritional powders", "Capsule concepts", "Specialised blends"],
    specs("Amino acid", "White crystalline powder", "As per grade"),
    [powder(A, "l-tyrosine", "Silky white L-tyrosine powder with fine needle-like crystals.")],
  ),
  "l-cysteine-hcl-monohydrate": profile(
    A,
    "l-cysteine-hcl-monohydrate",
    "A monohydrate hydrochloride form of L-cysteine considered for specialised nutritional and processing applications.",
    "Commercial amino-acid supply — hydrate form and grade confirmed during enquiry",
    ["Hydrochloride monohydrate", "Powder form", "Specialised use", "Enquiry-led grade"],
    aminoApps,
    ["Specialised nutrition", "Food-processing trials", "Powder blends", "Formulation enquiries"],
    specs("Amino acid salt", "White crystalline powder", "As per grade"),
    [powder(A, "l-cysteine-hcl-monohydrate", "White L-cysteine HCl monohydrate crystals with a dry sparkle.")],
  ),
  "beta-alanine": profile(
    A,
    "beta-alanine",
    "A sports-nutrition amino acid powder commonly discussed for pre-workout and performance concepts.",
    "Commercial amino-acid supply — grade confirmed during enquiry",
    ["Sports-nutrition amino acid", "Water-dispersible powder", "Blend component", "Enquiry-led grade"],
    aminoApps,
    ["Pre-workout concepts", "Sports powders", "Ready-to-mix drinks", "Capsule concepts"],
    specs("Amino acid", "White crystalline powder", "As per grade"),
    [
      powder(A, "beta-alanine", "Fine white beta-alanine powder in a low stone bowl."),
      mixed(A, "beta-alanine", "Beta-alanine stirred into clear water as a pale sports-drink dispersion."),
    ],
  ),
  "creatine-monohydrate": profile(
    A,
    "creatine-monohydrate",
    "Creatine monohydrate supplied as a bright white powder for sports-nutrition and nutritional powder conversations.",
    "Commercial creatine supply — grade and mesh confirmed during enquiry",
    ["Creatine monohydrate", "White powder", "Sports-nutrition use", "Enquiry-led mesh"],
    aminoApps,
    ["Sports nutrition powders", "Ready-to-mix drinks", "Capsule concepts", "Nutritional blends"],
    specs("Sports nutrition ingredient", "Bright white powder", "As per grade"),
    [
      powder(A, "creatine-monohydrate", "Bright white creatine monohydrate powder, fine and dry, in a ceramic bowl."),
      mixed(A, "creatine-monohydrate", "Creatine monohydrate suspended in clear water before it fully settles."),
    ],
  ),
  "l-citrulline": profile(
    A,
    "l-citrulline",
    "An amino acid powder explored for sports-nutrition systems and specialised nutritional blends.",
    "Commercial amino-acid supply — production route and grade confirmed during enquiry",
    ["Free amino acid", "Sports-nutrition use", "Powder form", "Enquiry-led grade"],
    aminoApps,
    ["Sports powders", "Ready-to-mix concepts", "Amino acid blends", "Capsule concepts"],
    specs("Amino acid", "White crystalline powder", "As per grade"),
    [
      powder(A, "l-citrulline", "White L-citrulline powder with a clean crystalline grain."),
      mixed(A, "l-citrulline", "L-citrulline dissolved in a clear glass of water."),
    ],
  ),
  "l-citrulline-dl-malate": profile(
    A,
    "l-citrulline-dl-malate",
    "A citrulline malate form discussed for sports-nutrition powders where this combined ingredient is requested.",
    "Commercial amino-acid supply — ratio and grade confirmed during enquiry",
    ["Malate form", "Sports-nutrition use", "Powder handling", "Enquiry-led ratio"],
    aminoApps,
    ["Pre-workout concepts", "Sports powders", "Ready-to-mix drinks", "Blend trials"],
    specs("Amino acid complex", "White to off-white powder", "As per grade"),
    [
      powder(A, "l-citrulline-dl-malate", "Off-white L-citrulline DL-malate powder, slightly softer than free citrulline."),
      mixed(A, "l-citrulline-dl-malate", "Citrulline malate dispersed in water as a faintly cloudy drink."),
    ],
  ),
  bcaas: profile(
    A,
    "bcaas",
    "A branched-chain amino acid blend of leucine, isoleucine and valine for sports-nutrition powder conversations.",
    "Commercial amino-acid blend — ratio and grade confirmed during enquiry",
    ["Leucine, isoleucine, valine", "Blend powder", "Sports-nutrition use", "Enquiry-led ratio"],
    aminoApps,
    ["Sports drinks", "Ready-to-mix powders", "Intra-workout concepts", "Capsule blends"],
    specs("Amino acid blend", "White crystalline powder", "Ratio confirmed during enquiry"),
    [
      powder(A, "bcaas", "A mixed white BCAA powder showing three crystalline amino acids together."),
      mixed(A, "bcaas", "BCAA powder swirling in clear water inside a tasting glass."),
    ],
  ),
  "brown-rice-protein": profile(
    P,
    "brown-rice-protein",
    "A plant protein powder from brown rice, explored for nutritional beverages and food formulations.",
    "Brown rice (Oryza sativa) — protein content and grade confirmed during enquiry",
    ["Plant protein", "Beige powder", "Nutrition systems", "Enquiry-led protein level"],
    proteinApps,
    ["Plant protein drinks", "Nutrition powders", "Bakery trials", "Dairy-alternative concepts"],
    specs("Plant protein", "Light tan powder", "Protein level as per grade"),
    [
      raw(P, "brown-rice-protein", "Whole brown rice grains, the agricultural source before protein separation."),
      powder(P, "brown-rice-protein", "Fine light-tan brown rice protein powder."),
      mixed(P, "brown-rice-protein", "Brown rice protein shaken with water into a soft beige drink."),
    ],
  ),
  "pea-protein-peptide": profile(
    P,
    "pea-protein-peptide",
    "A pea-derived protein peptide powder discussed for nutritional products where a plant protein is specified.",
    "Yellow pea (Pisum sativum) — peptide profile and grade confirmed during enquiry",
    ["Plant protein peptide", "Pale powder", "Nutrition systems", "Enquiry-led protein level"],
    proteinApps,
    ["Plant protein beverages", "Nutrition powders", "Sports concepts", "Food formulations"],
    specs("Plant protein", "Pale beige powder", "Protein level as per grade"),
    [
      raw(P, "pea-protein-peptide", "Dried yellow peas, the plant source for pea protein peptide."),
      powder(P, "pea-protein-peptide", "Pale beige pea protein peptide powder with a soft matte finish."),
      mixed(P, "pea-protein-peptide", "Pea protein peptide dispersed in water as a light beige shake."),
    ],
  ),
  "soy-protein-isolate": profile(
    P,
    "soy-protein-isolate",
    "A soy protein isolate powder considered for nutritional foods and beverages where soy protein is requested.",
    "Soybean (Glycine max) — protein content and grade confirmed during enquiry",
    ["Soy protein isolate", "Fine powder", "Nutrition and food use", "Enquiry-led protein level"],
    proteinApps,
    ["Protein beverages", "Nutrition bars", "Meat-alternative trials", "Specialised foods"],
    specs("Plant protein", "Cream to light tan powder", "Protein level as per grade"),
    [
      raw(P, "soy-protein-isolate", "Whole soybeans, the oilseed source before protein isolation."),
      powder(P, "soy-protein-isolate", "Fine cream soy protein isolate powder."),
      mixed(P, "soy-protein-isolate", "Soy protein isolate mixed with water into a smooth cream drink."),
    ],
  ),
  "whey-protein-concentrate": profile(
    P,
    "whey-protein-concentrate",
    "A dairy protein powder from whey, explored for nutritional drinks and food systems.",
    "Bovine milk whey — protein level and grade confirmed during enquiry",
    ["Dairy protein", "Concentrate powder", "Nutrition systems", "Enquiry-led protein level"],
    proteinApps,
    ["Protein beverages", "Nutrition powders", "Dairy foods", "Sports nutrition"],
    specs("Dairy protein", "Off-white powder", "Protein level as per grade"),
    [
      powder(P, "whey-protein-concentrate", "Off-white whey protein concentrate powder with a soft dairy tone."),
      mixed(P, "whey-protein-concentrate", "Whey protein concentrate shaken with water into a milky drink."),
    ],
  ),
  "whey-protein-isolate": profile(
    P,
    "whey-protein-isolate",
    "A higher-protein whey isolate powder discussed where a more refined dairy protein is requested.",
    "Bovine milk whey — protein level and grade confirmed during enquiry",
    ["Dairy protein isolate", "Fine pale powder", "Nutrition systems", "Enquiry-led protein level"],
    proteinApps,
    ["Clear or milky protein drinks", "Sports nutrition", "Nutrition powders", "Specialised foods"],
    specs("Dairy protein", "Very pale powder", "Protein level as per grade"),
    [
      powder(P, "whey-protein-isolate", "Very pale, almost white whey protein isolate powder."),
      mixed(P, "whey-protein-isolate", "Whey protein isolate in water, lighter and thinner than a concentrate shake."),
    ],
  ),
  "whey-protein-hydrolysate": profile(
    P,
    "whey-protein-hydrolysate",
    "A hydrolysed whey protein powder considered for nutritional systems where a hydrolysed dairy protein is specified.",
    "Bovine milk whey — degree of hydrolysis and grade confirmed during enquiry",
    ["Hydrolysed dairy protein", "Fine powder", "Nutrition systems", "Enquiry-led hydrolysis"],
    proteinApps,
    ["Sports nutrition", "Ready-to-mix powders", "Specialised nutrition", "Beverage trials"],
    specs("Dairy protein", "Off-white to cream powder", "Hydrolysis confirmed during enquiry"),
    [
      powder(P, "whey-protein-hydrolysate", "Cream whey protein hydrolysate powder, slightly warmer than isolate."),
      mixed(P, "whey-protein-hydrolysate", "Whey protein hydrolysate dispersed in water as a pale dairy drink."),
    ],
  ),
  "milk-protein-concentrate": profile(
    P,
    "milk-protein-concentrate",
    "A milk protein concentrate combining casein and whey proteins for dairy and nutritional formulations.",
    "Bovine milk — protein level and grade confirmed during enquiry",
    ["Milk proteins", "Concentrate powder", "Dairy functionality", "Enquiry-led protein level"],
    proteinApps,
    ["Dairy beverages", "Nutrition powders", "Yogurt and dessert trials", "Specialised foods"],
    specs("Dairy protein", "Off-white powder", "Protein level as per grade"),
    [powder(P, "milk-protein-concentrate", "Soft off-white milk protein concentrate powder.")],
  ),
  "micellar-casein": profile(
    P,
    "micellar-casein",
    "A micellar casein powder discussed for dairy and nutritional applications where casein is specified.",
    "Bovine milk casein — protein level and grade confirmed during enquiry",
    ["Casein protein", "Slow-mixing dairy powder", "Nutrition systems", "Enquiry-led protein level"],
    proteinApps,
    ["Nutrition powders", "Dairy desserts", "Protein beverages", "Specialised foods"],
    specs("Dairy protein", "Off-white powder", "Protein level as per grade"),
    [powder(P, "micellar-casein", "Dense off-white micellar casein powder with a slightly heavier grain.")],
  ),
  "acid-casein": profile(
    P,
    "acid-casein",
    "An acid casein powder considered for food and nutritional processing where this casein form is requested.",
    "Bovine milk casein — grade confirmed during enquiry",
    ["Acid casein", "Dairy powder", "Process ingredient", "Enquiry-led grade"],
    proteinApps,
    ["Food processing", "Nutrition concepts", "Dairy systems", "Specialised formulations"],
    specs("Dairy protein", "Off-white to cream powder", "As per grade"),
    [powder(P, "acid-casein", "Cream acid casein powder, drier and more granular than micellar casein.")],
  ),
  "sodium-caseinate": profile(
    P,
    "sodium-caseinate",
    "A sodium caseinate powder explored for food systems where a dispersible casein salt is specified.",
    "Bovine milk casein — grade confirmed during enquiry",
    ["Caseinate salt", "Dispersible powder", "Food functionality", "Enquiry-led grade"],
    proteinApps,
    ["Beverages", "Dairy analogues", "Processed foods", "Nutrition systems"],
    specs("Dairy protein salt", "Off-white powder", "As per grade"),
    [powder(P, "sodium-caseinate", "Fine off-white sodium caseinate powder.")],
  ),
  lactoferrin: profile(
    P,
    "lactoferrin",
    "A milk-derived protein powder discussed for specialised nutritional applications where lactoferrin is requested.",
    "Bovine milk — purity and grade confirmed during enquiry",
    ["Milk protein", "Speciality powder", "Nutritional use", "Enquiry-led purity"],
    proteinApps,
    ["Specialised nutrition", "Infant and wellness conversations", "Powder blends", "Capsule concepts"],
    specs("Speciality dairy protein", "Pale pink to salmon powder", "Purity as per grade"),
    [powder(P, "lactoferrin", "Pale salmon-pink lactoferrin powder, visibly distinct from white dairy proteins.")],
  ),
  lactose: profile(
    P,
    "lactose",
    "Milk sugar supplied as a crystalline powder for food, nutritional and suitable processing applications.",
    "Bovine milk — grade confirmed during enquiry",
    ["Milk sugar", "Crystalline powder", "Food and nutrition use", "Enquiry-led grade"],
    proteinApps,
    ["Food formulations", "Nutritional powders", "Dairy systems", "Process trials"],
    specs("Dairy carbohydrate", "White crystalline powder", "As per grade"),
    [powder(P, "lactose", "Sparkling white lactose crystals, coarser than protein powders.")],
  ),
  "milk-permeate-powder": profile(
    P,
    "milk-permeate-powder",
    "A dairy permeate powder considered for food formulations where milk permeate solids are specified.",
    "Bovine milk permeate — composition and grade confirmed during enquiry",
    ["Dairy solids", "Permeate powder", "Food use", "Enquiry-led composition"],
    proteinApps,
    ["Bakery", "Confectionery", "Dairy foods", "Seasoning and food systems"],
    specs("Dairy ingredient", "Pale cream powder", "Composition as per grade"),
    [powder(P, "milk-permeate-powder", "Pale cream milk permeate powder with a fine dairy dust.")],
  ),
  "aronia-extract": profile(
    B,
    "aronia-extract",
    "A dark berry extract powder from aronia fruit for beverage and nutraceutical conversations.",
    "Aronia berries (Aronia melanocarpa) — marker level confirmed during enquiry",
    ["Berry extract", "Dark powder", "Beverage and supplement use", "Enquiry-led markers"],
    botanicalApps,
    ["Functional beverages", "Supplement blends", "Food colour concepts", "Wellness formulations"],
    specs("Botanical extract", "Deep purple-brown powder", "Markers as per grade"),
    [
      raw(B, "aronia-extract", "Whole dark aronia berries, the fruit source of the extract."),
      powder(B, "aronia-extract", "Deep purple-brown aronia extract powder."),
    ],
  ),
  "black-currant-extract": profile(
    B,
    "black-currant-extract",
    "A black currant extract powder explored for food, beverage and nutraceutical formulations.",
    "Black currant fruit (Ribes nigrum) — marker level confirmed during enquiry",
    ["Berry extract", "Dark powder", "Beverage use", "Enquiry-led markers"],
    botanicalApps,
    ["Beverages", "Supplement powders", "Food concepts", "Wellness blends"],
    specs("Botanical extract", "Dark purple powder", "Markers as per grade"),
    [
      raw(B, "black-currant-extract", "Glossy black currants on the stem, the fruit before extraction."),
      powder(B, "black-currant-extract", "Dark purple black currant extract powder."),
    ],
  ),
  "black-elderberry-extract": profile(
    B,
    "black-elderberry-extract",
    "An elderberry extract powder discussed for beverage and nutraceutical concepts.",
    "Black elderberry (Sambucus nigra) — marker level confirmed during enquiry",
    ["Berry extract", "Dark powder", "Wellness use", "Enquiry-led markers"],
    botanicalApps,
    ["Wellness drinks", "Supplement blends", "Functional foods", "Powder sachets"],
    specs("Botanical extract", "Purple-black powder", "Markers as per grade"),
    [
      raw(B, "black-elderberry-extract", "Clusters of black elderberries, the botanical source."),
      powder(B, "black-elderberry-extract", "Purple-black elderberry extract powder."),
    ],
  ),
  "maca-extract": profile(
    B,
    "maca-extract",
    "A root extract powder from maca, considered for nutraceutical and wellness formulations.",
    "Maca root (Lepidium meyenii) — extract ratio confirmed during enquiry",
    ["Root extract", "Tan powder", "Nutraceutical use", "Enquiry-led ratio"],
    botanicalApps,
    ["Nutritional powders", "Capsules", "Wellness blends", "Functional foods"],
    specs("Botanical extract", "Tan to golden-brown powder", "Ratio as per grade"),
    [
      raw(B, "maca-extract", "Dried maca roots, knobbly and tan, before milling and extraction."),
      powder(B, "maca-extract", "Golden-tan maca extract powder."),
    ],
  ),
  "pine-bark-extract": profile(
    B,
    "pine-bark-extract",
    "A pine bark extract powder explored for nutraceutical formulations where this botanical is specified.",
    "Pine bark — botanical identity and marker level confirmed during enquiry",
    ["Bark extract", "Reddish-brown powder", "Nutraceutical use", "Enquiry-led markers"],
    botanicalApps,
    ["Capsules", "Supplement blends", "Wellness powders", "Specialised nutrition"],
    specs("Botanical extract", "Reddish-brown powder", "Markers as per grade"),
    [
      raw(B, "pine-bark-extract", "Rough pine bark pieces, the woody source of the extract."),
      powder(B, "pine-bark-extract", "Fine reddish-brown pine bark extract powder."),
    ],
  ),
  "pomegranate-extract": profile(
    B,
    "pomegranate-extract",
    "A pomegranate extract powder discussed for beverage, food and nutraceutical concepts.",
    "Pomegranate fruit (Punica granatum) — marker level confirmed during enquiry",
    ["Fruit extract", "Ruby-brown powder", "Beverage use", "Enquiry-led markers"],
    botanicalApps,
    ["Beverages", "Supplement blends", "Food concepts", "Wellness powders"],
    specs("Botanical extract", "Deep ruby-brown powder", "Markers as per grade"),
    [
      raw(B, "pomegranate-extract", "Open pomegranate fruit showing ruby arils, the source material."),
      powder(B, "pomegranate-extract", "Deep ruby-brown pomegranate extract powder."),
    ],
  ),
  "milk-thistle-extract": profile(
    B,
    "milk-thistle-extract",
    "A milk thistle extract powder considered for nutraceutical formulations.",
    "Milk thistle seed (Silybum marianum) — marker level confirmed during enquiry",
    ["Seed extract", "Olive-brown powder", "Nutraceutical use", "Enquiry-led markers"],
    botanicalApps,
    ["Capsules", "Supplement blends", "Wellness powders", "Specialised nutrition"],
    specs("Botanical extract", "Yellow-brown powder", "Markers as per grade"),
    [
      raw(B, "milk-thistle-extract", "Milk thistle flower heads and speckled seeds, the plant source."),
      powder(B, "milk-thistle-extract", "Yellow-brown milk thistle extract powder."),
    ],
  ),
  "tart-cherry-extract": profile(
    B,
    "tart-cherry-extract",
    "A tart cherry extract powder explored for beverage and sports-nutrition conversations.",
    "Tart cherry (Prunus cerasus) — marker level confirmed during enquiry",
    ["Fruit extract", "Red-brown powder", "Beverage use", "Enquiry-led markers"],
    botanicalApps,
    ["Sports beverages", "Supplement powders", "Functional foods", "Wellness blends"],
    specs("Botanical extract", "Red-brown powder", "Markers as per grade"),
    [
      raw(B, "tart-cherry-extract", "Fresh tart cherries with stems, the fruit before extraction."),
      powder(B, "tart-cherry-extract", "Red-brown tart cherry extract powder."),
    ],
  ),
  "grape-seed-extract": profile(
    B,
    "grape-seed-extract",
    "A grape seed extract powder discussed for nutraceutical and food formulations.",
    "Grape seed (Vitis vinifera) — marker level confirmed during enquiry",
    ["Seed extract", "Reddish powder", "Nutraceutical use", "Enquiry-led markers"],
    botanicalApps,
    ["Capsules", "Supplement blends", "Beverage concepts", "Food fortification trials"],
    specs("Botanical extract", "Reddish-brown powder", "Markers as per grade"),
    [
      raw(B, "grape-seed-extract", "Grape seeds beside a cut grape, the source before extraction."),
      powder(B, "grape-seed-extract", "Fine reddish-brown grape seed extract powder."),
    ],
  ),
  "green-tea-extract": profile(
    B,
    "green-tea-extract",
    "A green tea extract powder considered for beverage and nutraceutical formulations.",
    "Green tea leaf (Camellia sinensis) — marker level confirmed during enquiry",
    ["Leaf extract", "Olive-green powder", "Beverage use", "Enquiry-led markers"],
    botanicalApps,
    ["Functional beverages", "Supplement powders", "Food concepts", "Wellness blends"],
    specs("Botanical extract", "Olive to brown-green powder", "Markers as per grade"),
    [
      raw(B, "green-tea-extract", "Dried green tea leaves, the leaf source of the extract."),
      powder(B, "green-tea-extract", "Olive-green green tea extract powder."),
    ],
  ),
  "natural-cocoa-powder": profile(
    C,
    "natural-cocoa-powder",
    "Natural cocoa powder for beverages, bakery and confectionery where a non-alkalised cocoa is requested.",
    "Cocoa bean (Theobroma cacao) — fat content and fineness confirmed during enquiry",
    ["Non-alkalised cocoa", "Reddish-brown powder", "Food systems", "Enquiry-led fat and fineness"],
    cocoaApps,
    ["Chocolate drinks", "Bakery", "Confectionery", "Desserts"],
    specs("Cocoa powder", "Reddish-brown natural powder", "Fat and fineness confirmed during enquiry"),
    [
      raw(C, "natural-cocoa-powder", "Fermented cocoa beans and broken nibs, before pressing and milling."),
      powder(C, "natural-cocoa-powder", "Reddish-brown natural cocoa powder, lighter than alkalised cocoa."),
      mixed(C, "natural-cocoa-powder", "Natural cocoa powder whisked into warm water as a chocolate drink."),
    ],
  ),
  "alkalised-cocoa-powder": profile(
    C,
    "alkalised-cocoa-powder",
    "Alkalised cocoa powder discussed where a darker colour and milder cocoa profile are requested.",
    "Cocoa bean (Theobroma cacao), alkalised — colour and fat confirmed during enquiry",
    ["Alkalised cocoa", "Dark brown powder", "Colour and flavour", "Enquiry-led alkalisation"],
    cocoaApps,
    ["Chocolate drinks", "Bakery", "Ice cream", "Compound coatings"],
    specs("Cocoa powder", "Dark brown alkalised powder", "Fat and pH confirmed during enquiry"),
    [
      raw(C, "alkalised-cocoa-powder", "Roasted cocoa nibs used ahead of alkalised cocoa milling."),
      powder(C, "alkalised-cocoa-powder", "Very dark brown alkalised cocoa powder, deeper than natural cocoa."),
      mixed(C, "alkalised-cocoa-powder", "Dark alkalised cocoa stirred into milk-toned water."),
    ],
  ),
  inulin: profile(
    F,
    "inulin",
    "A chicory-derived carbohydrate powder explored for fibre and food-formulation conversations.",
    "Chicory root (Cichorium intybus) — fibre content confirmed during enquiry",
    ["Chicory carbohydrate", "Fine powder", "Fibre conversations", "Enquiry-led fibre level"],
    fibreApps,
    ["Fibre enrichment", "Beverages", "Dairy systems", "Nutrition powders"],
    specs("Functional carbohydrate", "White to cream powder", "Fibre level as per grade"),
    [
      raw(F, "inulin", "Fresh chicory roots, the plant source of inulin."),
      powder(F, "inulin", "Fine white-to-cream inulin powder."),
    ],
  ),
  "oat-fibre": profile(
    F,
    "oat-fibre",
    "A plant fibre from oats, considered for bakery and food systems seeking fibre enrichment.",
    "Oat (Avena sativa) — fibre content confirmed during enquiry",
    ["Cereal fibre", "Beige fibrous powder", "Bakery use", "Enquiry-led fibre level"],
    fibreApps,
    ["Bakery", "Fibre enrichment", "Nutrition bars", "Processed foods"],
    specs("Plant fibre", "Light tan fibrous powder", "Fibre level as per grade"),
    [
      raw(F, "oat-fibre", "Whole oat groats, the cereal source of oat fibre."),
      powder(F, "oat-fibre", "Light tan oat fibre with a visible fibrous texture."),
    ],
  ),
  "apple-fibre": profile(
    F,
    "apple-fibre",
    "A fruit fibre from apple, explored for food formulations where a plant fibre is specified.",
    "Apple pomace — fibre content confirmed during enquiry",
    ["Fruit fibre", "Tan powder", "Food use", "Enquiry-led fibre level"],
    fibreApps,
    ["Bakery", "Fruit preparations", "Nutrition foods", "Fibre enrichment"],
    specs("Plant fibre", "Light brown powder", "Fibre level as per grade"),
    [
      raw(F, "apple-fibre", "Fresh apples, the fruit source associated with apple fibre."),
      powder(F, "apple-fibre", "Light brown apple fibre powder with a soft fruit-fibre texture."),
    ],
  ),
  "bamboo-fibre": profile(
    F,
    "bamboo-fibre",
    "A bamboo-derived fibre powder discussed for food texture and fibre-enrichment requirements.",
    "Bamboo — fibre content confirmed during enquiry",
    ["Plant fibre", "Pale powder", "Texture support", "Enquiry-led fibre level"],
    fibreApps,
    ["Bakery", "Processed foods", "Fibre enrichment", "Texture trials"],
    specs("Plant fibre", "Off-white fibrous powder", "Fibre level as per grade"),
    [
      raw(F, "bamboo-fibre", "Cut bamboo culm, the plant source of bamboo fibre."),
      powder(F, "bamboo-fibre", "Off-white bamboo fibre with fine pale strands."),
    ],
  ),
  "citrus-fibre": profile(
    F,
    "citrus-fibre",
    "A citrus fibre powder considered for food systems where fruit fibre and water binding are discussed.",
    "Citrus peel — fibre content confirmed during enquiry",
    ["Fruit fibre", "Pale yellow powder", "Food functionality", "Enquiry-led fibre level"],
    fibreApps,
    ["Beverages", "Bakery", "Sauces", "Fibre enrichment"],
    specs("Plant fibre", "Pale yellow powder", "Fibre level as per grade"),
    [
      raw(F, "citrus-fibre", "Citrus peels, the fruit source of citrus fibre."),
      powder(F, "citrus-fibre", "Pale yellow citrus fibre powder."),
    ],
  ),
  "cellulose-fibre": profile(
    F,
    "cellulose-fibre",
    "A cellulose fibre powder explored for food processing where an insoluble plant fibre is requested.",
    "Plant cellulose — fibre character confirmed during enquiry",
    ["Insoluble fibre", "White fibrous powder", "Process use", "Enquiry-led fibre level"],
    fibreApps,
    ["Bakery", "Processed foods", "Fibre enrichment", "Texture trials"],
    specs("Plant fibre", "White fibrous powder", "Fibre level as per grade"),
    [
      raw(F, "cellulose-fibre", "Clean plant cellulose pulp before it is milled to food fibre."),
      powder(F, "cellulose-fibre", "Bright white cellulose fibre with a soft fibrous look."),
    ],
  ),
  "wheat-fibre": profile(
    F,
    "wheat-fibre",
    "A wheat-derived fibre powder discussed for bakery and food-processing applications.",
    "Wheat — fibre content confirmed during enquiry",
    ["Cereal fibre", "Tan powder", "Bakery use", "Enquiry-led fibre level"],
    fibreApps,
    ["Bakery", "Processed foods", "Fibre enrichment", "Nutrition concepts"],
    specs("Plant fibre", "Tan fibrous powder", "Fibre level as per grade"),
    [
      raw(F, "wheat-fibre", "Wheat ears and grain, the cereal source of wheat fibre."),
      powder(F, "wheat-fibre", "Tan wheat fibre powder with a coarse cereal texture."),
    ],
  ),
  maltodextrin: profile(
    F,
    "maltodextrin",
    "A starch-derived carbohydrate powder used in food and nutritional systems where maltodextrin is specified.",
    "Starch hydrolysis — dextrose equivalent confirmed during enquiry",
    ["Functional carbohydrate", "White powder", "Food and nutrition use", "Enquiry-led DE"],
    fibreApps,
    ["Beverages", "Nutrition powders", "Processed foods", "Spray-dry carriers"],
    specs("Functional carbohydrate", "White powder", "Dextrose equivalent confirmed during enquiry"),
    [powder(F, "maltodextrin", "Fine bright white maltodextrin powder, the commercial carbohydrate form used in food and nutrition systems.")],
  ),
  fructooligosaccharides: profile(
    F,
    "fructooligosaccharides",
    "A functional carbohydrate powder explored for food and nutrition concepts where FOS is requested.",
    "Typically chicory or related plant carbohydrate — source and grade confirmed during enquiry",
    ["Functional carbohydrate", "Fine powder", "Food and nutrition use", "Enquiry-led composition"],
    fibreApps,
    ["Fibre concepts", "Beverages", "Dairy systems", "Nutrition powders"],
    specs("Functional carbohydrate", "White to cream powder", "Composition as per grade"),
    [
      raw(F, "fructooligosaccharides", "Chicory roots, a typical plant source associated with fructooligosaccharides."),
      powder(F, "fructooligosaccharides", "Fine white fructooligosaccharide powder, slightly cream beside maltodextrin."),
    ],
  ),
};

export function getFeaturedProducts(categoryId: string) {
  const category = getCategoryById(categoryId);
  if (!category) return [];
  return category.products.map((product) => {
    const profile = featuredProductProfiles[product.id];
    if (!profile) {
      throw new Error(`Missing featured profile for catalogue product ${product.id}`);
    }
    return {
      ...product,
      ...profile,
      name: product.name,
    };
  });
}

const catalogueIds = FEATURED_CATEGORY_IDS.flatMap(
  (id) => getCategoryById(id)?.products.map((product) => product.id) ?? [],
);

const profileIds = Object.keys(featuredProductProfiles);
const missing = catalogueIds.filter((id) => !featuredProductProfiles[id]);
const extra = profileIds.filter((id) => !catalogueIds.includes(id));

if (missing.length || extra.length) {
  throw new Error(
    `Featured catalogue mismatch. Missing: ${missing.join(", ") || "none"}. Extra: ${extra.join(", ") || "none"}.`,
  );
}
