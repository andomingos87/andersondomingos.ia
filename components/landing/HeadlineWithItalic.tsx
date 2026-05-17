import { cn } from "@/lib/utils";

interface HeadlineWithItalicProps {
  lines: string[];
  italic?: string;
  as?: "h1" | "h2";
  className?: string;
  italicClassName?: string;
}

export function HeadlineWithItalic({
  lines,
  italic,
  as: Tag = "h1",
  className,
  italicClassName,
}: HeadlineWithItalicProps) {
  const baseSize =
    Tag === "h1"
      ? "text-4xl md:text-5xl lg:text-6xl leading-tight"
      : "text-3xl md:text-4xl lg:text-5xl leading-tight";

  return (
    <Tag
      className={cn(
        "font-sans font-semibold text-[var(--color-text-primary)] text-balance tracking-tight",
        baseSize,
        className
      )}
    >
      {lines.map((line, i) => (
        <span key={i} className="block">
          {line}
        </span>
      ))}
      {italic ? (
        <span className={cn("block mt-2", "headline-italic", italicClassName)}>
          {italic}
        </span>
      ) : null}
    </Tag>
  );
}
