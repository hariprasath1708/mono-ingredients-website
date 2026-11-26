import type { Metadata } from "next";
import { ContactPage } from "@/components/contact/ContactPage";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Mono Ingredients in Chennai to discuss pharmaceutical, food and nutraceutical ingredient sourcing requirements.",
  openGraph: {
    title: "Contact | Mono Ingredients",
    description:
      "Send an ingredient enquiry to Mono Ingredients Private Limited.",
  },
};

export default function ContactRoute() {
  return <ContactPage />;
}
