import Image from "next/image";
import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/ui/Button";
import { company } from "@/data/company";

export function AboutIntroSection() {
  return (
    <section
      className="relative overflow-hidden border-y border-[rgba(213,160,74,0.22)] bg-[#102B1C]"
      aria-labelledby="about-intro-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_20%,rgba(213,160,74,0.12),transparent_45%),radial-gradient(ellipse_at_10%_90%,rgba(245,240,232,0.04),transparent_40%)]"
        aria-hidden
      />

      <div className="container-site relative grid items-center gap-10 py-[clamp(3rem,5.5vw,5rem)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
        <Reveal>
          <div>
            <p className="text-[0.8125rem] font-medium uppercase tracking-[0.2em] text-[#D5A04A]">
              About Mono Ingredients
            </p>
            <h2
              id="about-intro-heading"
              className="mt-4 max-w-xl font-serif text-[clamp(2.25rem,4vw,3.15rem)] leading-[1.08] !text-[#F5F0E8]"
            >
              Building connections through ingredient sourcing.
            </h2>
            <p className="mt-5 max-w-xl text-[clamp(1.0625rem,1.25vw,1.1875rem)] leading-[1.75] text-[#F5F0E8]/82">
              {company.name} specialises in global ingredient sourcing, import
              and distribution. We help businesses across the pharmaceutical,
              food and nutraceutical sectors connect with suitable manufacturers
              and coordinate procurement with a clear focus on specifications,
              documentation and long-term partnerships.
            </p>

            <dl className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[rgba(213,160,74,0.26)] bg-[rgba(10,28,18,0.45)] px-4 py-4 sm:px-5">
                <dt className="text-[0.75rem] font-medium uppercase tracking-[0.16em] text-[#D5A04A]">
                  Vision
                </dt>
                <dd className="mt-2 text-[0.9375rem] leading-relaxed text-[#F5F0E8]/88">
                  {company.vision}
                </dd>
              </div>
              <div className="rounded-2xl border border-[rgba(213,160,74,0.26)] bg-[rgba(10,28,18,0.45)] px-4 py-4 sm:px-5">
                <dt className="text-[0.75rem] font-medium uppercase tracking-[0.16em] text-[#D5A04A]">
                  Mission
                </dt>
                <dd className="mt-2 text-[0.9375rem] leading-relaxed text-[#F5F0E8]/88">
                  {company.mission}
                </dd>
              </div>
            </dl>

            <div className="mt-8">
              <Button
                href="/about"
                variant="amber"
                className="!bg-[#D5A04A] !text-[#102B1C] hover:!bg-[#E0B56A]"
              >
                Discover Mono
              </Button>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="relative mx-auto aspect-[5/4] w-full max-w-xl overflow-hidden rounded-[1.5rem] border border-[rgba(213,160,74,0.28)] bg-[#0A1C12] shadow-[0_24px_60px_rgba(0,0,0,0.35)] lg:mx-0 lg:max-w-none">
            <Image
              src="/images/hero-ingredient-visual.webp"
              alt="Premium ingredient powder composition with botanical leaves"
              fill
              className="object-cover object-[center_40%]"
              sizes="(max-width: 1024px) 90vw, 42vw"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#102B1C]/55 via-transparent to-transparent"
              aria-hidden
            />
            <div className="absolute bottom-0 left-0 right-0 border-t border-[rgba(213,160,74,0.2)] bg-[rgba(10,28,18,0.72)] px-5 py-4 backdrop-blur-[4px]">
              <p className="text-[0.75rem] font-medium uppercase tracking-[0.18em] text-[#D5A04A]">
                Sourcing · Import · Distribution
              </p>
              <p className="mt-1 text-[0.9375rem] leading-snug text-[#F5F0E8]/88">
                Connecting businesses with suitable manufacturers through
                clear, requirement-led conversations.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
