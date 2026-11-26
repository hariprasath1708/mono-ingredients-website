export const company = {
  name: "Mono Ingredients Private Limited",
  shortName: "Mono Ingredients",
  tagline: "Premium Ingredients. Infinite Possibilities.",
  description:
    "Global ingredient sourcing, import and distribution for pharmaceutical, food and nutraceutical industries.",
  email: "info@monoingredients.com",
  phone: "+91 99418 32605",
  phoneHref: "tel:+919941832605",
  address: {
    line1: "#2, Mandoth Complex, 1st Floor,",
    line2: "Baker Street, Broadway,",
    line3: "Chennai, Tamil Nadu 600001, India.",
    locality: "Chennai",
    region: "Tamil Nadu",
    postalCode: "600001",
    country: "IN",
  },
  url: "https://monoingredients.com",
  vision:
    "To build trusted connections between ingredient manufacturers and businesses through responsible sourcing and long-term partnerships.",
  mission:
    "To make ingredient sourcing more accessible through focused requirements, supplier coordination and customer-oriented business relationships.",
} as const;

export const siteConfig = {
  name: company.name,
  url: company.url,
  defaultTitle: "Mono Ingredients | Premium Ingredients. Infinite Possibilities.",
  defaultDescription:
    "Mono Ingredients is your trusted ingredient sourcing partner for pharmaceutical, food and nutraceutical ingredients — connecting businesses with global manufacturers through import and distribution.",
  ogImage: "/images/hero-landscape-ingredients.webp",
} as const;
