"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ParticleEngine } from "@/components/cinematic/particleEngine";
import type { GumIngredient, GumVisualState } from "@/data/gums";
import { cn } from "@/lib/utils";

interface GumStageProps {
  gum: GumIngredient;
  state: GumVisualState;
  reducedMotion?: boolean;
}

const STATE_ORDER: GumVisualState[] = ["raw", "powder", "mixed"];

/**
 * Layered cinematic stage: depth planes + GSAP timelines + ParticleEngine.
 * Square media frame matches 1:1 assets; primary plate uses object-cover with
 * a raised focal point so the ingredient anchors the composition. Captions
 * sit below the media.
 */
export function GumStage({ gum, state, reducedMotion = false }: GumStageProps) {
  const mediaRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const lightRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<ParticleEngine | null>(null);
  const rafRef = useRef(0);
  const prevStateRef = useRef<GumVisualState>(state);
  const layersRef = useRef<Record<GumVisualState, HTMLDivElement | null>>({
    raw: null,
    powder: null,
    mixed: null,
  });
  const platesRef = useRef<Record<GumVisualState, HTMLDivElement | null>>({
    raw: null,
    powder: null,
    mixed: null,
  });
  const depthsRef = useRef<Record<GumVisualState, HTMLDivElement | null>>({
    raw: null,
    powder: null,
    mixed: null,
  });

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
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion || !engineRef.current) return;
    const engine = engineRef.current;
    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    if (state === "powder") {
      engine.proteinEmitRate = isMobile ? 0.45 : 0.9;
      engine.cocoaEmitRate = 0;
      engine.goldEmitRate = isMobile ? 0.14 : 0.22;
      engine.burstProtein(isMobile ? 10 : 18);
    } else if (state === "mixed") {
      engine.proteinEmitRate = 0;
      engine.cocoaEmitRate = 0;
      engine.goldEmitRate = isMobile ? 0.18 : 0.28;
    } else {
      engine.proteinEmitRate = 0;
      engine.cocoaEmitRate = 0;
      engine.goldEmitRate = isMobile ? 0.12 : 0.18;
    }
  }, [state, reducedMotion]);

  // Layered 3D cinematic state transitions
  useEffect(() => {
    const camera = cameraRef.current;
    const sheen = sheenRef.current;
    const light = lightRef.current;
    if (!camera) return;

    const prev = prevStateRef.current;
    const direction =
      STATE_ORDER.indexOf(state) >= STATE_ORDER.indexOf(prev) ? 1 : -1;
    prevStateRef.current = state;

    if (reducedMotion) {
      STATE_ORDER.forEach((key) => {
        const layer = layersRef.current[key];
        const plate = platesRef.current[key];
        const depth = depthsRef.current[key];
        if (!layer) return;
        gsap.set(layer, {
          opacity: key === state ? 1 : 0,
          z: 0,
          filter: "blur(0px)",
          visibility: key === state ? "visible" : "hidden",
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

      STATE_ORDER.forEach((key) => {
        const layer = layersRef.current[key];
        const plate = platesRef.current[key];
        const depth = depthsRef.current[key];
        if (!layer) return;

        if (key === state) {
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
            // Balanced cover crop keeps the ingredient as the visual center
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
        } else if (key === prev) {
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
  }, [gum.id, state, reducedMotion]);

  const active = gum.states[state];

  return (
    <div className="flex w-full flex-col overflow-hidden rounded-[1.5rem] border border-[rgba(213,160,74,0.28)] bg-[#0a1c12] shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
      {/* Square media frame — matches 1024×1024 assets; height follows content */}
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
          {STATE_ORDER.map((key) => (
            <div
              key={`${gum.id}-${key}`}
              ref={(el) => {
                layersRef.current[key] = el;
              }}
              className={cn(
                "absolute inset-0 overflow-hidden rounded-[1rem]",
                key === state ? "z-[3]" : "z-[1]",
              )}
              style={{
                transformStyle: "preserve-3d",
                backfaceVisibility: "hidden",
                opacity: key === state ? 1 : 0,
                visibility: key === state ? "visible" : "hidden",
              }}
              aria-hidden={key !== state}
            >
              {/* Soft ambient fill behind contained plate */}
              <div
                ref={(el) => {
                  depthsRef.current[key] = el;
                }}
                className="absolute inset-0 will-change-transform"
                style={{ transform: "translateZ(-40px) scale(1.08)" }}
                aria-hidden
              >
                <Image
                  src={gum.states[key].image}
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover object-[center_62%] opacity-55 blur-[3px]"
                  priority={key === "raw" && gum.id === "guar-gum"}
                />
              </div>

              {/* Primary plate — cover anchors on the ingredient pile */}
              <div
                ref={(el) => {
                  platesRef.current[key] = el;
                }}
                className="absolute inset-0 will-change-transform"
                style={{
                  transform: "translateZ(20px) translateY(-2%) scale(1.12)",
                }}
              >
                <Image
                  src={gum.states[key].image}
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover object-[center_62%]"
                  priority={key === "raw" && gum.id === "guar-gum"}
                />
              </div>
            </div>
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

      {/* Caption outside media — never covers the image */}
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
