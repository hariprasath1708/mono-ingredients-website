"use client";

import { useMemo } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface PowderFieldProps {
  count?: number;
  className?: string;
}

export function PowderField({ count = 28, className }: PowderFieldProps) {
  const reduced = usePrefersReducedMotion();

  const particles = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: `${(i * 37) % 100}%`,
        size: 2 + (i % 5),
        delay: `-${(i % 10) * 0.7}s`,
        duration: `${5 + (i % 7)}s`,
        opacity: 0.25 + (i % 5) * 0.1,
      })),
    [count],
  );

  const goldDots = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => ({
        id: i,
        left: `${10 + ((i * 19) % 80)}%`,
        top: `${15 + ((i * 23) % 60)}%`,
        delay: `${i * 0.4}s`,
      })),
    [],
  );

  const leaves = useMemo(
    () =>
      Array.from({ length: 5 }, (_, i) => ({
        id: i,
        left: `${20 + i * 15}%`,
        top: `${18 + (i % 3) * 18}%`,
        delay: `${i * 0.8}s`,
        scale: 0.7 + (i % 3) * 0.2,
      })),
    [],
  );

  return (
    <div className={className} aria-hidden>
      {!reduced
        ? particles.map((p) => (
            <span
              key={p.id}
              className="powder-particle"
              style={{
                left: p.left,
                width: p.size,
                height: p.size,
                animationDelay: p.delay,
                animationDuration: p.duration,
                opacity: p.opacity,
              }}
            />
          ))
        : null}
      {goldDots.map((d) => (
        <span
          key={`g-${d.id}`}
          className="gold-particle"
          style={{ left: d.left, top: d.top, animationDelay: d.delay }}
        />
      ))}
      {leaves.map((l) => (
        <span
          key={`l-${l.id}`}
          className="leaf-shape"
          style={{
            left: l.left,
            top: l.top,
            animationDelay: l.delay,
            transform: `scale(${l.scale})`,
          }}
        />
      ))}
    </div>
  );
}
