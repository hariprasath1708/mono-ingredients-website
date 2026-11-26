"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { CinematicIngredientHero } from "@/components/cinematic/CinematicIngredientHero";
import { HeroIngredientHotspots } from "@/components/home/HeroIngredientHotspots";
import { Button } from "@/components/ui/Button";

export function HeroSection() {
  const reduce = useReducedMotion();

  return (
    <section className="relative h-[100svh] min-h-[640px] overflow-hidden bg-[#102B1C]">
      <CinematicIngredientHero reducedMotion={Boolean(reduce)} />

      {/* Readability veil — keeps brand copy legible without covering the product field */}
      <div
        className="pointer-events-none absolute inset-0 z-[5] bg-[linear-gradient(180deg,rgba(16,43,28,0.84)_0%,rgba(16,43,28,0.52)_36%,rgba(16,43,28,0.18)_62%,rgba(16,43,28,0.4)_100%)] md:bg-[linear-gradient(90deg,rgba(16,43,28,0.92)_0%,rgba(16,43,28,0.78)_24%,rgba(16,43,28,0.38)_44%,rgba(16,43,28,0.1)_60%,transparent_72%),linear-gradient(180deg,rgba(16,43,28,0.4)_0%,transparent_18%,transparent_84%,rgba(16,43,28,0.48)_100%)]"
        aria-hidden
      />

      <HeroIngredientHotspots />

      <div className="pointer-events-none relative z-[7] mx-auto flex h-full w-full max-w-[1760px] items-center px-[clamp(1.25rem,4vw,3.5rem)] pb-16 pt-[5.5rem] md:pb-20 md:pt-[5.8rem]">
        <div className="max-w-[36rem] lg:max-w-[40rem]">
          <motion.p
            className="flex items-center gap-3 text-[0.8125rem] font-medium uppercase tracking-[0.22em] text-[#D5A04A]"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
          >
            Global ingredient sourcing partner
            <span
              className="hidden h-px w-12 bg-[#D5A04A]/70 sm:block"
              aria-hidden
            />
          </motion.p>

          <h1 className="mt-5 font-serif text-[clamp(3rem,6.8vw,5.25rem)] leading-[1.0] tracking-[-0.035em] !text-[#F5F0E8]">
            <motion.span
              className="block text-balance !text-[#F5F0E8]"
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.9,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              Premium Ingredients.
            </motion.span>
            <motion.em
              className="mt-1 block font-serif italic !text-[#D5A04A]"
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.95, delay: reduce ? 0 : 0.55 }}
            >
              Infinite Possibilities.
            </motion.em>
          </h1>

          <motion.p
            className="mt-6 max-w-[32rem] text-[clamp(1.0625rem,1.3vw,1.25rem)] leading-[1.7] text-[#F5F0E8]/84"
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: reduce ? 0 : 1.05 }}
          >
            Your trusted partner in global ingredient sourcing, import and
            distribution for pharmaceutical, food and nutraceutical industries.
          </motion.p>

          <motion.div
            className="pointer-events-auto mt-8 flex flex-wrap gap-3"
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: reduce ? 0 : 1.35 }}
          >
            <Button
              href="/products"
              variant="primary"
              className="border border-[rgba(245,240,232,0.35)] shadow-[0_10px_30px_rgba(0,0,0,0.25)]"
            >
              Explore Our Products
            </Button>
            <Button href="/about" variant="secondary-light" showArrow={false}>
              Discover Mono
            </Button>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#capabilities"
        className="absolute bottom-6 left-1/2 z-[8] flex -translate-x-1/2 flex-col items-center gap-1 text-[#F5F0E8]/70 transition-colors hover:text-[#D5A04A]"
        aria-label="Scroll to capabilities"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: reduce ? 0 : 1.8, duration: 0.8 }}
      >
        <span className="flex h-10 w-6 items-start justify-center rounded-full border border-[rgba(245,240,232,0.35)] pt-2">
          <motion.span
            animate={reduce ? undefined : { y: [0, 6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="h-3.5 w-3.5" aria-hidden />
          </motion.span>
        </span>
      </motion.a>
    </section>
  );
}
