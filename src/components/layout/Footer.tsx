import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { company } from "@/data/company";
import { footerNav } from "@/data/navigation";
import { productCategories } from "@/data/products";

export function Footer() {
  const year = new Date().getFullYear();
  const featuredCategories = productCategories.slice(0, 6);

  return (
    <footer className="border-t border-[var(--line)] bg-forest text-ivory">
      <div className="container-site grid gap-12 py-16 md:grid-cols-[1.3fr_1fr_1fr_1.1fr]">
        <div>
          <BrandLogo inverted />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/70">
            {company.description}
          </p>
        </div>

        <div>
          <h3 className="font-serif text-xl text-ivory">Quick Links</h3>
          <ul className="mt-5 space-y-3">
            {footerNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-ivory/70 transition-colors hover:text-amber"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-serif text-xl text-ivory">Product Categories</h3>
          <ul className="mt-5 space-y-3">
            {featuredCategories.map((category) => (
              <li key={category.id}>
                <Link
                  href={
                    category.id === "gums"
                      ? "/products#gums-experience"
                      : `/products#${category.id}`
                  }
                  className="text-sm text-ivory/70 transition-colors hover:text-amber"
                >
                  {category.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-serif text-xl text-ivory">Contact</h3>
          <ul className="mt-5 space-y-4 text-sm text-ivory/75">
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-amber" aria-hidden />
              <a
                href={`mailto:${company.email}`}
                className="transition-colors hover:text-amber"
              >
                {company.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-amber" aria-hidden />
              <a
                href={company.phoneHref}
                className="transition-colors hover:text-amber"
              >
                {company.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber" aria-hidden />
              <address className="not-italic leading-relaxed">
                {company.address.line1}
                <br />
                {company.address.line2}
                <br />
                {company.address.line3}
              </address>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-2 py-5 text-[0.8125rem] leading-relaxed text-ivory/75 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {company.name}. All rights reserved.
          </p>
          <p>Ingredient sourcing · Import · Distribution</p>
        </div>
      </div>
    </footer>
  );
}
