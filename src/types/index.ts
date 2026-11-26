export type ProductCategoryId =
  | "amino-acids"
  | "proteins-dairy"
  | "botanical-extracts"
  | "cocoa-food"
  | "gums"
  | "fibres-carbohydrates"
  | "excipients"
  | "sweeteners-starches"
  | "specialty";

export interface ProductItem {
  id: string;
  name: string;
  categoryId: ProductCategoryId;
}

export interface ProductCategory {
  id: ProductCategoryId;
  name: string;
  shortName: string;
  description: string;
  image: string;
  products: ProductItem[];
}

export interface NavLink {
  label: string;
  href: string;
}

export type IndustryOption =
  | "Pharmaceutical"
  | "Food & Beverage"
  | "Nutraceutical"
  | "Other";

export interface ContactEnquiryPayload {
  fullName: string;
  companyName: string;
  businessEmail: string;
  phoneNumber: string;
  industry: IndustryOption | string;
  ingredientRequired: string;
  requiredQuantity: string;
  productGrade: string;
  deliveryLocation: string;
  additionalRequirements: string;
  website?: string; // honeypot
}

export interface CareerEnquiryPayload {
  fullName: string;
  email: string;
  phone: string;
  positionOfInterest: string;
  message: string;
  website?: string; // honeypot
}
