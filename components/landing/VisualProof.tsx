export function VisualProof() {
  return (
    <section
      aria-label="Prova visual — imagens geradas com IA"
      className="px-6 py-24 md:py-32 bg-[var(--color-bg)]"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              role="img"
              aria-label={`Imagem ${n} gerada com IA (placeholder)`}
              className="aspect-[4/5] overflow-hidden rounded-lg border border-[var(--color-border-accent)] bg-[var(--color-surface)] flex items-center justify-center transition-colors hover:border-[var(--color-primary)]"
            >
              <span className="font-serif italic text-sm text-[var(--color-text-muted)]">
                {n}
              </span>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center font-serif italic text-sm text-[var(--color-text-muted)]">
          100% gerado com IA · sem estúdio · sem modelo real
        </p>
      </div>
    </section>
  );
}
