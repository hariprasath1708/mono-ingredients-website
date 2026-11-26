"use client";

import Image from "next/image";
import {
  Briefcase,
  Check,
  Layers,
  Megaphone,
  ShoppingCart,
  UserRound,
} from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import {
  StaggerChildren,
  StaggerItem,
} from "@/components/animations/StaggerChildren";
import { CareersForm } from "@/components/careers/CareersForm";
import { CareersHero } from "@/components/careers/CareersHero";

const culture = [
  "Clear communication and accountability",
  "Respect for customers, suppliers and colleagues",
  "Curiosity about ingredients and industry needs",
  "A practical, solution-oriented mindset",
];

const opportunities = [
  { label: "Business Development", icon: Briefcase },
  { label: "Customer Coordination", icon: UserRound },
  { label: "Procurement Support", icon: ShoppingCart },
  { label: "Operations & Logistics Coordination", icon: Layers },
  { label: "Marketing & Communications", icon: Megaphone },
] as const;

export function CareersContent() {
  return (
    <main className="bg-ivory">
      <CareersHero />

      {/* Our Work Culture */}
      <section className="section-tight relative overflow-hidden bg-ivory pt-2 md:pt-3">
        <div className="container-site">
          <Reveal>
            <div className="relative overflow-hidden rounded-[1.5rem] bg-[#F3EBDD] px-6 py-8 shadow-[0_14px_40px_rgba(16,43,28,0.05)] md:rounded-[1.75rem] md:px-8 md:py-10 lg:px-10 lg:py-11 xl:px-12">
              <div
                className="pointer-events-none absolute -left-6 bottom-0 top-0 hidden w-[28%] opacity-40 md:block"
                aria-hidden
              >
                <Image
                  src="/images/careers/openings-accent.webp"
                  alt=""
                  fill
                  className="object-cover object-left"
                  sizes="280px"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#F3EBDD]/35 to-[#F3EBDD]" />
              </div>

              <div className="relative grid items-start gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.15fr)] lg:gap-14 xl:gap-20">
                <div>
                  <p className="eyebrow !justify-start">
                    <span className="gold-line" aria-hidden />
                    Our Work Culture
                  </p>
                  <h2 className="mt-4 max-w-md font-serif text-[clamp(2.1rem,3.5vw,2.85rem)] leading-[1.1] text-forest">
                    Professional, collaborative and customer-minded.
                  </h2>
                </div>

                <ul className="space-y-4 md:space-y-5">
                  {culture.map((item) => (
                    <li key={item} className="flex items-start gap-3.5">
                      <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-amber/65 bg-ivory/60 text-amber">
                        <Check
                          className="h-3.5 w-3.5"
                          strokeWidth={2.2}
                          aria-hidden
                        />
                      </span>
                      <span className="pt-0.5 text-[1.0625rem] leading-relaxed text-charcoal md:text-[1.125rem]">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Areas of Opportunity */}
      <section
        id="areas-of-opportunity"
        className="section-tight scroll-mt-24 bg-ivory"
      >
        <div className="container-site">
          <Reveal>
            <div className="relative overflow-hidden rounded-[1.5rem] bg-forest px-6 py-10 shadow-[0_22px_55px_rgba(16,43,28,0.18)] md:rounded-[1.75rem] md:px-10 md:py-12 xl:px-12 xl:py-14">
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.18]"
                aria-hidden
              >
                <Image
                  src="/images/careers/openings-accent.webp"
                  alt=""
                  fill
                  className="object-cover object-right"
                  sizes="100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-forest via-forest/94 to-forest/78" />
              </div>

              <div className="relative grid gap-9 lg:grid-cols-[0.88fr_1.22fr] lg:items-center lg:gap-12 xl:gap-14">
                <div>
                  <p className="eyebrow !justify-start text-amber">
                    <span className="gold-line" aria-hidden />
                    Areas of Opportunity
                  </p>
                  <h2 className="mt-4 max-w-md font-serif text-[clamp(2.05rem,3.3vw,2.75rem)] leading-[1.1] !text-ivory">
                    Roles we may explore as the business grows.
                  </h2>
                  <p className="mt-4 max-w-sm text-[0.9375rem] leading-relaxed text-ivory/80 md:text-[1rem]">
                    These are potential functional areas, not confirmed job
                    vacancies.
                  </p>
                </div>

                <StaggerChildren className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {opportunities.map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <StaggerItem
                        key={item.label}
                        className={
                          index === 3
                            ? "sm:col-span-1 lg:col-start-1"
                            : undefined
                        }
                      >
                        <article className="group flex h-full min-h-[5rem] items-center gap-3.5 rounded-2xl border border-amber/50 bg-white/[0.03] px-4 py-5 transition duration-300 hover:border-amber hover:bg-white/[0.06]">
                          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-amber/55 text-amber transition group-hover:border-amber">
                            <Icon
                              className="h-4 w-4"
                              strokeWidth={1.5}
                              aria-hidden
                            />
                          </span>
                          <p className="text-[0.9375rem] leading-snug text-ivory/90 md:text-[1rem]">
                            {item.label}
                          </p>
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

      {/* Application Enquiry — no Current Openings section */}
      <section
        id="application-enquiry"
        className="section-tight scroll-mt-24 bg-ivory pb-[clamp(3rem,6vw,4.75rem)]"
      >
        <div className="container-site">
          <Reveal>
            <div className="rounded-[1.5rem] border border-[rgba(213,160,74,0.28)] bg-[#F8F3EA] p-6 shadow-[0_18px_50px_rgba(16,43,28,0.06)] md:rounded-[1.75rem] md:p-8 lg:p-10 xl:p-12">
              <h2 className="font-serif text-[clamp(2rem,3.2vw,2.65rem)] leading-[1.1] text-forest">
                Application Enquiry
              </h2>
              <p className="mt-3 max-w-2xl text-[clamp(1rem,1.05vw,1.125rem)] leading-relaxed text-muted">
                Share your details with us. We&apos;ll keep your profile on file
                and contact you when a suitable opportunity becomes available.
              </p>
              <div className="mt-7 md:mt-8">
                <CareersForm />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
