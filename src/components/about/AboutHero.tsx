"use client";

import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef } from "react";
import { company } from "@/data/company";

const easeOut = [0.22, 1, 0.36, 1] as const;

export function AboutHero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 28]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-ivory pt-[5.1rem] pb-10 md:pb-12 lg:pb-14"
    >
      <svg
        className="pointer-events-none absolute inset-0 z-[1] hidden h-full w-full lg:block"
        viewBox="0 0 1440 620"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden
      >
        <motion.path
          d="M70 470C55 290 175 110 420 60"
          stroke="#D5A04A"
          strokeWidth="1.25"
          strokeOpacity="0.7"
          strokeLinecap="round"
          initial={reduce ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.35, ease: easeOut }}
        />
        <motion.path
          d="M820 40C1020 20 1180 90 1280 210C1360 305 1375 410 1320 520"
          stroke="#D5A04A"
          strokeWidth="1.35"
          strokeOpacity="0.65"
          strokeLinecap="round"
          initial={reduce ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.55, delay: 0.15, ease: easeOut }}
        />
      </svg>

      <div className="relative z-[2] container-site grid items-center gap-8 md:gap-10 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:gap-12 xl:gap-16">
        <div className="max-w-xl lg:max-w-none">
          <motion.p
            className="eyebrow !justify-start"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <span className="gold-line" aria-hidden />
            About Us
          </motion.p>

          <motion.h1
            className="mt-4 max-w-xl font-serif text-[clamp(2.55rem,5vw,4.25rem)] leading-[1.06] tracking-[-0.03em] text-forest"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: easeOut }}
          >
            Building Trusted Ingredient Partnerships.
          </motion.h1>

          <motion.p
            className="mt-5 max-w-md text-[clamp(1.0625rem,1.2vw,1.1875rem)] leading-[1.75] text-muted"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18 }}
          >
            {company.shortName} specialises in global ingredient sourcing, import
            and distribution for pharmaceutical, food and nutraceutical
            businesses.
          </motion.p>

          <motion.div
            className="mt-7 flex flex-wrap items-center gap-3"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24 }}
          >
            <Link href="/products" className="btn btn-primary">
              <span>Explore Products</span>
              <span aria-hidden>→</span>
            </Link>
            <Link href="/contact" className="btn btn-secondary !bg-ivory">
              <span>Contact Us</span>
              <span aria-hidden>→</span>
            </Link>
          </motion.div>
        </div>

        <motion.div
          className="relative"
          initial={reduce ? false : { opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.05, delay: 0.12, ease: easeOut }}
        >
          <motion.div
            style={{ y: imageY }}
            className="relative aspect-[5/4] overflow-hidden rounded-[1.5rem] shadow-[0_24px_60px_rgba(16,43,28,0.12)] md:rounded-[1.75rem] lg:aspect-[4/3]"
          >
            <Image
              src="/images/hero-landscape-ingredients.webp"
              alt="Premium ingredient powders, botanicals and sourcing materials"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover object-[55%_40%]"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
