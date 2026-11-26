import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
  /** True on dark surfaces (home hero, footer). False on ivory — a soft edge shadow keeps white wordmark readable without a background plate. */
  inverted?: boolean;
}

const LOGO_SRC = "/logo/mono-ingredients-logo.png";
const LOGO_WIDTH = 1024;
const LOGO_HEIGHT = 341;

export function BrandLogo({ className, inverted = false }: BrandLogoProps) {
  return (
    <Link
      href="/"
      className={cn("group inline-flex shrink-0 items-center", className)}
      aria-label="Mono Ingredients home"
    >
      <span className="relative block h-11 w-[8.25rem] md:h-14 md:w-[10.5rem]">
        <Image
          src={LOGO_SRC}
          alt="Mono Ingredients"
          width={LOGO_WIDTH}
          height={LOGO_HEIGHT}
          className={cn(
            "h-full w-full object-contain object-left",
            !inverted &&
              "[filter:drop-shadow(0_0_0.75px_rgba(16,43,28,0.95))_drop-shadow(0_0_1.25px_rgba(16,43,28,0.55))]",
          )}
          sizes="(max-width: 768px) 132px, 168px"
          quality={100}
          priority
        />
      </span>
    </Link>
  );
}

