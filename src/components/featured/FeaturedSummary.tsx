"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, Leaf } from "lucide-react";

interface FeaturedSummaryProps {
  id: string;
  name: string;
  summary: string;
  source: string;
  properties: string[];
  applications: { id: string; label: string }[];
}

const label =
  "text-[0.75rem] font-medium uppercase tracking-[0.16em] text-[#D5A04A]";

/**
 * Compact left-column overview for the active catalogue product.
 */
export function FeaturedSummary({
  id,
  name,
  summary,
  source,
  properties,
  applications,
}: FeaturedSummaryProps) {
  const reduce = useReducedMotion();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={id}
        initial={reduce ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reduce ? undefined : { opacity: 0, y: -6 }}
        transition={{ duration: reduce ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-2xl border border-[rgba(213,160,74,0.24)] bg-[rgba(10,28,18,0.45)] px-4 py-5 sm:px-5 sm:py-5"
        aria-labelledby={`${id}-summary-heading`}
      >
        <p className={label}>Ingredient overview</p>
        <h3
          id={`${id}-summary-heading`}
          className="mt-2 font-serif text-[1.5rem] leading-tight !text-[#F5F0E8] sm:text-[1.625rem]"
        >
          {name}
        </h3>
        <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-[#F5F0E8]/85">
          {summary}
        </p>

        <div className="mt-5 flex items-start gap-2.5 border-t border-[rgba(245,240,232,0.1)] pt-4">
          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[rgba(213,160,74,0.35)] bg-[rgba(213,160,74,0.1)] text-[#D5A04A]">
            <Leaf className="h-3.5 w-3.5" aria-hidden />
          </span>
          <div className="min-w-0">
            <p className={label}>Natural source</p>
            <p className="mt-1 text-[0.9375rem] leading-snug text-[#F5F0E8]">
              {source}
            </p>
          </div>
        </div>

        <div className="mt-5">
          <p className={label}>Key properties</p>
          <ul className="mt-2.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {properties.map((property) => (
              <li
                key={property}
                className="flex items-start gap-2 text-[0.875rem] leading-snug text-[#F5F0E8]/92"
              >
                <Check
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D5A04A]"
                  strokeWidth={2.5}
                  aria-hidden
                />
                <span>{property}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5">
          <p className={label}>Common applications</p>
          <ul className="mt-2.5 flex flex-wrap gap-2">
            {applications.map((app) => (
              <li
                key={app.id}
                className="rounded-full border border-[rgba(245,240,232,0.16)] bg-[rgba(16,43,28,0.55)] px-3 py-1.5 text-[0.8125rem] font-medium text-[#F5F0E8]/90"
              >
                {app.label}
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
