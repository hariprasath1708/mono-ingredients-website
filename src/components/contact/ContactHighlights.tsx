"use client";

import { Mail, Phone } from "lucide-react";
import {
  StaggerChildren,
  StaggerItem,
} from "@/components/animations/StaggerChildren";
import { company } from "@/data/company";

const shortcuts = [
  {
    title: "Call Our Team",
    description: company.phone,
    href: company.phoneHref,
    icon: Phone,
    label: `Call ${company.phone}`,
  },
  {
    title: "Email Us",
    description: company.email,
    href: `mailto:${company.email}`,
    icon: Mail,
    label: `Email ${company.email}`,
  },
] as const;

export function ContactHighlights() {
  return (
    <section className="border-y border-[var(--line)] bg-ivory">
      <div className="container-site py-8 md:py-10">
        <StaggerChildren className="grid gap-4 sm:grid-cols-2 sm:gap-0">
          {shortcuts.map((item, index) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.title}>
                <a
                  href={item.href}
                  aria-label={item.label}
                  className={`group flex h-full items-center gap-4 rounded-[1.15rem] px-2 py-3 transition duration-300 hover:bg-[#F3EBDD]/55 sm:rounded-none sm:px-6 sm:py-2 lg:px-10 ${
                    index > 0
                      ? "sm:border-l sm:border-[rgba(213,160,74,0.35)]"
                      : ""
                  }`}
                >
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-amber/55 text-amber transition duration-300 group-hover:border-amber group-hover:bg-amber/5">
                    <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden />
                  </span>
                  <div>
                    <h2 className="font-serif text-xl text-forest md:text-[1.55rem]">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-sm leading-relaxed text-muted md:text-[1.0625rem]">
                      {item.description}
                    </p>
                  </div>
                </a>
              </StaggerItem>
            );
          })}
        </StaggerChildren>
      </div>
    </section>
  );
}
