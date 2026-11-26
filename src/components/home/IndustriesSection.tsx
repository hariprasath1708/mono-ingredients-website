"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Leaf, Pill, UtensilsCrossed } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import {
  StaggerChildren,
  StaggerItem,
} from "@/components/animations/StaggerChildren";

const industries = [
  {
    title: "Pharmaceuticals",
    description:
      "Ingredient sourcing conversations for pharmaceutical formulations, where grade clarity and documentation matter.",
    image: "/images/industries/pharma.jpg",
    icon: Pill,
    href: "/products",
  },
  {
    title: "Food & Beverage",
    description:
      "Functional and specialty ingredients for food systems, beverages and related formulation needs.",
    image: "/images/industries/food.jpg",
    icon: UtensilsCrossed,
    href: "/products",
  },
  {
    title: "Nutraceuticals",
    description:
      "Nutrition and wellness ingredients explored for dietary supplements and specialised applications.",
    image: "/images/industries/nutra.jpg",
    icon: Leaf,
    href: "/products",
  },
];

export function IndustriesSection() {
  return (
    <section
      className="relative overflow-hidden bg-[#F5F0E8] py-[clamp(3rem,5vw,4.75rem)]"
      aria-labelledby="industries-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_0%,rgba(213,160,74,0.08),transparent_40%)]"
        aria-hidden
      />

      <div className="container-site relative">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-[0.8125rem] font-medium uppercase tracking-[0.2em] text-[#D5A04A]">
              Industries served
            </p>
            <h2
              id="industries-heading"
              className="mt-4 font-serif text-[clamp(2.25rem,3.8vw,3rem)] leading-[1.1] text-[#102B1C]"
            >
              Supporting key industries with{" "}
              <em className="italic text-[#D5A04A]">quality ingredients</em>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-[clamp(1.0625rem,1.2vw,1.1875rem)] leading-relaxed text-[#5C5346]">
              Mono Ingredients works with businesses across pharmaceutical,
              food and nutraceutical sectors to identify suitable sourcing
              options.
            </p>
          </div>
        </Reveal>

        <StaggerChildren className="mt-10 grid gap-5 lg:grid-cols-3 lg:gap-6">
          {industries.map((item) => (
            <StaggerItem key={item.title}>
              <Link
                href={item.href}
                className="group relative block min-h-[22rem] overflow-hidden rounded-[1.5rem] border border-[rgba(16,43,28,0.08)] bg-[#102B1C] md:min-h-[24rem]"
              >
                <Image
                  src={item.image}
                  alt={`${item.title} ingredients`}
                  fill
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
                <div
                  className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,43,28,0.2)_0%,rgba(16,43,28,0.55)_45%,rgba(16,43,28,0.92)_100%)]"
                  aria-hidden
                />
                <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-7">
                  <span className="mb-auto inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(213,160,74,0.45)] bg-[rgba(16,43,28,0.45)] text-[#D5A04A] backdrop-blur-[4px]">
                    <item.icon className="h-4 w-4" aria-hidden />
                  </span>
                  <h3 className="mt-8 font-serif text-[clamp(1.625rem,2vw,2rem)] leading-tight !text-[#F5F0E8]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-[#F5F0E8]/82 md:text-[1rem]">
                    {item.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-[0.875rem] font-medium tracking-wide text-[#D5A04A]">
                    View products
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden
                    />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
