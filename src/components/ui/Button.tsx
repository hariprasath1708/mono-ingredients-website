import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "secondary-light" | "amber";

const variantClass: Record<Variant, string> = {
  primary: "btn-primary",
  secondary: "btn-secondary",
  "secondary-light": "btn-secondary-light",
  amber: "btn-amber",
};

interface ButtonProps {
  href?: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  showArrow?: boolean;
  onClick?: () => void;
}

export function Button({
  href,
  children,
  variant = "primary",
  className,
  type = "button",
  disabled,
  showArrow = true,
  onClick,
}: ButtonProps) {
  const classes = cn("btn", variantClass[variant], className);

  const content = (
    <>
      <span>{children}</span>
      {showArrow ? <ArrowUpRight className="h-4 w-4" aria-hidden /> : null}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} disabled={disabled} onClick={onClick}>
      {content}
    </button>
  );
}
