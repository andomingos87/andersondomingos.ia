import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Variant = "default" | "outline";
type Size = "default" | "sm" | "lg";

interface PrimaryCTAProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: Variant;
  size?: Size;
  className?: string;
  ariaLabel?: string;
}

export function PrimaryCTA({
  children,
  href,
  onClick,
  variant = "default",
  size = "default",
  className,
  ariaLabel,
}: PrimaryCTAProps) {
  if (href) {
    return (
      <Button
        asChild
        variant={variant}
        size={size}
        className={cn(className)}
      >
        <Link href={href} aria-label={ariaLabel}>
          <span>{children}</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </Button>
    );
  }

  return (
    <Button
      variant={variant}
      size={size}
      onClick={onClick}
      className={cn(className)}
      aria-label={ariaLabel}
    >
      <span>{children}</span>
      <ArrowRight className="h-4 w-4" />
    </Button>
  );
}
