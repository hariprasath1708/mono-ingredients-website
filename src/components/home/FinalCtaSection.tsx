import Image from "next/image";
import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/ui/Button";

export function FinalCtaSection() {
  return (
    <section
      className="relative overflow-hidden bg-[#102B1C] py-[clamp(2.75rem,5vw,4.5rem)]"
      aria-labelledby="home-cta-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(213,160,74,0.14),transparent_45%),radial-gradient(ellipse_at_90%_80%,rgba(245,240,232,0.05),transparent_40%)]"
        aria-hidden
      />

      <div className="container-site relative">
        <Reveal>
          <div className="relative grid items-center gap-8 overflow-hidden rounded-[1.75rem] border border-[rgba(213,160,74,0.28)] bg-[rgba(10,28,18,0.55)] p-6 md:p-8 lg:grid-cols-[0.95fr_1.2fr_auto] lg:gap-10 lg:p-10 xl:p-12">
            <div className="relative mx-auto aspect-[5/4] w-full max-w-sm overflow-hidden rounded-[1.25rem] border border-[rgba(213,160,74,0.22)] lg:mx-0 lg:max-w-none">
              <Image
                src="/images/hero-landscape-ingredients.webp"
                alt="Premium ingredient composition for sourcing conversations"
                fill
                className="object-cover object-[center_40%]"
                sizes="(max-width: 1024px) 80vw, 28vw"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#102B1C]/45 to-transparent"
                aria-hidden
              />
            </div>

            <div className="text-center lg:text-left">
              <p className="text-[0.8125rem] font-medium uppercase tracking-[0.2em] text-[#D5A04A]">
                Next step
              </p>
              <h2
                id="home-cta-heading"
                className="mt-3 font-serif text-[clamp(2.15rem,3.5vw,2.875rem)] leading-[1.08] !text-[#F5F0E8]"
              >
                Looking for the{" "}
                <em className="italic text-[#D5A04A]">right ingredient?</em>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-[1rem] leading-relaxed text-[#F5F0E8]/78 md:text-[1.0625rem] lg:mx-0">
                Tell us what you need. Our team is ready to understand your
                ingredient requirements and discuss suitable sourcing options.
              </p>
            </div>

            <div className="flex justify-center lg:justify-end">
              <Button
                href="/contact"
                className="!bg-[#D5A04A] !text-[#102B1C] hover:!bg-[#E0B56A]"
              >
                Send an Enquiry
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
