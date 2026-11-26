import { Suspense } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { ContactFormLoader } from "@/components/contact/ContactForm";
import { ContactHero } from "@/components/contact/ContactHero";
import { ContactHighlights } from "@/components/contact/ContactHighlights";
import { company } from "@/data/company";

const fullAddress = [
  company.address.line1,
  company.address.line2,
  company.address.line3,
].join(" ");

const mapsQuery = encodeURIComponent(fullAddress);
const mapsEmbedSrc = `https://maps.google.com/maps?q=${mapsQuery}&z=16&output=embed`;
const mapsOpenHref = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;

export function ContactPage() {
  return (
    <main className="bg-ivory">
      <ContactHero />
      <ContactHighlights />

      <section
        id="contact-form"
        className="section-tight scroll-mt-24 bg-ivory"
      >
        <div className="container-site grid gap-7 lg:grid-cols-[0.92fr_1.2fr] lg:gap-10 xl:gap-12">
          <Reveal>
            <aside className="relative overflow-hidden rounded-[1.5rem] bg-forest px-6 py-9 text-ivory shadow-[0_24px_60px_rgba(16,43,28,0.14)] md:rounded-[1.75rem] md:px-8 md:py-11 lg:min-h-full">
              <svg
                className="pointer-events-none absolute inset-0 h-full w-full opacity-40"
                viewBox="0 0 420 640"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden
              >
                <path
                  d="M40 80C120 40 220 70 280 140"
                  stroke="#D5A04A"
                  strokeWidth="1.2"
                  strokeOpacity="0.7"
                  strokeLinecap="round"
                />
                <path
                  d="M320 40C360 120 370 240 330 340"
                  stroke="#D5A04A"
                  strokeWidth="1"
                  strokeOpacity="0.35"
                  strokeLinecap="round"
                />
              </svg>

              <div className="relative">
                <h2 className="font-serif text-[clamp(2.1rem,3.2vw,2.65rem)] leading-[1.1] !text-ivory">
                  Contact Information
                </h2>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-ivory/70">
                  Reach {company.shortName} by email, phone or at our verified
                  Chennai office address.
                </p>

                <ul className="mt-8 space-y-6 text-sm">
                  <li className="flex gap-3.5">
                    <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-amber/50 text-amber">
                      <Mail className="h-4 w-4" strokeWidth={1.5} aria-hidden />
                    </span>
                    <div>
                      <p className="text-xs uppercase tracking-[0.14em] text-amber">
                        Email
                      </p>
                      <a
                        href={`mailto:${company.email}`}
                        className="mt-1 block text-[1.125rem] text-ivory transition-colors hover:text-amber"
                      >
                        {company.email}
                      </a>
                    </div>
                  </li>
                  <li className="flex gap-3.5">
                    <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-amber/50 text-amber">
                      <Phone className="h-4 w-4" strokeWidth={1.5} aria-hidden />
                    </span>
                    <div>
                      <p className="text-xs uppercase tracking-[0.14em] text-amber">
                        Phone
                      </p>
                      <a
                        href={company.phoneHref}
                        className="mt-1 block text-[1.125rem] text-ivory transition-colors hover:text-amber"
                      >
                        {company.phone}
                      </a>
                    </div>
                  </li>
                  <li className="flex gap-3.5">
                    <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-amber/50 text-amber">
                      <MapPin
                        className="h-4 w-4"
                        strokeWidth={1.5}
                        aria-hidden
                      />
                    </span>
                    <div>
                      <p className="text-xs uppercase tracking-[0.14em] text-amber">
                        Address
                      </p>
                      <address className="mt-1 not-italic leading-relaxed text-ivory/85">
                        {company.address.line1}
                        <br />
                        {company.address.line2}
                        <br />
                        {company.address.line3}
                      </address>
                    </div>
                  </li>
                </ul>
              </div>
            </aside>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-[1.5rem] border border-[rgba(213,160,74,0.28)] bg-[#F8F3EA] p-6 shadow-[0_18px_50px_rgba(16,43,28,0.06)] md:rounded-[1.75rem] md:p-8 xl:p-9">
              <h2 className="font-serif text-[clamp(2rem,3vw,2.5rem)] text-forest">
                Business Enquiry
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Fields marked with * are required. Online submission is
                temporarily unavailable on this static website — please email us
                directly. We do not show a fake success message.
              </p>
              <div className="mt-6">
                <Suspense
                  fallback={
                    <p className="text-sm text-muted">Loading enquiry form…</p>
                  }
                >
                  <ContactFormLoader />
                </Suspense>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Address-based map — no guessed coordinates */}
      <section className="section-tight bg-ivory pb-[clamp(2.75rem,5vw,4.25rem)]">
        <div className="container-site">
          <Reveal>
            <div className="overflow-hidden rounded-[1.5rem] border border-[rgba(213,160,74,0.28)] bg-[#F3EBDD] shadow-[0_14px_40px_rgba(16,43,28,0.05)] md:rounded-[1.75rem]">
              <div className="grid gap-0 lg:grid-cols-[0.85fr_1.25fr]">
                <div className="flex flex-col justify-center px-6 py-8 md:px-8 md:py-10 lg:px-10">
                  <p className="eyebrow !justify-start">
                    <span className="gold-line" aria-hidden />
                    Office Location
                  </p>
                  <h2 className="mt-4 font-serif text-[clamp(1.9rem,3vw,2.45rem)] leading-[1.1] text-forest">
                    Visit us in Chennai
                  </h2>
                  <address className="mt-4 not-italic text-sm leading-relaxed text-charcoal/85 md:text-[1.0625rem]">
                    {company.address.line1}
                    <br />
                    {company.address.line2}
                    <br />
                    {company.address.line3}
                  </address>
                  <a
                    href={mapsOpenHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary mt-6 w-fit"
                  >
                    <span>Open in Google Maps</span>
                    <span aria-hidden>→</span>
                  </a>
                </div>

                <div className="relative min-h-[260px] bg-forest/10 md:min-h-[340px]">
                  <iframe
                    title={`Map showing ${company.shortName} office address in Chennai`}
                    src={mapsEmbedSrc}
                    className="absolute inset-0 h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
