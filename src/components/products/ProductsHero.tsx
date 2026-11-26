"use client";

import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import { useEffect, useMemo, useRef, type PointerEvent as ReactPointerEvent } from "react";
import { ParticleEngine } from "@/components/cinematic/particleEngine";

const easeOut = [0.22, 1, 0.36, 1] as const;

const copyContainer: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.06,
    },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easeOut },
  },
};

const headingFade: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: easeOut },
  },
};

const MotionLink = motion.create(Link);

/** Leaf accents — soft 3D sway over photo leaf positions. */
function LeafLayer() {
  const leaves = useMemo(
    () => [
      {
        id: 0,
        x: "42%",
        y: "12%",
        scale: 1.35,
        delay: "0s",
        duration: "5.5s",
        sway: "18px",
        bob: "-12px",
        rotA: "-14deg",
        rotB: "16deg",
        z: 56,
        desktopOnly: false,
      },
      {
        id: 1,
        x: "72%",
        y: "66%",
        scale: 1.55,
        delay: "-1.1s",
        duration: "6.8s",
        sway: "-20px",
        bob: "10px",
        rotA: "10deg",
        rotB: "-16deg",
        z: 72,
        desktopOnly: false,
      },
      {
        id: 2,
        x: "10%",
        y: "74%",
        scale: 1.7,
        delay: "-2.4s",
        duration: "7.4s",
        sway: "22px",
        bob: "-8px",
        rotA: "-18deg",
        rotB: "12deg",
        z: 88,
        desktopOnly: true,
      },
      {
        id: 3,
        x: "78%",
        y: "18%",
        scale: 1.1,
        delay: "-0.6s",
        duration: "5.9s",
        sway: "-16px",
        bob: "11px",
        rotA: "8deg",
        rotB: "-13deg",
        z: 48,
        desktopOnly: true,
      },
    ],
    [],
  );

  return (
    <div className="products-hero-fx" aria-hidden>
      {leaves.map((l) => (
        <span
          key={`lf-${l.id}`}
          className="ph-leaf"
          data-ph-desktop-only={l.desktopOnly ? "true" : undefined}
          style={{
            animationDelay: l.delay,
            animationDuration: l.duration,
            ["--ph-x" as string]: l.x,
            ["--ph-y" as string]: l.y,
            ["--ph-leaf-scale" as string]: String(l.scale),
            ["--ph-sway" as string]: l.sway,
            ["--ph-bob" as string]: l.bob,
            ["--ph-rot-a" as string]: l.rotA,
            ["--ph-rot-b" as string]: l.rotB,
            transform: `translateZ(${l.z}px)`,
          }}
        />
      ))}
    </div>
  );
}

/**
 * Canvas particle stage — reuses home ParticleEngine (fg/mid/bg depth)
 * with zones mapped to hero-landscape-ingredients.webp composition.
 */
