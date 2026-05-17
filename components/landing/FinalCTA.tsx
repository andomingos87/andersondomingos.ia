import { HeadlineWithItalic } from "./HeadlineWithItalic";
import { PrimaryCTA } from "./PrimaryCTA";

export function FinalCTA() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="px-6 py-28 md:py-36 bg-[var(--color-surface-warm)]"
    >
      <div className="mx-auto max-w-2xl text-center space-y-8">
        <HeadlineWithItalic
          as="h2"
          lines={["Acesse agora."]}
          italic="É gratuito."
        />

        <p className="text-base md:text-lg text-[var(--color-text-secondary)] leading-relaxed">
          Sem spam. Só conteúdo que gera resultado.
        </p>

        <div className="pt-2 flex flex-col items-center gap-4">
          <PrimaryCTA href="/?signup=1" size="lg">
            Quero os prompts
          </PrimaryCTA>
          <p className="text-[11px] uppercase tracking-[0.25em] text-[var(--color-text-muted)]">
            Junte-se aos primeiros a testar
          </p>
        </div>
      </div>
    </section>
  );
}
