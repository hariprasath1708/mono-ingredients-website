"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { useReducedMotion } from "framer-motion";
import { heroIngredientHotspots } from "@/data/heroHotspots";
import { cn } from "@/lib/utils";

/**
 * Transparent full-object hit areas over Home hero ingredient visuals.
 * Hover: pointer + soft amber wash + optional name label.
 * Gums deep-links to Products interactive; others to /featured-ingredients.
 */
export function HeroIngredientHotspots() {
  const reduce = useReducedMotion();

  return (
    <div
      className="pointer-events-none absolute inset-0 z-[6]"
      aria-label="Ingredient hotspots in hero visual"
    >
      {heroIngredientHotspots.map((spot) => {
        const radius =
          spot.desktop.radius ??
          spot.tablet.radius ??
          spot.mobile.radius ??
          "42%";

        return (
          <Link
            key={spot.id}
            href={spot.href}
            aria-label={`${spot.label}. ${spot.description}`}
            title={spot.label}
            className={cn(
              "group pointer-events-auto absolute cursor-pointer outline-none",
              "bg-transparent transition-[transform,background,box-shadow] duration-400 ease-out",
              "focus-visible:z-20 focus-visible:ring-2 focus-visible:ring-[#D5A04A] focus-visible:ring-offset-2 focus-visible:ring-offset-transparent",
              reduce
                ? "hover:bg-[rgba(213,160,74,0.1)] focus-visible:bg-[rgba(213,160,74,0.12)]"
                : "hover:z-20 hover:scale-[1.015] hover:bg-[radial-gradient(ellipse_at_center,rgba(213,160,74,0.2)_0%,rgba(213,160,74,0.05)_42%,transparent_74%)] hover:shadow-[0_0_32px_rgba(213,160,74,0.22)] focus-visible:bg-[radial-gradient(ellipse_at_center,rgba(213,160,74,0.18)_0%,transparent_70%)]",
              // Mobile
              "left-[var(--hm-l)] top-[var(--hm-t)] h-[var(--hm-h)] w-[var(--hm-w)]",
              // Tablet
              "md:left-[var(--ht-l)] md:top-[var(--ht-t)] md:h-[var(--ht-h)] md:w-[var(--ht-w)]",
              // Desktop
              "lg:left-[var(--hd-l)] lg:top-[var(--hd-t)] lg:h-[var(--hd-h)] lg:w-[var(--hd-w)]",
            )}
            style={
              {
                borderRadius: radius,
                "--hm-l": spot.mobile.left,
                "--hm-t": spot.mobile.top,
                "--hm-w": spot.mobile.width,
                "--hm-h": spot.mobile.height,
                "--ht-l": spot.tablet.left,
                "--ht-t": spot.tablet.top,
                "--ht-w": spot.tablet.width,
                "--ht-h": spot.tablet.height,
                "--hd-l": spot.desktop.left,
                "--hd-t": spot.desktop.top,
                "--hd-w": spot.desktop.width,
                "--hd-h": spot.desktop.height,
              } as CSSProperties
            }
          >
            <span className="sr-only">{spot.label}</span>
            <span
              className={cn(
                "pointer-events-none absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-[115%]",
                "max-w-[12rem] truncate rounded-full border border-[rgba(213,160,74,0.4)]",
                "bg-[rgba(16,43,28,0.9)] px-2.5 py-1 text-[0.8125rem] font-medium tracking-[0.03em] text-[#F5F0E8]",
                "opacity-0 shadow-[0_8px_22px_rgba(0,0,0,0.35)] backdrop-blur-[4px] transition-opacity duration-300",
                "group-hover:opacity-100 group-focus-visible:opacity-100",
              )}
              aria-hidden
            >
              {spot.label}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
