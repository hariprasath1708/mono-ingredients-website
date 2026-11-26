"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Droplets } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { GumDetails } from "@/components/products/gums/GumDetails";
import { GumStage } from "@/components/products/gums/GumStage";
import { GumSummary } from "@/components/products/gums/GumSummary";
import {
  gumIngredients,
  gumVisualStates,
  type GumVisualState,
} from "@/data/gums";
import { cn } from "@/lib/utils";

export function GumsShowcase() {
  const reduce = useReducedMotion();
  const [activeGumId, setActiveGumId] = useState(gumIngredients[0].id);
  const [state, setState] = useState<GumVisualState>("raw");

  const activeGum =
    gumIngredients.find((item) => item.id === activeGumId) ?? gumIngredients[0];

  const selectGum = useCallback((id: string) => {
    setActiveGumId(id);
    setState("raw");
  }, []);

  return (
    <section
      id="gums-experience"
      className="relative scroll-mt-28 overflow-x-clip border-y border-[rgba(213,160,74,0.22)] bg-[#102B1C]"
      aria-labelledby="gums-experience-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(213,160,74,0.14),transparent_45%),radial-gradient(ellipse_at_90%_80%,rgba(245,240,232,0.05),transparent_40%)]"
        aria-hidden
      />

      <div className="container-site relative py-[clamp(2.75rem,5vw,4.5rem)]">
        <Reveal>
          {/* Two-column showcase: controls + summary | cinematic stage */}
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-10 xl:gap-12">
            <div className="flex min-w-0 flex-col gap-7">
              <div>
                <p className="inline-flex items-center gap-2.5 text-[0.8125rem] font-medium uppercase tracking-[0.22em] text-[#D5A04A]">
                  <Droplets className="h-4 w-4" aria-hidden />
                  Functional ingredients · Gums
                </p>
                <h2
                  id="gums-experience-heading"
                  className="mt-4 font-serif text-[clamp(2.25rem,4vw,3.15rem)] leading-[1.08] !text-[#F5F0E8]"
                >
                  Interactive ingredient experience
                </h2>
                <p className="mt-4 max-w-xl text-[clamp(1rem,1.25vw,1.1875rem)] leading-[1.7] text-[#F5F0E8]/82">
                  Explore selected gums across raw material, powder form and
                  hydration — a cinematic guide for premium B2B sourcing
                  conversations.
                </p>
              </div>

              <div>
                <p className="text-[0.8125rem] font-medium uppercase tracking-[0.18em] text-[#D5A04A]/95">
                  Select ingredient
                </p>
                <div
                  className="mt-3 grid gap-2.5 sm:grid-cols-2"
                  role="tablist"
                  aria-label="Gum ingredients"
                >
                  {gumIngredients.map((gum) => {
                    const selected = gum.id === activeGum.id;
                    return (
                      <button
                        key={gum.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => selectGum(gum.id)}
                        className={cn(
                          "group flex min-h-[4.75rem] items-center gap-3 rounded-2xl border px-3 py-2.5 text-left transition-all duration-300",
                          selected
                            ? "border-[#D5A04A] bg-[rgba(213,160,74,0.14)] shadow-[0_0_0_1px_rgba(213,160,74,0.28)]"
                            : "border-[rgba(245,240,232,0.16)] bg-[rgba(10,28,18,0.4)] hover:border-[#D5A04A]/5",
                        )}
                      >
                        <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-[rgba(213,160,74,0.28)] bg-[#0A1C12]">
                          <Image
                            src={gum.states.powder.image}
                            alt=""
                            fill
                            sizes="48px"
                            className="object-cover object-[center_40%]"
                          />
                        </span>
                        <span className="min-w-0">
                          <span
                            className={cn(
                              "block font-serif text-[1.0625rem] leading-tight",
                              selected
                                ? "text-[#F5F0E8]"
                                : "text-[#F5F0E8]/88",
                            )}
                          >
                            {gum.name}
                          </span>
                          <span className="mt-1 block text-[0.75rem] leading-snug text-[#D5A04A]/9 sm:text-[0.8125rem]">
                            {gum.details.tagline}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-[0.8125rem] font-medium uppercase tracking-[0.18em] text-[#D5A04A]/95">
                  Visual state
                </p>
                <div
                  className="mt-3 flex flex-wrap gap-2"
                  role="tablist"
                  aria-label="Ingredient visual states"
                >
                  {gumVisualStates.map((item) => {
                    const selected = item.id === state;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setState(item.id)}
                        className={cn(
                          "rounded-full border px-3.5 py-2 text-[0.875rem] leading-snug transition-colors duration-300 sm:text-[0.9375rem]",
                          selected
                            ? "border-[#D5A04A] bg-[#D5A04A]/15 text-[#F5F0E8]"
                            : "border-[rgba(245,240,232,0.22)] text-[#F5F0E8]/78 hover:border-[#D5A04A]/55 hover:text-[#F5F0E8]",
                        )}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <GumSummary gum={activeGum} />
            </div>

            <div className="min-w-0 self-start lg:sticky lg:top-28">
              <GumStage
                key={activeGum.id}
                gum={activeGum}
                state={state}
                reducedMotion={Boolean(reduce)}
              />
            </div>
          </div>

          <GumDetails gum={activeGum} />
        </Reveal>
      </div>
    </section>
  );
}
