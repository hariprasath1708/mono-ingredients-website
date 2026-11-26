import type { ProductCategory } from "@/types";

export const PRODUCT_AVAILABILITY_NOTE =
  "Product availability, grade and specifications are confirmed based on individual requirements.";

export const productCategories: ProductCategory[] = [
  {
    id: "amino-acids",
    name: "Amino Acids & Sports Nutrition",
    shortName: "Amino Acids",
    description:
      "Amino acids and sports nutrition ingredients for nutritional formulations, dietary supplements and suitable specialised applications.",
    image: "/images/categories/amino.jpg",
    products: [
      { id: "l-leucine", name: "L-Leucine", categoryId: "amino-acids" },
      { id: "l-isoleucine", name: "L-Isoleucine", categoryId: "amino-acids" },
      { id: "l-valine", name: "L-Valine", categoryId: "amino-acids" },
      { id: "l-lysine-acetate", name: "L-Lysine Acetate", categoryId: "amino-acids" },
      { id: "l-arginine", name: "L-Arginine", categoryId: "amino-acids" },
      { id: "l-arginine-hcl", name: "L-Arginine HCl", categoryId: "amino-acids" },
      { id: "l-glutamic-acid", name: "L-Glutamic Acid", categoryId: "amino-acids" },
      { id: "l-phenylalanine", name: "L-Phenylalanine", categoryId: "amino-acids" },
      { id: "l-threonine", name: "L-Threonine", categoryId: "amino-acids" },
      { id: "l-tryptophan", name: "L-Tryptophan", categoryId: "amino-acids" },
      { id: "l-proline", name: "L-Proline", categoryId: "amino-acids" },
      { id: "l-serine", name: "L-Serine", categoryId: "amino-acids" },
      { id: "l-tyrosine", name: "L-Tyrosine", categoryId: "amino-acids" },
      {
        id: "l-cysteine-hcl-monohydrate",
        name: "L-Cysteine HCl Monohydrate",
        categoryId: "amino-acids",
      },
      { id: "beta-alanine", name: "Beta-Alanine", categoryId: "amino-acids" },
      { id: "creatine-monohydrate", name: "Creatine Monohydrate", categoryId: "amino-acids" },
      { id: "l-citrulline", name: "L-Citrulline", categoryId: "amino-acids" },
      {
        id: "l-citrulline-dl-malate",
        name: "L-Citrulline DL-Malate",
        categoryId: "amino-acids",
      },
      {
        id: "bcaas",
        name: "Branched-Chain Amino Acids (BCAAs)",
        categoryId: "amino-acids",
      },
    ],
  },
  {
    id: "proteins-dairy",
    name: "Proteins & Dairy Ingredients",
    shortName: "Proteins & Dairy",
    description:
      "Protein and dairy ingredients for nutritional products, food formulations and specialised applications.",
    image: "/images/categories/proteins.jpg",
    products: [
      { id: "brown-rice-protein", name: "Brown Rice Protein", categoryId: "proteins-dairy" },
      { id: "pea-protein-peptide", name: "Pea Protein Peptide", categoryId: "proteins-dairy" },
      { id: "soy-protein-isolate", name: "Soy Protein Isolate", categoryId: "proteins-dairy" },
      {
        id: "whey-protein-concentrate",
        name: "Whey Protein Concentrate",
        categoryId: "proteins-dairy",
      },
      { id: "whey-protein-isolate", name: "Whey Protein Isolate", categoryId: "proteins-dairy" },
      {
        id: "whey-protein-hydrolysate",
        name: "Whey Protein Hydrolysate",
        categoryId: "proteins-dairy",
      },
      {
        id: "milk-protein-concentrate",
        name: "Milk Protein Concentrate",
        categoryId: "proteins-dairy",
      },
      { id: "micellar-casein", name: "Micellar Casein", categoryId: "proteins-dairy" },
      { id: "acid-casein", name: "Acid Casein", categoryId: "proteins-dairy" },
      { id: "sodium-caseinate", name: "Sodium Caseinate", categoryId: "proteins-dairy" },
      { id: "lactoferrin", name: "Lactoferrin", categoryId: "proteins-dairy" },
      { id: "lactose", name: "Lactose", categoryId: "proteins-dairy" },
      {
        id: "milk-permeate-powder",
        name: "Milk Permeate Powder",
        categoryId: "proteins-dairy",
      },
    ],
  },
  {
    id: "botanical-extracts",
    name: "Botanical Extracts",
    shortName: "Botanicals",
    description:
      "Plant-derived extracts for suitable food, beverage and nutraceutical formulations.",
    image: "/images/categories/botanical.jpg",
    products: [
      { id: "aronia-extract", name: "Aronia Extract", categoryId: "botanical-extracts" },
      {
        id: "black-currant-extract",
        name: "Black Currant Extract",
        categoryId: "botanical-extracts",
      },
      {
        id: "black-elderberry-extract",
        name: "Black Elderberry Extract",
        categoryId: "botanical-extracts",
      },
      { id: "maca-extract", name: "Maca Extract", categoryId: "botanical-extracts" },
      { id: "pine-bark-extract", name: "Pine Bark Extract", categoryId: "botanical-extracts" },
      {
        id: "pomegranate-extract",
        name: "Pomegranate Extract",
        categoryId: "botanical-extracts",
      },
      {
        id: "milk-thistle-extract",
        name: "Milk Thistle Extract",
        categoryId: "botanical-extracts",
      },
      {
        id: "tart-cherry-extract",
        name: "Tart Cherry Extract",
        categoryId: "botanical-extracts",
      },
      {
        id: "grape-seed-extract",
        name: "Grape Seed Extract",
        categoryId: "botanical-extracts",
      },
      {
        id: "green-tea-extract",
        name: "Green Tea Extract",
        categoryId: "botanical-extracts",
      },
    ],
  },
  {
    id: "cocoa-food",
    name: "Cocoa & Food Ingredients",
    shortName: "Cocoa & Food",
    description:
      "Cocoa powders and food ingredients for formulation, processing and finished-product requirements.",
    image: "/images/categories/cocoa.jpg",
    products: [
      { id: "natural-cocoa-powder", name: "Natural Cocoa Powder", categoryId: "cocoa-food" },
      {
        id: "alkalised-cocoa-powder",
        name: "Alkalised Cocoa Powder",
        categoryId: "cocoa-food",
      },
    ],
  },
  {
    id: "gums",
    name: "Gums",
    shortName: "Gums",
    description:
      "Gums that influence texture, consistency and stability in food formulations.",
    image: "/images/categories/gums.jpg",
    products: [
      { id: "guar-gum", name: "Guar Gum", categoryId: "gums" },
      { id: "xanthan-gum", name: "Xanthan Gum", categoryId: "gums" },
      { id: "carrageenan", name: "Carrageenan", categoryId: "gums" },
      { id: "locust-bean-gum", name: "Locust Bean Gum", categoryId: "gums" },
      { id: "gellan-gum", name: "Gellan Gum", categoryId: "gums" },
    ],
  },
  {
    id: "fibres-carbohydrates",
    name: "Fibres & Functional Carbohydrates",
    shortName: "Fibres",
    description:
      "Dietary fibres and functional carbohydrates for food-processing and formulation needs.",
    image: "/images/categories/fibres.jpg",
    products: [
      { id: "inulin", name: "Inulin", categoryId: "fibres-carbohydrates" },
      { id: "oat-fibre", name: "Oat Fibre", categoryId: "fibres-carbohydrates" },
      { id: "apple-fibre", name: "Apple Fibre", categoryId: "fibres-carbohydrates" },
      { id: "bamboo-fibre", name: "Bamboo Fibre", categoryId: "fibres-carbohydrates" },
      { id: "citrus-fibre", name: "Citrus Fibre", categoryId: "fibres-carbohydrates" },
      { id: "cellulose-fibre", name: "Cellulose Fibre", categoryId: "fibres-carbohydrates" },
      { id: "wheat-fibre", name: "Wheat Fibre", categoryId: "fibres-carbohydrates" },
      { id: "maltodextrin", name: "Maltodextrin", categoryId: "fibres-carbohydrates" },
      {
        id: "fructooligosaccharides",
        name: "Fructooligosaccharides",
        categoryId: "fibres-carbohydrates",
      },
    ],
  },
  {
    id: "excipients",
    name: "Excipients & Speciality Ingredients",
    shortName: "Excipients",
    description:
      "Excipients and functional ingredients that support specific formulation and processing requirements.",
    image: "/images/categories/excipients.jpg",
    products: [
      { id: "malic-acid", name: "Malic Acid", categoryId: "excipients" },
      { id: "fumaric-acid", name: "Fumaric Acid", categoryId: "excipients" },
      { id: "silicon-dioxide", name: "Silicon Dioxide", categoryId: "excipients" },
      { id: "crospovidone", name: "Crospovidone", categoryId: "excipients" },
      { id: "povidone", name: "Povidone", categoryId: "excipients" },
    ],
  },
  {
    id: "sweeteners-starches",
    name: "Sweeteners & Starches",
    shortName: "Sweeteners",
    description:
      "Sweeteners and starches for suitable food, beverage and other formulation applications.",
    image: "/images/categories/sweeteners.jpg",
    products: [
      { id: "erythritol", name: "Erythritol", categoryId: "sweeteners-starches" },
      { id: "maltitol", name: "Maltitol", categoryId: "sweeteners-starches" },
      { id: "xylitol", name: "Xylitol", categoryId: "sweeteners-starches" },
      { id: "isomalt", name: "Isomalt", categoryId: "sweeteners-starches" },
      { id: "isomaltulose", name: "Isomaltulose", categoryId: "sweeteners-starches" },
      { id: "fructose", name: "Fructose", categoryId: "sweeteners-starches" },
      { id: "sucralose", name: "Sucralose", categoryId: "sweeteners-starches" },
      { id: "corn-starch", name: "Corn Starch", categoryId: "sweeteners-starches" },
      { id: "wheat-starch", name: "Wheat Starch", categoryId: "sweeteners-starches" },
    ],
  },
  {
    id: "specialty",
    name: "New Product",
    shortName: "New Product",
    description:
      "New and emerging ingredients explored for product development and portfolio expansion requirements.",
    image: "/images/categories/specialty.jpg",
    products: [
      { id: "alpha-lipoic-acid", name: "Alpha Lipoic Acid", categoryId: "specialty" },
      { id: "d-glucosamine-hcl", name: "D-Glucosamine HCl", categoryId: "specialty" },
      { id: "dha", name: "DHA", categoryId: "specialty" },
      { id: "sodium-hyaluronate", name: "Sodium Hyaluronate", categoryId: "specialty" },
      { id: "beta-carotene", name: "Beta-Carotene", categoryId: "specialty" },
      { id: "lutein-ester", name: "Lutein Ester", categoryId: "specialty" },
      { id: "lycopene", name: "Lycopene", categoryId: "specialty" },
      { id: "mct-oils", name: "MCT Oils", categoryId: "specialty" },
      { id: "lactic-acid", name: "Lactic Acid", categoryId: "specialty" },
      { id: "vital-wheat-gluten", name: "Vital Wheat Gluten", categoryId: "specialty" },
      { id: "stevia", name: "Stevia", categoryId: "specialty" },
      { id: "monk-fruit-extract", name: "Monk Fruit Extract", categoryId: "specialty" },
      { id: "gold-wax", name: "Gold Wax", categoryId: "specialty" },
    ],
  },
];

export function getAllProducts() {
  return productCategories.flatMap((category) =>
    category.products.map((product) => ({
      ...product,
      categoryName: category.name,
      categoryImage: category.image,
    })),
  );
}

export function getCategoryById(id: string) {
  return productCategories.find((category) => category.id === id);
}
