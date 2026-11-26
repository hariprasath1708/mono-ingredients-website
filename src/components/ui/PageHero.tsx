import { cn } from "@/lib/utils";

interface PageHeroProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
}

export function PageHero({ eyebrow, title, description, className }: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden border-b border-[var(--line)] bg-ivory pt-28 pb-16 md:pt-36 md:pb-20",
        className,
      )}
    >
      <div
        className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(213,160,74,0.18),transparent_70%)]"
        aria-hidden
      />
      <div
        className="gold-arc right-[8%] top-[30%] h-56 w-56 opacity-60"
        aria-hidden
      />
      <div className="container-site relative">
        <p className="eyebrow">
          <span className="gold-line" aria-hidden />
          {eyebrow}
        </p>
        <h1 className="mt-5 max-w-4xl text-[clamp(2.85rem,5.6vw,4.65rem)] leading-[1.02]">
          {title}
        </h1>
        {description ? (
          <p className="prose-muted mt-6 max-w-2xl">{description}</p>
        ) : null}
      </div>
    </section>
  );
}
