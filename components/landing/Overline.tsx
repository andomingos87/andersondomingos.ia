import { cn } from "@/lib/utils";

interface OverlineProps {
  children: React.ReactNode;
  className?: string;
}

export function Overline({ children, className }: OverlineProps) {
  return <p className={cn("overline", className)}>{children}</p>;
}