function Ingredient3DStage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<ParticleEngine | null>(null);
  const rafRef = useRef(0);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    const density = isMobile ? 0.7 : 1;
    const sizeBoost = isMobile ? 2.4 : 3.1;

    const applyZones = (engine: ParticleEngine, w: number, h: number) => {
      // Mapped to object-cover object-[55%_40%] crop of the landscape hero.
      if (isMobile) {
        engine.zones = {
          protein: { x: 0.48, y: 0.0, w: 0.32, h: 0.58 },
          cocoa: { x: 0.68, y: 0.24, w: 0.28, h: 0.36 },
          gold: { x: 0.1, y: 0.14, w: 0.6, h: 0.58 },
        };
        engine.surfaceY = h * 0.58;
      } else {
        engine.zones = {
          protein: { x: 0.5, y: 0.0, w: 0.26, h: 0.6 },
          cocoa: { x: 0.7, y: 0.26, w: 0.26, h: 0.34 },
          gold: { x: 0.12, y: 0.12, w: 0.55, h: 0.62 },
        };
        engine.surfaceY = h * 0.56;
      }
      engine.width = w;
      engine.height = h;
    };

    const resize = () => {
      const rect = root.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (!engineRef.current) {
        const engine = new ParticleEngine({
          width: rect.width,
          height: rect.height,
          density,
          sizeBoost,
        });
        applyZones(engine, rect.width, rect.height);
        engine.seedAmbientGold(isMobile ? 16 : 28);
        engine.burstProtein(isMobile ? 48 : 80);
        engine.burstCocoa(isMobile ? 30 : 52);
        engine.proteinEmitRate = isMobile ? 1.6 : 2.4;
        engine.cocoaEmitRate = isMobile ? 0.7 : 1.15;
        engine.goldEmitRate = isMobile ? 0.4 : 0.65;
        engineRef.current = engine;
      } else {
        engineRef.current.resize(rect.width, rect.height);
        engineRef.current.density = density;
        engineRef.current.sizeBoost = sizeBoost;
        applyZones(engineRef.current, rect.width, rect.height);
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(root);

    let running = true;
    let last = performance.now();
    let burstClock = 0;

    const tick = (now: number) => {
      if (!running) return;
      const dt = now - last;
      last = now;
      burstClock += dt;

      // Periodic soft pour / cocoa refresh for continuous 3D motion
      if (burstClock > (isMobile ? 2400 : 1800)) {
        burstClock = 0;
        engineRef.current?.burstProtein(isMobile ? 14 : 24);
        engineRef.current?.burstCocoa(isMobile ? 10 : 18);
      }

      engineRef.current?.update(dt);
      engineRef.current?.draw(ctx);
      rafRef.current = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!running) {
            running = true;
            last = performance.now();
            rafRef.current = requestAnimationFrame(tick);
          }
        } else {
          running = false;
          cancelAnimationFrame(rafRef.current);
        }
      },
      { threshold: 0.08 },
    );
    io.observe(root);
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      running = false;
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
      io.disconnect();
      engineRef.current = null;
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="products-hero-3d-particles pointer-events-none absolute inset-0 z-[2]"
      style={{ transform: "translateZ(56px)", transformStyle: "preserve-3d" }}
    >
      <canvas ref={canvasRef} className="h-full w-full" aria-hidden />
      <LeafLayer />
    </div>
  );
}

