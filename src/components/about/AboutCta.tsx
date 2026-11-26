"use client";

import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";

export function AboutCta() {
  return (
    <section className="bg-ivory pb-[clamp(2.75rem,5vw,4.25rem)]">
      <div className="container-site">
        <Reveal>
          <div className="relative overflow-hidden rounded-[1.5rem] bg-forest px-6 py-10 shadow-[0_22px_55px_rgba(16,43,28,0.18)] md:rounded-[1.75rem] md:px-10 md:py-12 xl:px-12 xl:py-14">
            <div
              className="pointer-events-none absolute -right-10 -bottom-16 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(63,107,69,0.45),transparent_70%)] blur-xl"
              aria-hidden
            />
            <div className="relative grid items-center gap-8 lg:grid-cols-[1.2fr_auto] lg:gap-10">
              <div className="text-center lg:text-left">
                <h2 className="font-serif text-[clamp(2.15rem,3.5vw,2.75rem)] leading-[1.1] text-ivory">
                  Looking for the{" "}
                  <em className="italic text-amber">Right Ingredient?</em>
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-ivory/75 md:text-base lg:mx-0">
                  Explore our ingredient catalogue or share your requirements —
                  our team can help discuss suitable sourcing options.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-end">
                <Link
                  href="/products"
                  className="btn !border-ivory/35 !bg-transparent !text-ivory hover:!border-amber hover:!text-amber"
                >
                  <span>Browse Products</span>
                  <span aria-hidden>→</span>
                </Link>
                <Link
                  href="/contact"
                  className="btn !bg-ivory !text-forest hover:!bg-sand-soft"
                >
                  <span>Contact Mono</span>
                  <span aria-hidden>→</span>
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
