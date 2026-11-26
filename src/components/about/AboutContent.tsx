"use client";

import Image from "next/image";
import {
  Globe2,
  Handshake,
  Leaf,
  MessageCircle,
  Package,
  Ship,
  Target,
  Users,
} from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import {
  StaggerChildren,
  StaggerItem,
} from "@/components/animations/StaggerChildren";
import { AboutCta } from "@/components/about/AboutCta";
import { AboutHero } from "@/components/about/AboutHero";
import { company } from "@/data/company";

const whatWeDo = [
  {
    title: "Ingredient Sourcing",
    description:
      "Identify suitable sourcing opportunities aligned to customer requirements, applications and specifications.",
    icon: Globe2,
  },
  {
    title: "Import",
    description:
      "Coordinate import-related supply conversations so customers can evaluate practical options with clarity.",
    icon: Ship,
  },
  {
    title: "Distribution",
    description:
      "Support distribution needs through customer-oriented procurement discussions and supply coordination.",
    icon: Package,
  },
] as const;

const industries = [
  {
    title: "Pharmaceutical",
    description:
      "Ingredient support for pharmaceutical formulation and related sourcing conversations.",
    image: "/images/industries/pharma.jpg",
    alt: "Pharmaceutical ingredient materials",
  },
  {
    title: "Food",
    description:
      "Food-industry ingredient sourcing for formulation, processing and commercial requirements.",
    image: "/images/industries/food.jpg",
    alt: "Food ingredient powders and materials",
  },
  {
    title: "Nutraceutical",
    description:
      "Nutraceutical ingredient options for specialised nutrition and related applications.",
    image: "/images/industries/nutra.jpg",
    alt: "Nutraceutical ingredient materials",
  },
] as const;

const whyMono = [
  {
    title: "Professional communication",
    description:
      "Clear discussions around requirements, specifications and next steps.",
    icon: MessageCircle,
  },
  {
    title: "Customer-focused approach",
    description:
      "Sourcing conversations shaped around each customer’s practical needs.",
    icon: Users,
  },
  {
    title: "Ingredient knowledge",
    description:
      "Focused attention on ingredient categories, applications and supply options.",
    icon: Leaf,
  },
  {
    title: "Reliable business relationships",
    description:
      "Long-term partnership thinking with customers and supply connections.",
    icon: Handshake,
  },
] as const;

