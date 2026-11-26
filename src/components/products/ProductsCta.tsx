"use client";

import Image from "next/image";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";

const easeOut = [0.22, 1, 0.36, 1] as const;

/**
 * Source banner is natively 1024×341 — the only original available.
 * Hotspot % measured from that raster (Call white pill / Email gold outline).
 */
const HOTSPOTS = {
  call: {
    href: "tel:+919941832605",
    label: "Call Our Team",
    // Measured from mono-ingredients-office-banner.png (1024×341)
    style: {
      left: "55.9%",
      top: "73.6%",
      width: "18.3%",
      height: "13.3%",
    },
  },
  email: {
    href: "mailto:info@monoingredients.com",
    label: "Email Us",
    style: {
      left: "75.2%",
      top: "74.5%",
      width: "17.8%",
      height: "13.5%",
    },
  },
} as const;

/** Soft ambient overlays — never duplicate baked-in banner text/UI. */
function BannerFx({ reduce, mobile }: { reduce: boolean; mobile: boolean }) {
  if (reduce) return null;

  const particleCount = mobile ? 5 : 12;

  return (
    <div className="products-cta-fx pointer-events-none absolute inset-0 z-[2]" aria-hidden>
      <span className="products-cta-glow products-cta-glow--teal" />
      <span className="products-cta-glow products-cta-glow--gold" />

      <svg
        className="products-cta-trails absolute inset-0 h-full w-full"
        viewBox="0 0 1200 400"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          className="products-cta-trail products-cta-trail--a"
          d="M40 320C180 220 320 140 520 120C760 95 960 160 1160 280"
          stroke="url(#pct-gold)"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          className="products-cta-trail products-cta-trail--b"
          d="M80 60C240 100 400 200 620 240C880 290 1020 250 1140 160"
          stroke="url(#pct-teal)"
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id="pct-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#D5A04A" stopOpacity="0" />
            <stop offset="45%" stopColor="#D5A04A" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#D5A04A" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="pct-teal" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2A9B8F" stopOpacity="0" />
            <stop offset="50%" stopColor="#2A9B8F" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#2A9B8F" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      {Array.from({ length: particleCount }, (_, i) => (
        <span
          key={`pct-p-${i}`}
          className={
            i % 3 === 0
              ? "products-cta-particle products-cta-particle--gold"
              : i % 3 === 1
                ? "products-cta-particle products-cta-particle--teal"
                : "products-cta-particle products-cta-particle--soft"
          }
          style={{
            left: `${8 + ((i * 17) % 84)}%`,
            top: `${12 + ((i * 23) % 68)}%`,
            animationDelay: `${-i * 0.55}s`,
            animationDuration: `${5.5 + (i % 5) * 0.7}s`,
          }}
        />
      ))}
    </div>
  );
}

function BannerHotspots() {
  return (
    <div className="products-cta-hotspots absolute inset-0 z-[4]">
      <a
        href={HOTSPOTS.call.href}
        className="products-cta-hotspot products-cta-hotspot--call"
        style={HOTSPOTS.call.style}
        aria-label={HOTSPOTS.call.label}
      >
        <span className="sr-only">{HOTSPOTS.call.label}</span>
      </a>
      <a
        href={HOTSPOTS.email.href}
        className="products-cta-hotspot products-cta-hotspot--email"
        style={HOTSPOTS.email.style}
        aria-label={HOTSPOTS.email.label}
      >
        <span className="sr-only">{HOTSPOTS.email.label}</span>
      </a>
    </div>
  );
}

export function ProductsCta() {
  const reduce = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 110, damping: 24, mass: 0.4 });
  const springY = useSpring(my, { stiffness: 110, damping: 24, mass: 0.4 });

  const tiltEnabled = !reduce && !mobile;
  const rotateX = useTransform(springY, [-0.5, 0.5], tiltEnabled ? [3.2, -3.2] : [0, 0]);
  const rotateY = useTransform(springX, [-0.5, 0.5], tiltEnabled ? [-4.2, 4.2] : [0, 0]);
  const glareX = useTransform(springX, [-0.5, 0.5], ["24%", "76%"]);
  const glareY = useTransform(springY, [-0.5, 0.5], ["30%", "66%"]);
  const glare = useMotionTemplate`radial-gradient(480px circle at ${glareX} ${glareY}, rgba(42,155,143,0.14), rgba(213,160,74,0.09) 42%, transparent 64%)`;

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!tiltEnabled) return;
    const el = stageRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  const onPointerLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section className="bg-ivory pb-[clamp(2.75rem,5vw,4.25rem)] pt-2">
      <div className="container-site">
        <motion.div
          className="relative w-full [perspective:1600px]"
          initial={reduce ? false : { opacity: 0, y: 24, scale: 0.992 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: easeOut }}
        >
          <motion.div
            ref={stageRef}
            onPointerMove={onPointerMove}
            onPointerLeave={onPointerLeave}
            style={{
              rotateX: tiltEnabled ? rotateX : 0,
              rotateY: tiltEnabled ? rotateY : 0,
              transformStyle: "preserve-3d",
            }}
            className="products-cta-stage relative w-full overflow-hidden rounded-[1.75rem] will-change-transform"
          >
            {/* Native 1024×341 aspect — no cover crop, no fake upscale scale */}
            <div className="products-cta-frame relative w-full">
              <Image
                src="/images/mono-ingredients-office-banner.webp"
                alt="Looking for a specific ingredient? Contact Mono Ingredients by call or email"
                width={1024}
                height={341}
                sizes="100vw"
                unoptimized
                className="products-cta-image h-auto w-full object-contain"
                priority={false}
              />

              {tiltEnabled ? (
                <motion.div
                  className="pointer-events-none absolute inset-0 z-[1] mix-blend-soft-light"
                  style={{ background: glare }}
                  aria-hidden
                />
              ) : null}

              <BannerFx reduce={!!reduce} mobile={mobile} />
              <BannerHotspots />

              <div
                className="pointer-events-none absolute inset-0 z-[3] rounded-[inherit] ring-1 ring-[rgba(213,160,74,0.16)]"
                aria-hidden
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
