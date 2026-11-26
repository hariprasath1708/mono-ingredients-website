"use client";

import Image from "next/image";
import { useEffect, useRef, type MutableRefObject } from "react";
import gsap from "gsap";
import { ParticleEngine } from "@/components/cinematic/particleEngine";
import type {
  FeaturedIngredient,
  FeaturedVisualState,
  FeaturedVisualStateId,
} from "@/data/featuredIngredients";
import { cn } from "@/lib/utils";

interface FeaturedStageProps {
  ingredient: FeaturedIngredient;
  stateId: FeaturedVisualStateId;
  reducedMotion?: boolean;
}

/**
 * Layered cinematic stage for featured ingredient families.
 * Depth plates + GSAP timelines + ParticleEngine — Gums Interactive quality.
 */
export function FeaturedStage({
  ingredient,
  stateId,
  reducedMotion = false,
}: FeaturedStageProps) {
  const mediaRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const lightRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<ParticleEngine | null>(null);
  const rafRef = useRef(0);
  const prevStateRef = useRef<FeaturedVisualStateId>(stateId);
  const layersRef = useRef<
    Partial<Record<FeaturedVisualStateId, HTMLDivElement | null>>
  >({});
  const platesRef = useRef<
    Partial<Record<FeaturedVisualStateId, HTMLDivElement | null>>
  >({});
  const depthsRef = useRef<
    Partial<Record<FeaturedVisualStateId, HTMLDivElement | null>>
  >({});

  const visuals = ingredient.visuals;
  const active =
    visuals.find((item) => item.id === stateId) ?? visuals[0];

  // Particle loop — sized to the visible media frame
  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    const media = mediaRef.current;
    if (!canvas || !media) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    const density = isMobile ? 0.22 : 0.36;

    const resize = () => {
      const rect = media.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.4 : 2);
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!engineRef.current) {
        engineRef.current = new ParticleEngine({
          width: rect.width,
          height: rect.height,
          density,
        });
        engineRef.current.setMobileLayout(isMobile);
        engineRef.current.zones = {
          protein: { x: 0.28, y: 0.26, w: 0.44, h: 0.4 },
          cocoa: { x: 0.34, y: 0.32, w: 0.32, h: 0.32 },
          gold: { x: 0.2, y: 0.08, w: 0.6, h: 0.48 },
        };
        engineRef.current.surfaceY = rect.height * 0.62;
        engineRef.current.seedAmbientGold(isMobile ? 5 : 10);
      } else {
        engineRef.current.resize(rect.width, rect.height);
        engineRef.current.density = density;
        engineRef.current.surfaceY = rect.height * 0.62;
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(media);

    let last = performance.now();
    let running = true;
    const tick = (now: number) => {
      if (!running) return;
      const dt = now - last;
      last = now;
      engineRef.current?.update(dt);
      engineRef.current?.draw(ctx);
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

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
    io.observe(media);

    return () => {
      running = false;
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
      io.disconnect();
      engineRef.current?.clear();
      engineRef.current = null;
    };
  }, [reducedMotion, ingredient.id]);

  useEffect(() => {
    if (reducedMotion || !engineRef.current) return;
    const engine = engineRef.current;
    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    const cue = active.particleCue ?? "ambient";

    if (cue === "powder") {
      engine.proteinEmitRate = isMobile ? 0.45 : 0.9;
      engine.cocoaEmitRate = 0;
      engine.goldEmitRate = isMobile ? 0.14 : 0.22;
      engine.burstProtein(isMobile ? 10 : 18);
    } else if (cue === "gold") {
      engine.proteinEmitRate = 0;
      engine.cocoaEmitRate = 0;
      engine.goldEmitRate = isMobile ? 0.18 : 0.28;
    } else {
      engine.proteinEmitRate = 0;
      engine.cocoaEmitRate = 0;
      engine.goldEmitRate = isMobile ? 0.12 : 0.18;
    }
  }, [active.id, active.particleCue, reducedMotion]);

  // Layered 3D cinematic state transitions
  useEffect(() => {
    const camera = cameraRef.current;
    const sheen = sheenRef.current;
    const light = lightRef.current;
    if (!camera) return;

    const prev = prevStateRef.current;
    const direction =
      visuals.findIndex((v) => v.id === active.id) >=
      visuals.findIndex((v) => v.id === prev)
        ? 1
        : -1;
    prevStateRef.current = active.id;

    if (reducedMotion) {
      visuals.forEach((visual) => {
        const layer = layersRef.current[visual.id];
        const plate = platesRef.current[visual.id];
        const depth = depthsRef.current[visual.id];
        if (!layer) return;
        const on = visual.id === active.id;
        gsap.set(layer, {
          opacity: on ? 1 : 0,
          z: 0,
          filter: "blur(0px)",
          visibility: on ? "visible" : "hidden",
        });
        if (plate) gsap.set(plate, { scale: 1.12, xPercent: 0, yPercent: -2 });
        if (depth) gsap.set(depth, { scale: 1.16, xPercent: 0, opacity: 0.42 });
      });
      gsap.set(camera, { rotateY: 0, rotateX: 0, z: 0, scale: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.inOut" } });

      tl.fromTo(
        camera,
        {
          rotateY: direction * -5,
          rotateX: 2,
          z: -56,
          scale: 0.97,
        },
        {
          rotateY: 0,
          rotateX: 0,
          z: 0,
          scale: 1,
          duration: 1.05,
          ease: "power2.out",
        },
        0,
      );

      visuals.forEach((visual) => {
        const layer = layersRef.current[visual.id];
        const plate = platesRef.current[visual.id];
        const depth = depthsRef.current[visual.id];
        if (!layer) return;

        if (visual.id === active.id) {
          gsap.set(layer, { visibility: "visible", zIndex: 3 });
          tl.fromTo(
            layer,
            {
              opacity: 0,
              z: -140,
              filter: "blur(12px)",
              rotateY: direction * 12,
            },
            {
              opacity: 1,
              z: 0,
              filter: "blur(0px)",
              rotateY: 0,
              duration: 0.95,
              ease: "power2.out",
            },
            0.08,
          );

          if (plate) {
            tl.fromTo(
              plate,
              { scale: 1.16, xPercent: direction * -1.5, yPercent: 0 },
              {
                scale: 1.12,
                xPercent: 0,
                yPercent: -2,
                duration: 1.1,
                ease: "power2.out",
              },
              0.08,
            );
          }

          if (depth) {
            tl.fromTo(
              depth,
              { scale: 1.2, xPercent: direction * 2.5, opacity: 0.18 },
              {
                scale: 1.16,
                xPercent: 0,
                opacity: 0.42,
                duration: 1.15,
                ease: "power2.out",
              },
              0.05,
            );
          }
        } else if (visual.id === prev) {
          gsap.set(layer, { zIndex: 2 });
          tl.to(
            layer,
            {
              opacity: 0,
              z: 72,
              filter: "blur(8px)",
              rotateY: direction * -8,
              duration: 0.55,
              ease: "power2.in",
              onComplete: () => {
                gsap.set(layer, { visibility: "hidden", z: 0, rotateY: 0 });
              },
            },
            0,
          );
          if (plate) {
            tl.to(
              plate,
              { scale: 0.97, xPercent: direction * 1.5, duration: 0.55 },
              0,
            );
          }
          if (depth) {
            tl.to(depth, { opacity: 0.1, scale: 1.04, duration: 0.5 }, 0);
          }
        } else {
          gsap.set(layer, {
            opacity: 0,
            visibility: "hidden",
            z: 0,
            filter: "blur(0px)",
            zIndex: 1,
          });
        }
      });

      if (light) {
        tl.fromTo(
          light,
          { opacity: 0.05, scale: 0.94 },
          { opacity: 0.5, scale: 1.03, duration: 0.45, ease: "sine.out" },
          0.05,
        );
        tl.to(
          light,
          { opacity: 0.2, scale: 1, duration: 0.7, ease: "sine.inOut" },
          0.5,
        );
      }

      if (sheen) {
        gsap.fromTo(
          sheen,
          { xPercent: -55, opacity: 0 },
          { xPercent: 25, opacity: 0.45, duration: 1.15, ease: "power1.out" },
        );
        gsap.to(sheen, {
          xPercent: -12,
          opacity: 0.16,
          duration: 7.5,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          delay: 1.15,
        });
      }

      gsap.to(camera, {
        rotateY: 1.6,
        rotateX: -0.8,
        z: 6,
        duration: 6.2,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        delay: 1.15,
      });
    }, mediaRef);

    return () => ctx.revert();
  }, [ingredient.id, active.id, reducedMotion, visuals]);

  return (
    <div className="flex w-full flex-col overflow-hidden rounded-[1.5rem] border border-[rgba(213,160,74,0.28)] bg-[#0a1c12] shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
      <div
        ref={mediaRef}
        className="relative aspect-[5/4] w-full sm:aspect-[4/3]"
        style={{ perspective: "1600px", perspectiveOrigin: "50% 42%" }}
      >
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_48%_22%,rgba(213,160,74,0.2),transparent_48%),radial-gradient(circle_at_78%_68%,rgba(16,43,28,0.45),transparent_52%)]"
          aria-hidden
        />
        <div
          ref={lightRef}
          className="pointer-events-none absolute inset-[4%] rounded-[1rem] bg-[radial-gradient(ellipse_at_42%_28%,rgba(255,248,230,0.16),transparent_62%)] mix-blend-soft-light"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute bottom-[10%] left-[12%] right-[12%] h-[7%] rounded-[100%] bg-black/35 blur-2xl"
          aria-hidden
        />

        <div
          ref={cameraRef}
          className="absolute inset-[1.5%] will-change-transform sm:inset-[2%]"
          style={{ transformStyle: "preserve-3d" }}
        >
          {visuals.map((visual) => (
            <VisualLayer
              key={`${ingredient.id}-${visual.id}`}
              visual={visual}
              active={visual.id === active.id}
              priority={visual.id === visuals[0].id}
              layersRef={layersRef}
              platesRef={platesRef}
              depthsRef={depthsRef}
            />
          ))}
        </div>

        <div
          ref={sheenRef}
          className="pointer-events-none absolute inset-0 z-[4] mix-blend-soft-light"
          style={{
            background:
              "linear-gradient(118deg, transparent 38%, rgba(255,248,230,0.16) 50%, transparent 62%)",
          }}
          aria-hidden
        />

        {!reducedMotion ? (
          <canvas
            ref={canvasRef}
            className="pointer-events-none absolute inset-0 z-[5]"
            aria-hidden
          />
        ) : null}
      </div>

      <div className="border-t border-[rgba(213,160,74,0.18)] px-5 py-4 sm:px-6 sm:py-5">
        <p className="text-[0.8125rem] font-medium uppercase tracking-[0.2em] text-[#D5A04A]">
          {active.label}
        </p>
        <p className="mt-2 max-w-lg text-[1.0625rem] leading-relaxed text-[#F5F0E8]/88">
          {active.description}
        </p>
      </div>
    </div>
  );
}

