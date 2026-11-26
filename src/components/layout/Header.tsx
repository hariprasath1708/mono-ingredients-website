"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { mainNav } from "@/data/navigation";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || !isHome || open;
  const overDarkHero = isHome && !scrolled && !open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter,color] duration-300",
        solid
          ? "border-b border-[var(--line)] bg-ivory/95 shadow-[0_8px_30px_rgba(16,43,28,0.05)] backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="container-wide flex h-[4.6rem] items-center justify-between gap-4 md:h-[5.1rem]">
        <BrandLogo inverted={overDarkHero} />

        <div className="hidden items-center gap-8 lg:flex">
          <nav className="flex items-center gap-7" aria-label="Primary">
            {mainNav.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "relative text-[clamp(1rem,1.1vw,1.125rem)] font-medium transition-colors",
                    overDarkHero
                      ? "text-[#F5F0E8]/80 hover:text-[#F5F0E8]"
                      : "text-charcoal/75 hover:text-forest",
                    active && (overDarkHero ? "text-[#F5F0E8]" : "text-forest"),
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      "absolute -bottom-2 left-0 h-px w-full origin-left bg-amber transition-transform duration-300",
                      active ? "scale-x-100" : "scale-x-0",
                    )}
                    aria-hidden
                  />
                </Link>
              );
            })}
          </nav>
          <Link
            href="/contact"
            className={cn(
              "btn btn-primary",
              overDarkHero && "border border-[rgba(245,240,232,0.35)]",
            )}
          >
            Contact
            <span aria-hidden>→</span>
          </Link>
        </div>

        <button
          type="button"
          className={cn(
            "inline-flex h-11 w-11 items-center justify-center rounded-full lg:hidden",
            overDarkHero
              ? "border border-[rgba(245,240,232,0.35)] bg-[rgba(16,43,28,0.45)] text-[#F5F0E8]"
              : "border border-[var(--line)] bg-white/70 text-forest",
          )}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 top-[4.6rem] z-40 bg-ivory lg:hidden"
            initial={reduce ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.28 }}
          >
            <nav
              className="container-site flex h-[calc(100dvh-4.6rem)] flex-col gap-2 py-8"
              aria-label="Mobile"
            >
              {mainNav.map((item, index) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <motion.div
                    key={item.href}
                    initial={reduce ? false : { opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * index }}
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        "block border-b border-[var(--line)] py-4 text-2xl font-serif text-charcoal",
                        active && "text-forest",
                      )}
                      onClick={() => setOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                );
              })}
              <Link
                href="/contact"
                className="btn btn-primary mt-6 w-full"
                onClick={() => setOpen(false)}
              >
                Contact
                <span aria-hidden>→</span>
              </Link>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
