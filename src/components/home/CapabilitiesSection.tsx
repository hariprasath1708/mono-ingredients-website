"use client";

import {
  Globe2,
  Handshake,
  PackageCheck,
  Ship,
  Truck,
} from "lucide-react";
import {
  StaggerChildren,
  StaggerItem,
} from "@/components/animations/StaggerChildren";

const capabilities = [
  {
    title: "Global Sourcing",
    detail: "Connecting requirements with suitable supply channels worldwide.",
    icon: Globe2,
  },
  {
    title: "Ingredient Import",
    detail: "Coordinating import pathways aligned to confirmed specifications.",
    icon: Ship,
  },
  {
    title: "Distribution Support",
    detail: "Supporting delivery planning once commercial terms are agreed.",
    icon: Truck,
  },
  {
    title: "Quality-Conscious Procurement",
    detail: "Clarifying grades, documents and quality expectations early.",
    icon: PackageCheck,
  },
  {
    title: "Customer Partnerships",
    detail: "Building lasting relationships through clear communication.",
    icon: Handshake,
  },
];

export function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      className="relative overflow-hidden border-y border-[rgba(213,160,74,0.28)] bg-[#102B1C]"
      aria-labelledby="capabilities-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_10%_0%,rgba(213,160,74,0.12),transparent_42%),radial-gradient(ellipse_at_90%_100%,rgba(245,240,232,0.04),transparent_40%)]"
        aria-hidden
      />

      <div className="container-site relative py-[clamp(2.5rem,4.5vw,3.75rem)]">
        <div className="mb-8 max-w-2xl">
          <p className="text-[0.8125rem] font-medium uppercase tracking-[0.2em] text-[#D5A04A]">
            Ingredient sourcing capabilities
          </p>
          <h2
            id="capabilities-heading"
            className="mt-3 font-serif text-[clamp(1.875rem,3vw,2.5rem)] leading-tight !text-[#F5F0E8]"
          >
            How we support procurement conversations
          </h2>
        </div>

        <StaggerChildren className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
          {capabilities.map((item) => (
            <StaggerItem key={item.title}>
              <article className="group flex h-full flex-col gap-3 rounded-2xl border border-[rgba(213,160,74,0.26)] bg-[rgba(10,28,18,0.45)] px-4 py-5 transition-colors duration-300 hover:border-[#D5A04A]/55 sm:px-5 sm:py-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(213,160,74,0.4)] text-[#D5A04A] transition-transform duration-500 group-hover:-translate-y-0.5">
                  <item.icon
                    className="h-[1.15rem] w-[1.15rem]"
                    strokeWidth={1.4}
                    aria-hidden
                  />
                </span>
                <h3 className="font-serif text-[1.1875rem] leading-snug !text-[#F5F0E8]">
                  {item.title}
                </h3>
                <p className="text-[0.875rem] leading-relaxed text-[#F5F0E8]/72 sm:text-[0.9375rem]">
                  {item.detail}
                </p>
              </article>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