function VisualLayer({
  visual,
  active,
  priority,
  layersRef,
  platesRef,
  depthsRef,
}: {
  visual: FeaturedVisualState;
  active: boolean;
  priority: boolean;
  layersRef: MutableRefObject<
    Partial<Record<FeaturedVisualStateId, HTMLDivElement | null>>
  >;
  platesRef: MutableRefObject<
    Partial<Record<FeaturedVisualStateId, HTMLDivElement | null>>
  >;
  depthsRef: MutableRefObject<
    Partial<Record<FeaturedVisualStateId, HTMLDivElement | null>>
  >;
}) {
  const position = visual.objectPosition ?? "center 48%";

  return (
    <div
      ref={(el) => {
        layersRef.current[visual.id] = el;
      }}
      className={cn(
        "absolute inset-0 overflow-hidden rounded-[1rem]",
        active ? "z-[3]" : "z-[1]",
      )}
      style={{
        transformStyle: "preserve-3d",
        backfaceVisibility: "hidden",
        opacity: active ? 1 : 0,
        visibility: active ? "visible" : "hidden",
      }}
      aria-hidden={!active}
    >
      <div
        ref={(el) => {
          depthsRef.current[visual.id] = el;
        }}
        className="absolute inset-0 will-change-transform"
        style={{ transform: "translateZ(-40px) scale(1.08)" }}
        aria-hidden
      >
        <Image
          src={visual.image}
          alt=""
          fill
          sizes="(max-width: 1024px) 100vw, 55vw"
          className="object-cover opacity-55 blur-[3px]"
          style={{ objectPosition: position }}
          priority={priority}
        />
      </div>

      <div
        ref={(el) => {
          platesRef.current[visual.id] = el;
        }}
        className="absolute inset-0 will-change-transform"
        style={{
          transform: "translateZ(20px) translateY(-2%) scale(1.12)",
        }}
      >
        <Image
          src={visual.image}
          alt=""
          fill
          sizes="(max-width: 1024px) 100vw, 55vw"
          className="object-cover"
          style={{ objectPosition: position }}
          priority={priority}
        />
      </div>
    </div>
  );
}
