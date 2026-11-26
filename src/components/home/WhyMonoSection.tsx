"use client";

import { Focus, HeartHandshake, Network, Users } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import {
  StaggerChildren,
  StaggerItem,
} from "@/components/animations/StaggerChildren";

const reasons = [
  {
    title: "Focused Ingredient Sourcing",
    description:
      "We concentrate on understanding your ingredient requirements and identifying suitable sourcing options.",
    icon: Focus,
  },
  {
    title: "Customer-Focused Approach",
    description:
      "Different industries need different priorities. We align sourcing conversations with your formulation and procurement needs.",
    icon: Users,
  },
  {
    title: "Supplier Coordination",
    description:
      "We help clarify specifications, documentation and commercial details with relevant supply channels.",
    icon: Network,
  },
  {
    title: "Long-Term Business Relationships",
    description:
      "Our aim is to build enduring partnerships through transparent coordination and responsive communication.",
    icon: HeartHandshake,
  },
];

export function WhyMonoSection() {
  return (
    <section
      className="relative overflow-hidden border-y border-[rgba(213,160,74,0.22)] bg-[#102B1C]"
      aria-labelledby="why-mono-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_0%,rgba(213,160,74,0.12),transparent_42%),radial-gradient(ellipse_at_90%_80%,rgba(245,240,232,0.04),transparent_40%)]"
        aria-hidden
      />

      <div className="container-site relative py-[clamp(3rem,5.5vw,5rem)]">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-[0.8125rem] font-medium uppercase tracking-[0.2em] text-[#D5A04A]">
              Why Mono Ingredients
            </p>
            <h2
              id="why-mono-heading"
              className="mt-3 font-serif text-[clamp(2.25rem,3.8vw,3rem)] leading-[1.08] !text-[#F5F0E8]"
            >
              A sourcing partner built around clarity and collaboration.
            </h2>
            <p className="mt-4 text-[clamp(1.0625rem,1.2vw,1.1875rem)] leading-relaxed text-[#F5F0E8]/78">
              We do not invent claims. What we offer is a structured approach to
              ingredient sourcing, import and distribution.
            </p>
          </div>
        </Reveal>

        <StaggerChildren className="mt-10 grid gap-4 md:grid-cols-2 lg:gap-5">
          {reasons.map((item) => (
            <StaggerItem key={item.title}>
              <article className="flex h-full gap-4 rounded-2xl border border-[rgba(213,160,74,0.26)] bg-[rgba(10,28,18,0.5)] px-5 py-6 sm:gap-5 sm:px-6 sm:py-7">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[rgba(213,160,74,0.4)] bg-[rgba(213,160,74,0.1)] text-[#D5A04A]">
                  <item.icon className="h-5 w-5" strokeWidth={1.5} aria-hidden />
                </span>
                <div className="min-w-0">
                  <h3 className="font-serif text-[1.375rem] leading-tight !text-[#F5F0E8] sm:text-[1.5rem]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-[#F5F0E8]/8 sm:text-[1rem]">
                    {item.description}
                  </p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