export function ProductsHero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 14]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 120, damping: 18, mass: 0.35 });
  const springY = useSpring(my, { stiffness: 120, damping: 18, mass: 0.35 });
  const rotateX = useTransform(springY, [-0.5, 0.5], [11, -11]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-14, 14]);
  const glareX = useTransform(springX, [-0.5, 0.5], ["18%", "82%"]);
  const glareY = useTransform(springY, [-0.5, 0.5], ["22%", "72%"]);
  const glare = useMotionTemplate`radial-gradient(480px circle at ${glareX} ${glareY}, rgba(255,252,245,0.34), transparent 58%)`;

  const viewport = { once: true, amount: 0.35 } as const;

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (reduce) return;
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
    <section
      ref={ref}
      className="relative overflow-hidden bg-ivory pt-[4.75rem] pb-5 md:pb-6 lg:pb-7"
    >
      <motion.div
        className="pointer-events-none absolute top-[16%] right-[2%] hidden h-[62%] w-[52%] rounded-full bg-[radial-gradient(circle,rgba(63,107,69,0.15)_0%,rgba(213,160,74,0.07)_42%,transparent_72%)] blur-2xl md:block"
        aria-hidden
        initial={reduce ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={viewport}
        transition={{ duration: 1.2, delay: 0.2, ease: easeOut }}
      />

      <svg
        className="pointer-events-none absolute inset-0 z-[1] hidden h-full w-full md:block"
        viewBox="0 0 1440 560"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden
      >
        <motion.path
          d="M40 500C80 320 220 140 480 70C720 10 980 40 1280 160"
          stroke="#D5A04A"
          strokeWidth="1.35"
          strokeOpacity="0.72"
          strokeLinecap="round"
          initial={reduce ? false : { pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={viewport}
          transition={{ duration: 1.6, delay: 0.15, ease: easeOut }}
        />
      </svg>

      <div className="relative z-[2] container-site grid items-start gap-6 md:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] md:items-center md:gap-5 lg:grid-cols-[minmax(0,0.45fr)_minmax(0,0.55fr)] lg:gap-8 xl:gap-10">
        <motion.div
          className="max-w-2xl md:max-w-none lg:flex lg:flex-col lg:justify-center lg:py-3"
          initial={reduce ? false : "hidden"}
          whileInView="show"
          viewport={viewport}
          variants={reduce ? undefined : copyContainer}
        >
          <motion.p
            className="eyebrow !justify-start !text-amber"
            variants={reduce ? undefined : fadeUp}
          >
            <span className="gold-line" aria-hidden />
            Our Products
          </motion.p>

          <motion.h1
            className="mt-3 font-serif text-[clamp(2.55rem,4.6vw,3.25rem)] leading-[1.05] tracking-[-0.03em] text-forest lg:mt-5 lg:text-[clamp(3.75rem,5vw,4.5rem)] lg:leading-[1.04]"
            variants={reduce ? undefined : headingFade}
          >
            Ingredient <em className="italic text-amber">Catalogue</em>
          </motion.h1>

          <motion.p
            className="mt-3.5 max-w-xl text-[clamp(1.0625rem,1.1vw,1.125rem)] leading-[1.7] text-forest/80 lg:mt-5 lg:max-w-[34rem] lg:text-[1.125rem] lg:leading-[1.75] xl:text-[1.25rem]"
            variants={reduce ? undefined : fadeUp}
          >
            Explore ingredient categories and product examples from our sourcing
            portfolio. Availability, grade and specifications are confirmed based
            on individual requirements.
          </motion.p>

          <motion.div
            className="mt-5 flex flex-wrap items-center gap-3 lg:mt-8"
            variants={reduce ? undefined : fadeUp}
          >
            <motion.a
              href="#product-catalogue"
              className="btn btn-primary"
              whileHover={
                reduce
                  ? undefined
                  : {
                      y: -3,
                      boxShadow: "0 10px 28px rgba(16, 43, 28, 0.22)",
                    }
              }
              whileTap={reduce ? undefined : { scale: 0.985 }}
              transition={{ duration: 0.28, ease: easeOut }}
            >
              Browse catalogue
              <span aria-hidden>↓</span>
            </motion.a>
            <MotionLink
              href="/contact"
              className="btn btn-secondary !text-forest"
              whileHover={
                reduce
                  ? undefined
                  : {
                      y: -3,
                      borderColor: "rgba(213, 160, 74, 1)",
                      boxShadow: "0 10px 24px rgba(213, 160, 74, 0.18)",
                    }
              }
              whileTap={reduce ? undefined : { scale: 0.985 }}
              transition={{ duration: 0.28, ease: easeOut }}
            >
              Enquire
              <span aria-hidden>→</span>
            </MotionLink>
          </motion.div>
        </motion.div>

          <motion.div
            className="relative w-full [perspective:1400px]"
            initial={reduce ? false : { opacity: 0, scale: 1.03 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={viewport}
            transition={{ duration: 1.05, delay: 0.1, ease: easeOut }}
          >
          <div
            className="pointer-events-none absolute top-1/2 left-1/2 hidden aspect-square w-[94%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(63,107,69,0.14)_0%,rgba(213,160,74,0.05)_48%,transparent_72%)] md:block"
            aria-hidden
          />

          <motion.div
            ref={stageRef}
            onPointerMove={onPointerMove}
            onPointerLeave={onPointerLeave}
            style={{
              y: imageY,
              rotateX: reduce ? 0 : rotateX,
              rotateY: reduce ? 0 : rotateY,
              transformStyle: "preserve-3d",
            }}
            className="products-hero-3d-stage relative aspect-[16/10] overflow-hidden rounded-[1.25rem] will-change-transform md:aspect-[5/4] md:rounded-[1.75rem] lg:aspect-[5/4] lg:rounded-[2rem]"
          >
            <motion.div
              className="absolute inset-0"
              style={{
                transform: "translateZ(0px) scale(1.04)",
                transformStyle: "preserve-3d",
              }}
            >
              <Image
                src="/images/hero-landscape-ingredients.webp"
                alt="White protein powder, cocoa, botanical leaves and ingredient textures"
                fill
                priority
                sizes="(max-width: 767px) 100vw, (max-width: 1023px) 48vw, 55vw"
                className="object-cover object-[55%_40%]"
              />
            </motion.div>

            {/* Depth light sheen — tracks pointer for 3D lighting */}
            {!reduce ? (
              <motion.div
                className="pointer-events-none absolute inset-0 z-[1] mix-blend-soft-light"
                style={{ background: glare, transform: "translateZ(28px)" }}
                aria-hidden
              />
            ) : null}

            {!reduce ? <Ingredient3DStage /> : null}

            <div
              className="pointer-events-none absolute inset-0 z-[3] rounded-[inherit] ring-1 ring-[rgba(213,160,74,0.14)]"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-[22%] bg-gradient-to-t from-ivory/50 to-transparent"
              aria-hidden
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
