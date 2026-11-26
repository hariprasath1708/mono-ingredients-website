"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ParticleEngine } from "@/components/cinematic/particleEngine";
import { cn } from "@/lib/utils";

interface CinematicIngredientHeroProps {
  className?: string;
  reducedMotion?: boolean;
}

/**
 * Full-bleed cinematic showcase.
 * Approximations only: flat plate has no separate powder layers.
 * Localized ParticleEngine zones + lighting + camera — no sticker leaves.
 */
export function CinematicIngredientHero({
  className,
  reducedMotion = false,
}: CinematicIngredientHeroProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lightRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const jarGlintRef = useRef<HTMLDivElement>(null);
  const flaskGlintRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const engineRef = useRef<ParticleEngine | null>(null);
  const rafRef = useRef<number>(0);
  const videoFailedRef = useRef(false);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    const root = rootRef.current;
    if (!canvas || !root) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    // Lower density — atmospheric, not a particle demo
    const density = isMobile ? 0.28 : 0.48;
    videoFailedRef.current = videoFailed;

    const resize = () => {
      const rect = root.getBoundingClientRect();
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
        engineRef.current.surfaceY = rect.height * (isMobile ? 0.82 : 0.78);
        engineRef.current.seedAmbientGold(isMobile ? 7 : 14);
      } else {
        engineRef.current.resize(rect.width, rect.height);
        engineRef.current.setMobileLayout(isMobile);
        engineRef.current.surfaceY = rect.height * (isMobile ? 0.82 : 0.78);
        engineRef.current.density = density;
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(root);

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
      { threshold: 0.05 },
    );
    io.observe(root);

    const stage = stageRef.current;
    const parallax = parallaxRef.current;
    const light = lightRef.current;
    const sheen = sheenRef.current;
    const jarGlint = jarGlintRef.current;
    const flaskGlint = flaskGlintRef.current;
    const emit = { protein: 0, cocoa: 0, gold: 0.08 };
    const syncEmit = () => {
      if (!engineRef.current) return;
      engineRef.current.proteinEmitRate = emit.protein;
      engineRef.current.cocoaEmitRate = emit.cocoa;
      engineRef.current.goldEmitRate = emit.gold;
    };

    const ctxAnim = gsap.context(() => {
      // ~2.5% push-in + tiny depth settle
      gsap.set(stage, {
        scale: 1.025,
        x: isMobile ? 0 : 4,
        y: 2,
        transformOrigin: "62% 55%",
      });
      if (parallax) gsap.set(parallax, { scale: 1.02, x: 0, y: 0 });
      gsap.set(light, { opacity: 0.18 });
      if (sheen) gsap.set(sheen, { xPercent: -40, opacity: 0 });
      if (jarGlint) gsap.set(jarGlint, { opacity: 0, scale: 0.9 });
      if (flaskGlint) gsap.set(flaskGlint, { opacity: 0, scale: 0.9 });
      if (videoRef.current) gsap.set(videoRef.current, { opacity: 0 });

      const tl = gsap.timeline({ defaults: { ease: "power2.inOut" } });
      const video = videoRef.current;

      // 0–3s: camera + golden light awaken
      tl.to(stage, { scale: 1.01, x: isMobile ? 0 : 1, y: 0, duration: 3.2 }, 0);
      if (parallax) {
        tl.to(parallax, { scale: 1.01, y: -4, duration: 3.2, ease: "sine.out" }, 0);
      }
      tl.to(light, { opacity: 0.5, duration: 2.6 }, 0);
      tl.to(emit, { gold: isMobile ? 0.18 : 0.28, duration: 2, onUpdate: syncEmit }, 0);
      if (sheen) {
        tl.to(sheen, { opacity: 0.4, duration: 2 }, 0.4);
        tl.to(sheen, { xPercent: 28, duration: 9, ease: "sine.inOut" }, 0.5);
      }

      // 2.2s: soft protein near whey / creatine (localized, not screen cascade)
      tl.call(() => {
        engineRef.current?.burstProtein(isMobile ? 14 : 28);
        const v = videoRef.current;
        if (v && !videoFailedRef.current) {
          v.currentTime = 0;
          void v.play().catch(() => {
            videoFailedRef.current = true;
            setVideoFailed(true);
          });
        }
      }, undefined, 2.2);
      tl.to(
        emit,
        { protein: isMobile ? 0.45 : 0.85, duration: 0.6, onUpdate: syncEmit },
        2.2,
      );
      tl.to(stage, { scale: 1.004, x: 0, duration: 2.8 }, 2.2);
      if (video) {
        tl.to(
          video,
          {
            opacity: 0.28,
            duration: 1.6,
            onUpdate: () => {
              if (videoFailedRef.current) gsap.set(video, { opacity: 0 });
            },
          },
          2.3,
        );
      }
      if (jarGlint) {
        tl.to(jarGlint, { opacity: 0.45, scale: 1, duration: 2, ease: "sine.out" }, 2.4);
        tl.to(
          jarGlint,
          { opacity: 0.28, x: 10, y: -8, duration: 5, ease: "sine.inOut" },
          4,
        );
      }
      if (flaskGlint) {
        tl.to(flaskGlint, { opacity: 0.35, scale: 1, duration: 2.2, ease: "sine.out" }, 2.8);
      }

      // 4.5s: soft cocoa dust around bowl — no cartoon explosion
      tl.call(
        () => engineRef.current?.burstCocoa(isMobile ? 16 : 32),
        undefined,
        4.5,
      );
      tl.to(
        emit,
        { cocoa: isMobile ? 0.22 : 0.4, duration: 0.4, onUpdate: syncEmit },
        4.5,
      );
      tl.to(
        emit,
        {
          cocoa: isMobile ? 0.06 : 0.12,
          protein: isMobile ? 0.25 : 0.42,
          duration: 2,
          onUpdate: syncEmit,
        },
        5.2,
      );

      // 7.5s+: settle camera; quiet ambient; parallax breathe on baked botanicals
      tl.to(stage, { scale: 1, x: 0, y: 0, duration: 2.6 }, 7.5);
      if (parallax) {
        tl.to(parallax, { scale: 1, y: 0, duration: 2.6 }, 7.5);
        tl.to(
          parallax,
          {
            y: -5,
            x: isMobile ? 0 : 3,
            duration: 11,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          },
          10.2,
        );
      }
      tl.to(light, { opacity: 0.58, duration: 1.8 }, 7.5);
      if (sheen) {
        tl.to(sheen, { opacity: 0.22, duration: 1.6 }, 7.5);
        tl.to(
          sheen,
          {
            xPercent: -22,
            duration: 12,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          },
          9,
        );
      }
      if (jarGlint) {
        tl.to(
          jarGlint,
          {
            opacity: 0.32,
            scale: 1.04,
            duration: 4.5,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          },
          9,
        );
      }
      if (flaskGlint) {
        tl.to(
          flaskGlint,
          {
            opacity: 0.26,
            scale: 1.03,
            duration: 5.2,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          },
          9.4,
        );
      }
      tl.to(
        emit,
        {
          protein: isMobile ? 0.12 : 0.22,
          cocoa: isMobile ? 0.04 : 0.08,
          gold: isMobile ? 0.14 : 0.22,
          duration: 1.6,
          onUpdate: syncEmit,
        },
        7.5,
      );
      if (video) {
        tl.to(
          video,
          {
            opacity: 0.16,
            duration: 1.5,
            onUpdate: () => {
              if (videoFailedRef.current) gsap.set(video, { opacity: 0 });
            },
          },
          7.5,
        );
      }
      tl.to(
        emit,
        {
          protein: isMobile ? 0.2 : 0.32,
          cocoa: isMobile ? 0.07 : 0.12,
          gold: isMobile ? 0.18 : 0.28,
          duration: 4.2,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
          onUpdate: syncEmit,
        },
        9.5,
      );
    }, root);

    return () => {
      running = false;
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
      io.disconnect();
      ctxAnim.revert();
      engineRef.current?.clear();
      engineRef.current = null;
      videoRef.current?.pause();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion]);

  const media = (
    <>
      <Image
        src="/images/hero-showcase-mobile.jpg"
        alt="Premium ingredient samples in bowls and glassware — whey protein, cocoa, creatine, botanicals and gums under warm studio light"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[50%_42%] md:hidden"
      />
      <Image
        src="/images/hero-showcase-desktop.jpg"
        alt="Premium ingredient samples in bowls and glassware — whey protein, cocoa, creatine, botanicals and gums under warm studio light"
        fill
        priority
        sizes="100vw"
        className="hidden object-cover object-[58%_46%] md:block lg:object-[55%_45%]"
      />
      {!reducedMotion && !videoFailed ? (
        <video
          ref={videoRef}
          className="absolute inset-0 hidden h-full w-full object-cover opacity-0 md:block"
          muted
          playsInline
          loop
          preload="metadata"
          poster="/images/hero-showcase-desktop.jpg"
          onError={() => {
            videoFailedRef.current = true;
            setVideoFailed(true);
          }}
          aria-hidden
        >
          <source src="/videos/hero-showcase-cinematic.webm" type="video/webm" />
          <source src="/videos/hero-showcase-cinematic.mp4" type="video/mp4" />
        </video>
      ) : null}
    </>
  );

  if (reducedMotion) {
    return (
      <div className={cn("absolute inset-0 overflow-hidden", className)}>
        <div className="absolute inset-0">{media}</div>
      </div>
    );
  }

  return (
    <div ref={rootRef} className={cn("absolute inset-0 overflow-hidden", className)}>
      <div
        ref={lightRef}
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_36%_10%,rgba(213,160,74,0.26),transparent_42%),radial-gradient(circle_at_68%_48%,rgba(255,248,230,0.08),transparent_46%)]"
        aria-hidden
      />

      <div ref={stageRef} className="absolute inset-0 z-[2] will-change-transform">
        {/* Slight overscan so subtle parallax never reveals edges */}
        <div ref={parallaxRef} className="absolute inset-[-2.5%] will-change-transform">
          {media}
        </div>
      </div>

      {/* Slow golden light sweep — soft-light, no neon */}
      <div
        ref={sheenRef}
        className="pointer-events-none absolute inset-0 z-[3] mix-blend-soft-light"
        style={{
          background:
            "linear-gradient(118deg, transparent 38%, rgba(255,248,230,0.12) 49%, transparent 60%)",
        }}
        aria-hidden
      />

      {/* Restrained glass highlights — jar + flask regions */}
      <div
        ref={jarGlintRef}
        className="pointer-events-none absolute top-[38%] left-[58%] z-[3] h-[12vmin] w-[12vmin] -translate-x-1/2 -translate-y-1/2 rounded-full md:left-[56%] md:top-[40%]"
        style={{
          background:
            "radial-gradient(circle, rgba(255,248,230,0.22) 0%, rgba(213,160,74,0.06) 40%, transparent 70%)",
        }}
        aria-hidden
      />
      <div
        ref={flaskGlintRef}
        className="pointer-events-none absolute top-[34%] left-[52%] z-[3] h-[8vmin] w-[8vmin] -translate-x-1/2 -translate-y-1/2 rounded-full md:left-[50%] md:top-[36%]"
        style={{
          background:
            "radial-gradient(circle, rgba(255,248,230,0.2) 0%, transparent 65%)",
        }}
        aria-hidden
      />

      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 z-[4]" aria-hidden />
    </div>
  );
}