export function AboutContent() {
  return (
    <main className="bg-ivory">
      <AboutHero />

      {/* Company Story */}
      <section className="section-tight bg-ivory pt-2 md:pt-3">
        <div className="container-site">
          <Reveal>
            <div className="relative overflow-hidden rounded-[1.5rem] bg-[#F3EBDD] px-6 py-8 shadow-[0_14px_40px_rgba(16,43,28,0.05)] md:rounded-[1.75rem] md:px-8 md:py-10 lg:px-10 lg:py-11 xl:px-12">
              <div className="relative grid items-start gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.15fr)] lg:gap-14 xl:gap-20">
                <div>
                  <p className="eyebrow !justify-start">
                    <span className="gold-line" aria-hidden />
                    Company Story
                  </p>
                  <h2 className="mt-4 max-w-md font-serif text-[clamp(2.1rem,3.5vw,2.85rem)] leading-[1.1] text-forest">
                    A focused ingredient sourcing business.
                  </h2>
                </div>

                <div className="space-y-5">
                  <p className="text-[clamp(1.0625rem,1.1vw,1.1875rem)] leading-relaxed text-charcoal/85">
                    {company.name} specialises in the global sourcing, import and
                    distribution of ingredients. We support businesses that need
                    a clear, coordinated path from ingredient requirements to
                    suitable supply options across pharmaceutical, food and
                    nutraceutical applications.
                  </p>
                  <p className="text-[clamp(1.0625rem,1.1vw,1.1875rem)] leading-relaxed text-charcoal/85">
                    Our work centres on supplier coordination, specification
                    clarity and customer-oriented procurement conversations —
                    helping buyers evaluate options without unnecessary
                    complexity.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-tight bg-ivory">
        <div className="container-site grid gap-5 md:grid-cols-2 md:gap-6">
          <Reveal>
            <article className="group relative min-h-[300px] overflow-hidden rounded-[1.5rem] bg-forest p-8 shadow-[0_18px_45px_rgba(16,43,28,0.12)] md:min-h-[360px] md:p-10 lg:p-11">
              <div className="pointer-events-none absolute inset-y-0 right-0 w-[48%] opacity-25 transition duration-500 group-hover:opacity-35">
                <Image
                  src="/images/industries/nutra.jpg"
                  alt=""
                  fill
                  sizes="30vw"
                  className="object-cover object-center"
                  aria-hidden
                />
                <div className="absolute inset-0 bg-gradient-to-l from-transparent to-forest" />
              </div>
              <div className="relative z-[1]">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-amber/50 text-amber">
                  <Leaf className="h-5 w-5" aria-hidden />
                </span>
                <p className="eyebrow mt-6 !justify-start text-amber">
                  <span className="gold-line" aria-hidden />
                  Our Vision
                </p>
                <p className="mt-4 max-w-md font-serif text-[1.45rem] leading-snug text-ivory md:text-[1.75rem]">
                  {company.vision}
                </p>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.1}>
            <article className="group relative min-h-[300px] overflow-hidden rounded-[1.5rem] border border-[rgba(213,160,74,0.28)] bg-[#F7F1E6] p-8 transition duration-300 hover:border-[var(--line-gold)] md:min-h-[360px] md:p-10 lg:p-11">
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[42%] opacity-20 transition duration-500 group-hover:opacity-30">
                <Image
                  src="/images/industries/food.jpg"
                  alt=""
                  fill
                  sizes="30vw"
                  className="object-cover object-bottom"
                  aria-hidden
                />
                <div className="absolute inset-0 bg-gradient-to-t from-transparent to-[#F7F1E6]" />
              </div>
              <div className="relative z-[1]">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-amber/60 text-amber">
                  <Target className="h-5 w-5" aria-hidden />
                </span>
                <p className="eyebrow mt-6 !justify-start">
                  <span className="gold-line" aria-hidden />
                  Our Mission
                </p>
                <p className="mt-4 max-w-md font-serif text-[1.45rem] leading-snug text-forest md:text-[1.75rem]">
                  {company.mission}
                </p>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      {/* What We Do */}
      <section className="section-tight bg-ivory">
        <div className="container-site">
          <Reveal>
            <p className="eyebrow !justify-start">
              <span className="gold-line" aria-hidden />
              What We Do
            </p>
            <h2 className="mt-4 max-w-2xl font-serif text-[clamp(2.1rem,3.5vw,2.85rem)] leading-[1.1] text-forest">
              Sourcing, import and distribution — coordinated with clarity.
            </h2>
          </Reveal>

          <StaggerChildren className="mt-8 grid gap-4 md:mt-10 md:grid-cols-3 md:gap-5">
            {whatWeDo.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title}>
                  <article className="flex h-full flex-col rounded-[1.35rem] border border-[rgba(213,160,74,0.28)] bg-[#F8F3EA] p-6 shadow-[0_12px_36px_rgba(16,43,28,0.04)] md:p-7">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-amber/55 text-amber">
                      <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden />
                    </span>
                    <h3 className="mt-5 font-serif text-[1.45rem] text-forest md:text-[1.6rem]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted md:text-[1rem]">
                      {item.description}
                    </p>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerChildren>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="section-tight bg-ivory">
        <div className="container-site">
          <Reveal>
            <p className="eyebrow !justify-start">
              <span className="gold-line" aria-hidden />
              Industries We Serve
            </p>
            <h2 className="mt-4 max-w-2xl font-serif text-[clamp(2.1rem,3.5vw,2.85rem)] leading-[1.1] text-forest">
              Supporting pharmaceutical, food and nutraceutical businesses.
            </h2>
          </Reveal>

          <StaggerChildren className="mt-8 grid gap-4 sm:grid-cols-2 md:mt-10 lg:grid-cols-3 lg:gap-5">
            {industries.map((item) => (
              <StaggerItem key={item.title}>
                <article className="group overflow-hidden rounded-[1.35rem] border border-[var(--line)] bg-white shadow-[0_12px_36px_rgba(16,43,28,0.04)]">
                  <div className="relative aspect-[16/11] overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover transition duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-5 md:p-6">
                    <h3 className="font-serif text-[1.4rem] text-forest md:text-[1.55rem]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted md:text-[1rem]">
                      {item.description}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* Why Mono Ingredients */}
      <section className="section-tight bg-ivory">
        <div className="container-site">
          <Reveal>
            <div className="relative overflow-hidden rounded-[1.5rem] bg-forest px-6 py-10 shadow-[0_22px_55px_rgba(16,43,28,0.18)] md:rounded-[1.75rem] md:px-10 md:py-12 xl:px-12 xl:py-14">
              <div className="relative grid gap-9 lg:grid-cols-[0.85fr_1.25fr] lg:items-center lg:gap-12">
                <div>
                  <p className="eyebrow !justify-start text-amber">
                    <span className="gold-line" aria-hidden />
                    Why Mono Ingredients
                  </p>
                  <h2 className="mt-4 max-w-md font-serif text-[clamp(2.05rem,3.3vw,2.75rem)] leading-[1.1] !text-ivory">
                    A practical, relationship-led sourcing partner.
                  </h2>
                  <p className="mt-4 max-w-sm text-[0.9375rem] leading-relaxed text-ivory/80 md:text-[1rem]">
                    We focus on clarity, coordination and long-term commercial
                    relationships — without unsupported claims or guarantees.
                  </p>
                </div>

                <StaggerChildren className="grid gap-3 sm:grid-cols-2">
                  {whyMono.map((item) => {
                    const Icon = item.icon;
                    return (
                      <StaggerItem key={item.title}>
                        <article className="flex h-full gap-3.5 rounded-2xl border border-amber/45 bg-white/[0.03] px-4 py-5 transition duration-300 hover:border-amber hover:bg-white/[0.06]">
                          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-amber/55 text-amber">
                            <Icon
                              className="h-4 w-4"
                              strokeWidth={1.5}
                              aria-hidden
                            />
                          </span>
                          <div>
                            <h3 className="text-[0.98rem] font-medium text-ivory">
                              {item.title}
                            </h3>
                            <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-ivory/80">
                              {item.description}
                            </p>
                          </div>
                        </article>
                      </StaggerItem>
                    );
                  })}
                </StaggerChildren>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <AboutCta />
    </main>
  );
}
