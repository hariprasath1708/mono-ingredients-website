"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import type { GumIngredient } from "@/data/gums";
import { cn } from "@/lib/utils";

interface GumDetailsProps {
  gum: GumIngredient;
}

const sectionLabel =
  "text-[0.8125rem] font-medium uppercase tracking-[0.18em] text-[#D5A04A]";

/**
 * Full-width B2B information band below the gums showcase.
 * Property cards, F&B applications, soft specs and enquiry CTA.
 */
export function GumDetails({ gum }: GumDetailsProps) {
  const reduce = useReducedMotion();
  const details = gum.details;

  return (
    <div className="mt-12 border-t border-[rgba(213,160,74,0.22)] pt-10 lg:mt-14 lg:pt-12">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={gum.id}
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: reduce ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="min-h-[28rem]"
        >
          <div className="mb-8 max-w-2xl">
            <p className={sectionLabel}>Technical profile</p>
            <h3 className="mt-2 font-serif text-[clamp(1.75rem,2.8vw,2.35rem)] leading-tight !text-[#F5F0E8]">
              {gum.name} — sourcing overview
            </h3>
          </div>

          <div className="grid gap-8 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] xl:gap-10">
            <div className="space-y-8">
              <section aria-labelledby={`${gum.id}-property-cards`}>
                <h4 id={`${gum.id}-property-cards`} className={sectionLabel}>
                  Key properties
                </h4>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {details.propertyCards.map((card) => (
                    <li
                      key={card.title}
                      className="rounded-2xl border border-[rgba(213,160,74,0.26)] bg-[rgba(10,28,18,0.5)] px-4 py-4 sm:px-5 sm:py-5"
                    >
                      <p className="font-serif text-[1.25rem] leading-tight !text-[#D5A04A]">
                        {card.title}
                      </p>
                      <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#F5F0E8]/88">
                        {card.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby={`${gum.id}-food-apps`}>
                <h4 id={`${gum.id}-food-apps`} className={sectionLabel}>
                  Applications
                </h4>
                <ul className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {details.foodApplications.map((app) => (
                    <li
                      key={app}
                      className="flex items-center gap-2.5 rounded-xl border border-[rgba(245,240,232,0.14)] bg-[rgba(16,43,28,0.5)] px-3 py-2.5"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[rgba(213,160,74,0.16)] text-[#D5A04A]">
                        <Check className="h-3 w-3" strokeWidth={2.5} aria-hidden />
                      </span>
                      <span className="text-[0.875rem] font-medium leading-snug text-[#F5F0E8] sm:text-[0.9375rem]">
                        {app}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <div className="flex flex-col gap-6">
              <section
                aria-labelledby={`${gum.id}-specs`}
                className="rounded-2xl border border-[rgba(213,160,74,0.26)] bg-[rgba(10,28,18,0.5)] px-5 py-5 sm:px-6 sm:py-6"
              >
                <h4 id={`${gum.id}-specs`} className={sectionLabel}>
                  Typical specifications
                </h4>
                <dl className="mt-4 divide-y divide-[rgba(245,240,232,0.1)] border-y border-[rgba(245,240,232,0.1)]">
                  {details.typicalSpecs.map((row) => (
                    <div
                      key={row.label}
                      className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-3 py-2.5"
                    >
                      <dt className="text-[0.75rem] font-medium uppercase tracking-[0.12em] text-[#D5A04A]/95">
                        {row.label}
                      </dt>
                      <dd
                        className={cn(
                          "text-[0.9375rem] leading-snug text-[#F5F0E8]",
                        )}
                      >
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-3 text-[0.8125rem] leading-relaxed text-[#F5F0E8]/80 sm:text-[0.875rem]">
                  Enquiry-based values only — exact grades and certificates are
                  confirmed during enquiry.
                </p>
              </section>

              <div className="rounded-2xl border border-[rgba(213,160,74,0.35)] bg-[rgba(213,160,74,0.1)] px-5 py-5 sm:px-6 sm:py-6">
                <p className={sectionLabel}>Next step</p>
                <p className="mt-2 font-serif text-[1.5rem] leading-tight !text-[#F5F0E8]">
                  Request information
                </p>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#F5F0E8]/8">
                  Share your grade, application and volume requirements for{" "}
                  {gum.name.toLowerCase()}.
                </p>
                <Link
                  href="/contact"
                  className="mt-4 inline-flex items-center justify-center gap-2 rounded-full border border-[#D5A04A] bg-[#D5A04A] px-6 py-3 text-[0.9375rem] font-medium tracking-wide text-[#102B1C] transition-colors duration-300 hover:bg-[#E0B56A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D5A04A]"
                >
                  Contact our team
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
