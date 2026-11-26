"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Reveal } from "@/components/animations/Reveal";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const steps = [
  {
    number: "01",
    title: "Understand Requirements",
    description:
      "Identify the ingredient, intended application, target specifications, quantity and delivery location.",
  },
  {
    number: "02",
    title: "Identify Sourcing Options",
    description:
      "Explore relevant manufacturers or supply channels based on the ingredient and requirement.",
  },
  {
    number: "03",
    title: "Review Specifications & Documentation",
    description:
      "Clarify product grade, available technical documents and applicable quality requirements.",
  },
  {
    number: "04",
    title: "Coordinate Commercial Details",
    description:
      "Review quotations, lead times, packaging, shipment arrangements and agreed delivery terms.",
  },
  {
    number: "05",
    title: "Coordinate Supply & Delivery",
    description:
      "Proceed with the selected sourcing option once technical, commercial and regulatory details are confirmed.",
  },
];

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced || !sectionRef.current || !lineRef.current) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 65%",
            end: "bottom 75%",
            scrub: true,
          },
        },
      );

      gsap.from(".process-step", {
        opacity: 0,
        x: -20,
        stagger: 0.1,
        duration: 0.55,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={sectionRef}
      className="bg-[#F5F0E8] py-[clamp(3rem,5.5vw,5rem)]"
      aria-labelledby="process-heading"
    >
      <div className="container-site grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)] lg:items-start lg:gap-16 xl:gap-20">
        <Reveal>
          <div className="lg:sticky lg:top-28">
            <p className="text-[0.8125rem] font-medium uppercase tracking-[0.2em] text-[#D5A04A]">
              Sourcing process
            </p>
            <h2
              id="process-heading"
              className="mt-3 font-serif text-[clamp(2.25rem,3.8vw,3rem)] leading-[1.08] text-[#102B1C]"
            >
              From requirement to supply.
            </h2>
            <p className="mt-4 max-w-md text-[clamp(1.0625rem,1.2vw,1.1875rem)] leading-relaxed text-[#5C5346]">
              A structured process helps evaluate ingredient needs before
              procurement decisions are made.
            </p>
          </div>
        </Reveal>

        <div className="relative">
          <div
            className="absolute top-2 bottom-2 left-[1.15rem] w-px origin-top bg-[rgba(16,43,28,0.12)] md:left-[1.35rem]"
            aria-hidden
          />
          <div
            ref={lineRef}
            className="absolute top-2 bottom-2 left-[1.15rem] w-px origin-top scale-y-0 bg-[#D5A04A] md:left-[1.35rem]"
            aria-hidden
          />

          <ol className="space-y-5">
            {steps.map((step) => (
              <li
                key={step.number}
                className="process-step relative rounded-2xl border border-[rgba(16,43,28,0.08)] bg-white py-5 pl-14 pr-5 md:pl-16 md:pr-6"
              >
                <span className="absolute top-5 left-3 flex h-9 w-9 items-center justify-center rounded-full border border-[#D5A04A] bg-[#F5F0E8] font-serif text-sm text-[#D5A04A] md:left-3.5 md:h-10 md:w-10">
                  {step.number}
                </span>
                <h3 className="font-serif text-[1.375rem] leading-tight text-[#102B1C] md:text-[1.625rem]">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-xl text-[0.9375rem] leading-relaxed text-[#5C5346] md:text-[1.0625rem]">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
