import { Overline } from "./Overline";
import { HeadlineWithItalic } from "./HeadlineWithItalic";
import { PrimaryCTA } from "./PrimaryCTA";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-24 pb-16 px-6"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Texto */}
        <div className="lg:col-span-7 space-y-8">
          <Overline>Anderson Domingos .IA</Overline>

          <HeadlineWithItalic
            as="h1"
            lines={["Crie modelos femininas", "com qualidade de estúdio."]}
            italic="Usando só IA."
          />

          <p className="max-w-xl text-base md:text-lg text-[var(--color-text-secondary)] leading-relaxed text-pretty">
            Acesse gratuitamente os prompts que uso pra gerar imagens
            realistas em minutos, sem precisar de fotógrafa, modelo ou
            estúdio.
          </p>

          <div className="pt-2">
            <PrimaryCTA href="/?signup=1" size="lg">
              Quero acesso gratuito
            </PrimaryCTA>
          </div>
        </div>

        {/* Imagem placeholder */}
        <div className="lg:col-span-5">
          <div
            role="img"
            aria-label="Imagem da modelo gerada com IA (placeholder)"
            className="aspect-[3/4] w-full overflow-hidden rounded-lg border border-[var(--color-border-accent)] bg-[var(--color-surface)] flex items-center justify-center"
          >
            <span className="font-serif italic text-sm text-[var(--color-text-muted)]">
              imagem hero — placeholder
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
