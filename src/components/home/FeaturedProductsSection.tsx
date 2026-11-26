"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import {
  StaggerChildren,
  StaggerItem,
} from "@/components/animations/StaggerChildren";
import { Button } from "@/components/ui/Button";
import { featuredIngredients } from "@/data/featuredIngredients";
import { getCategoryById } from "@/data/products";

const gumsCategory = getCategoryById("gums");

export function FeaturedProductsSection() {
  return (
    <section
      className="bg-[#F5F0E8] py-[clamp(3rem,5.5vw,5rem)]"
      aria-labelledby="featured-products-heading"
    >
      <div className="container-site">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-[0.8125rem] font-medium uppercase tracking-[0.2em] text-[#D5A04A]">
                Featured ingredients
              </p>
              <h2
                id="featured-products-heading"
                className="mt-3 font-serif text-[clamp(2.25rem,3.8vw,3rem)] leading-[1.08] text-[#102B1C]"
              >
                Ingredients for every possibility.
              </h2>
              <p className="mt-4 text-[clamp(1.0625rem,1.2vw,1.1875rem)] leading-relaxed text-[#5C5346]">
                Five featured ingredient families from our sourcing portfolio,
                plus gums with a dedicated interactive experience. Availability
                and grade are confirmed during enquiry.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="flex flex-wrap gap-3 self-start">
              <Button href="/featured-ingredients" variant="secondary">
                Open Showcase
              </Button>
              <Button href="/products" variant="secondary" className="bg-white">
                Explore All Products
              </Button>
            </div>
          </Reveal>
        </div>

        <StaggerChildren className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {featuredIngredients.map((ingredient, index) => (
            <StaggerItem key={ingredient.id}>
              <Link
                href={`/featured-ingredients?item=${ingredient.id}`}
                className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-[1.35rem] border border-[rgba(16,43,28,0.1)] bg-white transition-all duration-300 hover:border-[rgba(213,160,74,0.55)] hover:shadow-[0_18px_40px_rgba(16,43,28,0.08)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={ingredient.thumbnail}
                    alt={`${ingredient.name} ingredient`}
                    fill
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.06]"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#102B1C]/50 via-transparent to-transparent"
                    aria-hidden
                  />
                  <span className="absolute left-4 top-4 rounded-full border border-[rgba(213,160,74,0.35)] bg-[rgba(16,43,28,0.72)] px-3 py-1 text-[0.75rem] tracking-[0.08em] text-[#F5F0E8] backdrop-blur-[4px]">
                    0{index + 1}
                  </span>
                </div>
                <div className="flex flex-1 items-start justify-between gap-3 px-5 py-5 md:px-6 md:py-6">
                  <div className="min-w-0">
                    <h3 className="font-serif text-[1.5rem] leading-tight text-[#102B1C] md:text-[1.625rem]">
                      {ingredient.name}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-[0.9375rem] leading-relaxed text-[#5C5346]">
                      {ingredient.summary}
                    </p>
                  </div>
                  <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[rgba(213,160,74,0.45)] text-[#D5A04A] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}

          {gumsCategory ? (
            <StaggerItem key={gumsCategory.id}>
              <Link
                href="/products#gums-experience"
                className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-[1.35rem] border border-[rgba(16,43,28,0.1)] bg-white transition-all duration-300 hover:border-[rgba(213,160,74,0.55)] hover:shadow-[0_18px_40px_rgba(16,43,28,0.08)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={gumsCategory.image}
                    alt={`${gumsCategory.name} interactive experience`}
                    fill
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.06]"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#102B1C]/50 via-transparent to-transparent"
                    aria-hidden
                  />
                  <span className="absolute left-4 top-4 rounded-full border border-[rgba(213,160,74,0.35)] bg-[rgba(16,43,28,0.72)] px-3 py-1 text-[0.75rem] tracking-[0.08em] text-[#F5F0E8] backdrop-blur-[4px]">
                    Interactive
                  </span>
                </div>
                <div className="flex flex-1 items-start justify-between gap-3 px-5 py-5 md:px-6 md:py-6">
                  <div className="min-w-0">
                    <h3 className="font-serif text-[1.5rem] leading-tight text-[#102B1C] md:text-[1.625rem]">
                      {gumsCategory.name}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-[0.9375rem] leading-relaxed text-[#5C5346]">
                      {gumsCategory.description} Open the dedicated gums
                      interactive experience.
                    </p>
                  </div>
                  <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[rgba(213,160,74,0.45)] text-[#D5A04A] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ) : null}
        </StaggerChildren>
      </div>
    </section>
  );
}
