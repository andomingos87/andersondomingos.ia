import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
}

export function Logo({ className }: LogoProps) {
  return (
    <span
      className={cn(
        "inline-flex items-baseline gap-[2px] select-none",
        className
      )}
      aria-label="Anderson Domingos .IA"
    >
      <span
        className="font-serif text-[10px] uppercase tracking-[0.5em] text-[var(--color-primary)]"
        aria-hidden="true"
      >
        Anderson
      </span>
      <span className="font-sans font-semibold text-2xl text-[var(--color-text-primary)] leading-none">
        Domingos
        <span className="font-serif italic text-[var(--color-primary)]">.</span>
      </span>
    </span>
  );
}
