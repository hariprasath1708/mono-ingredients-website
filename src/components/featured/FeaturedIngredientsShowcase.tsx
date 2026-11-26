"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useReducedMotion } from "framer-motion";
import { ArrowLeft, Sparkles } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { FeaturedDetails } from "@/components/featured/FeaturedDetails";
import { FeaturedStage } from "@/components/featured/FeaturedStage";
import { FeaturedSummary } from "@/components/featured/FeaturedSummary";
import { getFeaturedProducts } from "@/data/featuredCatalogue";
import {
  featuredIngredients,
  getFeaturedIngredient,
  type FeaturedIngredient,
  type FeaturedVisualStateId,
} from "@/data/featuredIngredients";
import { cn } from "@/lib/utils";

function cardImage(states: { id: string; image: string }[]) {
  return (
    states.find((state) => state.id === "powder")?.image ?? states[0]?.image
  );
}

/**
 * Five featured categories on one page. Each catalogue product has its own
 * image, and visual states only where that form is relevant.
 */
export function FeaturedIngredientsShowcase() {
  const reduce = useReducedMotion();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const urlItem = searchParams.get("item");
  const urlProduct = searchParams.get("product");

  const initialCategory = getFeaturedIngredient(urlItem);
  const initialProducts = getFeaturedProducts(initialCategory.id);
  const initialProduct =
    initialProducts.find((item) => item.id === urlProduct) ?? initialProducts[0];

  const [activeId, setActiveId] = useState(initialCategory.id);
  const [productId, setProductId] = useState(initialProduct.id);
  const [stateId, setStateId] = useState<FeaturedVisualStateId>(
    initialProduct.states[0].id,
  );
  const skippingUrlSync = useRef(false);

  useEffect(() => {
    if (skippingUrlSync.current) {
      skippingUrlSync.current = false;
      return;
    }
    const nextCategory = getFeaturedIngredient(urlItem);
    const products = getFeaturedProducts(nextCategory.id);
    const nextProduct =
      products.find((item) => item.id === urlProduct) ?? products[0];
    setActiveId(nextCategory.id);
    setProductId(nextProduct.id);
    setStateId(nextProduct.states[0].id);
  }, [urlItem, urlProduct]);

  const active = getFeaturedIngredient(activeId);
  const products = useMemo(() => getFeaturedProducts(active.id), [active.id]);
  const product = products.find((item) => item.id === productId) ?? products[0];
  const visuals = product.states;
  const activeState = visuals.find((item) => item.id === stateId)?.id ?? visuals[0].id;

  const stageIngredient: FeaturedIngredient = {
    ...active,
    id: product.id,
    visuals,
  };

  const writeUrl = useCallback(
    (category: string, productSlug: string) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set("item", category);
      params.set("product", productSlug);
      skippingUrlSync.current = true;
      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [pathname, router, searchParams],
  );

  const selectIngredient = useCallback(
    (id: string) => {
      const next = getFeaturedIngredient(id);
      if (next.id === activeId) return;
      const first = getFeaturedProducts(next.id)[0];
      setActiveId(next.id);
      setProductId(first.id);
      setStateId(first.states[0].id);
      writeUrl(next.id, first.id);
    },
    [activeId, writeUrl],
  );

  const selectProduct = useCallback(
    (id: string) => {
      const next = products.find((item) => item.id === id);
      if (!next || next.id === product.id) return;
      setProductId(next.id);
      setStateId(next.states[0].id);
      writeUrl(active.id, next.id);
    },
    [active.id, product.id, products, writeUrl],
  );

  const productGrid =
    active.presentation === "cocoa"
      ? "grid-cols-1 sm:grid-cols-2"
      : active.presentation === "crystalline"
        ? "grid-cols-1 min-[420px]:grid-cols-2"
        : "grid-cols-1 sm:grid-cols-2";

  return (
    <section
      className="relative overflow-x-clip border-b border-[rgba(213,160,74,0.22)] bg-[#102B1C]"
      aria-labelledby="featured-ingredients-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(213,160,74,0.14),transparent_45%),radial-gradient(ellipse_at_90%_80%,rgba(245,240,232,0.05),transparent_40%)]"
        aria-hidden
      />

      <div className="container-site relative py-[clamp(2.75rem,5vw,4.5rem)]">
        <Reveal>
          <Link
            href="/#featured-products-heading"
            className="inline-flex items-center gap-2 text-[0.875rem] font-medium text-[#F5F0E8]/75 transition-colors hover:text-[#D5A04A]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Back to Home categories
          </Link>

          <div className="mt-8 grid items-start gap-8 lg:mt-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-10 xl:gap-12">
            <div className="flex min-w-0 flex-col gap-7">
              <div>
                <p className="inline-flex items-center gap-2.5 text-[0.8125rem] font-medium uppercase tracking-[0.22em] text-[#D5A04A]">
                  <Sparkles className="h-4 w-4" aria-hidden />
                  {active.tagline}
                </p>
                <h1
                  id="featured-ingredients-heading"
                  className="mt-4 font-serif text-[clamp(2.25rem,4vw,3.15rem)] leading-[1.08] !text-[#F5F0E8]"
                >
                  {active.shortName}
                </h1>
                <p className="mt-4 max-w-xl text-[clamp(1rem,1.25vw,1.1875rem)] leading-[1.7] text-[#F5F0E8]/82">
                  {active.summary}
                </p>
              </div>

              <div>
                <p className="text-[0.8125rem] font-medium uppercase tracking-[0.18em] text-[#D5A04A]/95">
                  Select category
                </p>
                <div
                  className="mt-3 grid gap-2.5 sm:grid-cols-2"
                  role="tablist"
                  aria-label="Featured ingredient categories"
                >
                  {featuredIngredients.map((item) => {
                    const selected = item.id === active.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => selectIngredient(item.id)}
                        className={cn(
                          "group flex min-h-[4.5rem] cursor-pointer items-center gap-3 rounded-2xl border px-3 py-2.5 text-left transition-all duration-300",
                          selected
                            ? "border-[#D5A04A] bg-[rgba(213,160,74,0.14)] shadow-[0_0_0_1px_rgba(213,160,74,0.28)]"
                            : "border-[rgba(245,240,232,0.16)] bg-[rgba(10,28,18,0.4)] hover:border-[#D5A04A]/50",
                        )}
                      >
                        <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-[rgba(213,160,74,0.28)] bg-[#0A1C12]">
                          <Image
                            src={item.showcaseImage}
                            alt=""
                            fill
                            sizes="48px"
                            className="object-cover object-center"
                          />
                        </span>
                        <span className="min-w-0">
                          <span
                            className={cn(
                              "block font-serif text-[1.02rem] leading-tight",
                              selected ? "text-[#F5F0E8]" : "text-[#F5F0E8]/88",
                            )}
                          >
                            {item.shortName}
                          </span>
                          <span className="mt-1 block text-[0.75rem] leading-snug text-[#D5A04A]/90">
                            {item.tagline}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-[0.8125rem] font-medium uppercase tracking-[0.18em] text-[#D5A04A]/95">
                  Select product
                </p>
                <div
                  className={cn(
                    "mt-3 grid max-h-[22rem] gap-2 overflow-y-auto pr-1",
                    productGrid,
                  )}
                  role="tablist"
                  aria-label={`${active.shortName} products`}
                >
                  {products.map((item) => {
                    const selected = item.id === product.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => selectProduct(item.id)}
                        className={cn(
                          "flex min-h-[3.75rem] cursor-pointer items-center gap-2.5 rounded-xl border px-2.5 py-2 text-left transition-colors duration-300",
                          selected
                            ? "border-[#D5A04A] bg-[rgba(213,160,74,0.12)]"
                            : "border-[rgba(245,240,232,0.14)] bg-[rgba(10,28,18,0.35)] hover:border-[#D5A04A]/45",
                          active.presentation === "botanical" && "rounded-2xl",
                          active.presentation === "fibre" && "rounded-lg",
                        )}
                      >
                        <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-[rgba(213,160,74,0.25)]">
                          <Image
                            src={cardImage(item.states)}
                            alt=""
                            fill
                            sizes="40px"
                            className="object-cover"
                          />
                        </span>
                        <span className="min-w-0 font-serif text-[0.95rem] leading-tight text-[#F5F0E8]">
                          {item.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {visuals.length > 1 ? (
                <div>
                  <p className="text-[0.8125rem] font-medium uppercase tracking-[0.18em] text-[#D5A04A]/95">
                    Visual state
                  </p>
                  <div
                    className="mt-3 flex flex-wrap gap-2"
                    role="tablist"
                    aria-label="Ingredient visual states"
                  >
                    {visuals.map((item) => {
                      const selected = item.id === activeState;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="tab"
                          aria-selected={selected}
                          onClick={() => setStateId(item.id)}
                          className={cn(
                            "cursor-pointer rounded-full border px-3.5 py-2 text-[0.875rem] leading-snug transition-colors duration-300 sm:text-[0.9375rem]",
                            selected
                              ? "border-[#D5A04A] bg-[#D5A04A]/15 text-[#F5F0E8]"
                              : "border-[rgba(245,240,232,0.22)] text-[#F5F0E8]/78 hover:border-[#D5A04A]/55 hover:text-[#F5F0E8]",
                          )}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : null}

              <FeaturedSummary
                id={product.id}
                name={product.name}
                summary={product.summary}
                source={product.source}
                properties={product.properties}
                applications={product.applications}
              />
            </div>

            <div className="min-w-0 self-start lg:sticky lg:top-28">
              <div className="mb-4 overflow-hidden rounded-2xl border border-[rgba(213,160,74,0.22)]">
                <div className="relative aspect-[16/7] w-full">
                  <Image
                    src={active.showcaseImage}
                    alt={`${active.name} category composition`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
              <FeaturedStage
                key={`${active.id}-${product.id}`}
                ingredient={stageIngredient}
                stateId={activeState}
                reducedMotion={Boolean(reduce)}
              />
            </div>
          </div>

          <FeaturedDetails
            categoryName={active.name}
            productName={product.name}
            profile={product}
          />
        </Reveal>
      </div>
    </section>
  );
}
