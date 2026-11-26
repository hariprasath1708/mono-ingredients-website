"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ChevronDown,
  Filter,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { ProductsCta } from "@/components/products/ProductsCta";
import { ProductsHero } from "@/components/products/ProductsHero";
import { GumsShowcase } from "@/components/products/gums/GumsShowcase";
import {
  categoryIcons,
  categoryVisuals,
  featuredShowcaseCategoryIds,
} from "@/components/products/categoryMeta";
import {
  PRODUCT_AVAILABILITY_NOTE,
  productCategories,
} from "@/data/products";
import type { ProductCategoryId } from "@/types";
import { cn } from "@/lib/utils";

const categoryIds = new Set(
  productCategories.map((category) => category.id as string),
);

function readProductHash(): string {
  if (typeof window === "undefined") return "";
  return window.location.hash.replace(/^#/, "").trim();
}

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return false;
  // Respect CSS scroll-margin (scroll-mt-28) on category / gums targets
  el.scrollIntoView({ behavior: "auto", block: "start" });
  return true;
}

export function ProductCatalogue() {
  const [query, setQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<
    ProductCategoryId[]
  >([]);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [pendingScrollId, setPendingScrollId] = useState<string | null>(null);
  const reduce = useReducedMotion();

  // Deep-link from Home / Footer / direct URLs: select category + scroll to section
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    const applyHash = () => {
      const hash = readProductHash();
      if (!hash) {
        setPendingScrollId(null);
        return;
      }

      if (hash === "gums-experience" || hash === "gums") {
        // Select Gums in the catalogue, but scroll to the interactive showcase
        // (not the catalogue card). Retries keep the target pinned after layout.
        setQuery("");
        setSelectedCategories(["gums"]);
        setExpanded("gums");
        setPendingScrollId("gums-experience");
        return;
      }

      if (categoryIds.has(hash)) {
        setQuery("");
        setSelectedCategories([hash as ProductCategoryId]);
        setExpanded(hash);
        setPendingScrollId(hash);
      }
    };

    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => {
      window.removeEventListener("hashchange", applyHash);
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "auto";
      }
    };
  }, []);

  useEffect(() => {
    if (!pendingScrollId) return;

    let cancelled = false;
    // Retry after filter/AnimatePresence layout settles — first hit alone is not enough
    const delays = reduce
      ? [0, 50, 150, 300, 500, 800]
      : [0, 80, 180, 320, 500, 750, 1000, 1400, 1900];
    const timers = delays.map((delay, index) =>
      window.setTimeout(() => {
        if (cancelled) return;
        const isLast = index === delays.length - 1;
        // Instant corrections so layout shifts don't leave the target off-screen
        scrollToSection(pendingScrollId);
        if (isLast) {
          setPendingScrollId(null);
        }
      }, delay),
    );

    return () => {
      cancelled = true;
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [pendingScrollId, selectedCategories, expanded, reduce]);

  const activeFilter = selectedCategories.length === 1 ? selectedCategories[0] : null;
  const showAll = selectedCategories.length === 0;
  /** Gums Interactive only when Gums is the sole selected category (incl. deep links). */
  const showGumsInteractive = activeFilter === "gums";

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    return productCategories
      .filter((category) =>
        showAll ? true : selectedCategories.includes(category.id),
      )
      .map((category) => {
        const products = category.products.filter((product) => {
          if (!q) return true;
          return (
            product.name.toLowerCase().includes(q) ||
            category.name.toLowerCase().includes(q) ||
            category.shortName.toLowerCase().includes(q)
          );
        });
        return { ...category, products };
      })
      .filter((category) => {
        if (!q) return true;
        return (
          category.products.length > 0 ||
          category.name.toLowerCase().includes(q) ||
          category.shortName.toLowerCase().includes(q)
        );
      });
  }, [query, selectedCategories, showAll]);

  const totalMatches = filteredCategories.reduce(
    (sum, category) => sum + category.products.length,
    0,
  );

  const clearAll = () => {
    setQuery("");
    setSelectedCategories([]);
    setExpanded(null);
  };

  const toggleCategory = (id: ProductCategoryId) => {
    setSelectedCategories((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const selectShortcut = (id: "all" | ProductCategoryId) => {
    if (id === "all") {
      setSelectedCategories([]);
      setPendingScrollId(null);
      return;
    }
    setSelectedCategories([id]);
    if (id === "gums") {
      setExpanded("gums");
      setPendingScrollId("gums-experience");
    } else {
      setPendingScrollId(null);
    }
  };

  const hasActiveFilters = Boolean(query) || selectedCategories.length > 0;

  const filterPanel = (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3">
        <p className="font-serif text-xl text-forest">Filters</p>
        <button
          type="button"
          onClick={clearAll}
          disabled={!hasActiveFilters}
          className="text-sm text-amber transition-colors hover:text-forest disabled:cursor-not-allowed disabled:opacity-40"
        >
          Clear All
        </button>
      </div>

      <div>
        <p className="text-xs font-semibold tracking-[0.18em] text-amber uppercase">
          Category
        </p>
        <ul className="mt-3 space-y-2">
          {productCategories.map((category) => {
            const checked = selectedCategories.includes(category.id);
            const Icon = categoryIcons[category.id];
            return (
              <li key={category.id}>
                <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-transparent px-2 py-2 transition-colors hover:border-[var(--line)] hover:bg-white/70">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleCategory(category.id)}
                    className="h-4 w-4 rounded border-[var(--line)] accent-[var(--forest)]"
                  />
                  <Icon className="h-4 w-4 shrink-0 text-amber" aria-hidden />
                  <span className="text-sm text-charcoal">{category.shortName}</span>
                </label>
              </li>
            );
          })}
        </ul>
      </div>

      <p className="rounded-xl border border-[var(--line)] bg-white/60 px-3 py-3 text-xs leading-relaxed text-muted">
        Application and grade filters are confirmed during enquiry based on
        individual requirements — they are not listed as fixed attributes in this
        catalogue.
      </p>
    </div>
  );

  return (
    <main className="bg-ivory">
      <ProductsHero />
      {showGumsInteractive ? <GumsShowcase /> : null}

      <section
        id="product-catalogue"
        className="scroll-mt-28 bg-ivory pt-2 pb-[clamp(2.25rem,4vw,3.75rem)] md:pt-3"
      >
        <div className="container-site">
          {/* Search + count */}
          <Reveal>
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <label className="relative block w-full max-w-2xl">
                <span className="sr-only">Search products</span>
                <Search
                  className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-muted"
                  aria-hidden
                />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="input-field border-[var(--line)] bg-white pl-11 shadow-[0_8px_30px_rgba(16,43,28,0.04)]"
                  placeholder="Search ingredients (e.g., Creatine, Whey Protein...)"
                />
                {query ? (
                  <button
                    type="button"
                    className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-muted hover:text-charcoal"
                    aria-label="Clear search"
                    onClick={() => setQuery("")}
                  >
                    <X className="h-4 w-4" />
                  </button>
                ) : null}
              </label>
              <p className="text-sm text-muted lg:text-right">
                <span className="font-medium text-forest">{totalMatches}</span>{" "}
                product example{totalMatches === 1 ? "" : "s"} shown
              </p>
            </div>
          </Reveal>

          {/* Category shortcuts */}
          <div className="mt-6 flex gap-2.5 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <ShortcutChip
              label="All Categories"
              icon={categoryIcons.all}
              active={showAll}
              onClick={() => selectShortcut("all")}
            />
            {productCategories.map((category) => (
              <ShortcutChip
                key={category.id}
                label={category.shortName}
                icon={categoryIcons[category.id]}
                active={activeFilter === category.id}
                onClick={() => selectShortcut(category.id)}
              />
            ))}
          </div>

          {/* Active filter chips */}
          {hasActiveFilters ? (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {query ? (
                <ActiveChip
                  label={`Search: “${query}”`}
                  onRemove={() => setQuery("")}
                />
              ) : null}
              {selectedCategories.map((id) => {
                const category = productCategories.find((item) => item.id === id);
                if (!category) return null;
                return (
                  <ActiveChip
                    key={id}
                    label={category.shortName}
                    onRemove={() => toggleCategory(id)}
                  />
                );
              })}
            </div>
          ) : null}

          <p className="mt-6 rounded-xl border border-[var(--line-gold)] bg-[#F8F2E8] px-4 py-3 text-sm text-muted">
            {PRODUCT_AVAILABILITY_NOTE}
          </p>

          {/* Mobile filter trigger */}
          <div className="mt-6 lg:hidden">
            <button
              type="button"
              onClick={() => setFiltersOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white px-4 py-2.5 text-sm text-forest shadow-sm"
            >
              <SlidersHorizontal className="h-4 w-4 text-amber" aria-hidden />
              Filters
              {selectedCategories.length > 0 ? (
                <span className="rounded-full bg-forest px-2 py-0.5 text-xs text-ivory">
                  {selectedCategories.length}
                </span>
              ) : null}
            </button>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-[240px_minmax(0,1fr)] xl:grid-cols-[260px_minmax(0,1fr)]">
            <aside className="hidden lg:block">
              <div className="sticky top-28 rounded-[1.35rem] border border-[var(--line)] bg-white/80 p-5 shadow-[0_12px_40px_rgba(16,43,28,0.04)]">
                {filterPanel}
              </div>
            </aside>

            <div>
              {filteredCategories.length === 0 ? (
                <div className="rounded-[1.5rem] border border-dashed border-[var(--line)] bg-white px-6 py-16 text-center">
                  <Filter className="mx-auto h-8 w-8 text-amber" aria-hidden />
                  <h2 className="mt-4 font-serif text-3xl text-forest">
                    No matching ingredients
                  </h2>
                  <p className="mx-auto mt-3 max-w-md text-muted">
                    Try another search term or clear filters. You can also send an
                    enquiry for specialised requirements.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={clearAll}
                      className="btn btn-secondary"
                    >
                      Clear All
                    </button>
                    <Link href="/contact" className="btn btn-primary">
                      Send an Enquiry
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="space-y-6 md:space-y-8">
                  <AnimatePresence mode="popLayout">
                    {filteredCategories.map((category) => {
                      const isOpen = expanded === category.id;
                      const visual =
                        categoryVisuals[category.id] || category.image;
                      const usesFeaturedShowcase =
                        featuredShowcaseCategoryIds.has(category.id);
                      return (
                        <motion.article
                          layout={!reduce}
                          key={category.id}
                          id={category.id}
                          className="group scroll-mt-28 overflow-hidden rounded-[1.5rem] border border-[var(--line)] bg-white shadow-[0_16px_48px_rgba(16,43,28,0.05)] transition duration-300 hover:border-[var(--line-gold)]"
                          initial={reduce ? false : { opacity: 0, y: 18 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={reduce ? undefined : { opacity: 0, y: 10 }}
                        >
                          <div className="grid md:grid-cols-[minmax(220px,0.9fr)_1.25fr] xl:grid-cols-[minmax(280px,0.95fr)_1.3fr]">
                            <div className="relative min-h-[240px] overflow-hidden md:min-h-full lg:min-h-[280px]">
                              <Image
                                src={visual}
                                alt={`${category.name} visual`}
                                fill
                                className={cn(
                                  "object-cover transition-transform duration-700 group-hover:scale-105",
                                  usesFeaturedShowcase
                                    ? "object-center"
                                    : undefined,
                                )}
                                sizes="(max-width: 768px) 100vw, 36vw"
                              />
                              <div
                                className={cn(
                                  "pointer-events-none absolute inset-0",
                                  usesFeaturedShowcase
                                    ? "bg-gradient-to-t from-forest/30 via-forest/5 to-transparent md:bg-gradient-to-r md:from-transparent md:via-transparent md:to-forest/12"
                                    : "bg-gradient-to-t from-forest/45 via-forest/10 to-transparent md:bg-gradient-to-r md:from-transparent md:via-transparent md:to-forest/15",
                                )}
                              />
                            </div>

                            <div className="relative p-6 md:p-8 xl:p-9">
                              <div className="flex flex-wrap items-start justify-between gap-4">
                                <div className="max-w-2xl">
                                  <h2 className="font-serif text-[clamp(1.9rem,2.8vw,2.5rem)] leading-[1.1] text-forest">
                                    {category.name}
                                  </h2>
                                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted md:text-[1rem]">
                                    {category.description}
                                  </p>
                                </div>
                                <Link
                                  href={`/contact?product=${encodeURIComponent(category.name)}`}
                                  className="btn btn-secondary shrink-0"
                                >
                                  Enquire
                                  <span aria-hidden>→</span>
                                </Link>
                              </div>

                              <button
                                type="button"
                                className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-forest transition-colors hover:text-amber"
                                aria-expanded={isOpen}
                                onClick={() =>
                                  setExpanded(isOpen ? null : category.id)
                                }
                              >
                                {isOpen ? "Hide products" : "View products"}
                                <ChevronDown
                                  className={cn(
                                    "h-4 w-4 transition-transform",
                                    isOpen && "rotate-180",
                                  )}
                                />
                              </button>

                              <AnimatePresence initial={false}>
                                {isOpen ? (
                                  <motion.ul
                                    initial={
                                      reduce ? false : { height: 0, opacity: 0 }
                                    }
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={
                                      reduce
                                        ? undefined
                                        : { height: 0, opacity: 0 }
                                    }
                                    transition={{ duration: 0.28 }}
                                    className="mt-5 grid gap-2 overflow-hidden sm:grid-cols-2"
                                  >
                                    {category.products.map((product) => (
                                      <li
                                        key={product.id}
                                        className="flex items-center justify-between gap-3 rounded-xl border border-[var(--line)] bg-ivory/80 px-4 py-3 text-sm"
                                      >
                                        <span>{product.name}</span>
                                        <Link
                                          href={`/contact?product=${encodeURIComponent(product.name)}`}
                                          className="shrink-0 text-amber transition-colors hover:text-forest"
                                        >
                                          Enquire
                                        </Link>
                                      </li>
                                    ))}
                                  </motion.ul>
                                ) : (
                                  <ul className="mt-5 flex flex-wrap gap-2">
                                    {category.products
                                      .slice(0, 6)
                                      .map((product) => (
                                        <li
                                          key={product.id}
                                          className="rounded-full border border-[var(--line)] bg-ivory px-3 py-1 text-xs text-muted"
                                        >
                                          {product.name}
                                        </li>
                                      ))}
                                    {category.products.length > 6 ? (
                                      <li className="rounded-full border border-[var(--line-gold)] px-3 py-1 text-xs text-amber">
                                        +{category.products.length - 6} more
                                      </li>
                                    ) : null}
                                  </ul>
                                )}
                              </AnimatePresence>
                            </div>
                          </div>
                        </motion.article>
                      );
                    })}
                  </AnimatePresence>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <ProductsCta />

      {/* Mobile filter drawer */}
      <AnimatePresence>
        {filtersOpen ? (
          <>
            <motion.button
              type="button"
              aria-label="Close filters"
              className="fixed inset-0 z-[60] bg-forest/35 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setFiltersOpen(false)}
            />
            <motion.aside
              className="fixed inset-y-0 left-0 z-[70] w-[min(100%,22rem)] overflow-y-auto bg-ivory p-6 shadow-2xl lg:hidden"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
            >
              <div className="mb-4 flex items-center justify-between">
                <p className="font-serif text-xl text-forest">Filters</p>
                <button
                  type="button"
                  className="rounded-full border border-[var(--line)] p-2"
                  aria-label="Close filter drawer"
                  onClick={() => setFiltersOpen(false)}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              {filterPanel}
              <button
                type="button"
                className="btn btn-primary mt-8 w-full"
                onClick={() => setFiltersOpen(false)}
              >
                Show {totalMatches} result{totalMatches === 1 ? "" : "s"}
              </button>
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>
    </main>
  );
}

function ShortcutChip({
  label,
  active,
  onClick,
  icon: Icon,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
  icon: (typeof categoryIcons)[keyof typeof categoryIcons];
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-sm transition-all duration-300",
        active
          ? "border-forest bg-forest text-ivory shadow-[0_10px_24px_rgba(16,43,28,0.18)]"
          : "border-[var(--line)] bg-white text-charcoal hover:border-amber hover:text-forest",
      )}
    >
      <Icon
        className={cn("h-4 w-4", active ? "text-amber" : "text-amber")}
        aria-hidden
      />
      {label}
    </button>
  );
}

function ActiveChip({
  label,
  onRemove,
}: {
  label: string;
  onRemove: () => void;
}) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line-gold)] bg-white px-3 py-1.5 text-xs text-forest">
      {label}
      <button
        type="button"
        onClick={onRemove}
        className="rounded-full p-0.5 text-muted hover:text-forest"
        aria-label={`Remove ${label}`}
      >
        <X className="h-3 w-3" />
      </button>
    </span>
  );
}
