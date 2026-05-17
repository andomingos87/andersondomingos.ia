import { Overline } from "./Overline";
import { HeadlineWithItalic } from "./HeadlineWithItalic";

const CARDS = [
  {
    title: "Os prompts",
    body: "Para modelos com roupas e produtos — prontos pra usar.",
  },
  {
    title: "Exemplos reais",
    body: "Resultado de cada prompt, sem filtro.",
  },
  {
    title: "Como adaptar",
    body: "Pra qualquer produto, roupa ou estilo visual.",
  },
];

export function Solution() {
  return (
    <section
      aria-labelledby="solution-heading"
      className="px-6 py-24 md:py-32 bg-[var(--color-bg)]"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl space-y-5">
          <Overline>o que você vai receber</Overline>
          <HeadlineWithItalic
            as="h2"
            lines={["Os prompts exatos", "que uso no dia a dia."]}
          />
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {CARDS.map((card) => (
            <article
              key={card.title}
              className="group rounded-b-lg border border-[var(--color-border)] border-t-2 border-t-[var(--color-primary)] bg-[var(--color-surface)] p-7 transition-colors duration-200 hover:border-[var(--color-border-accent)] hover:bg-[var(--color-surface-hover)] hover:border-t-[var(--color-primary)]"
            >
              <h3 className="font-sans text-xl font-semibold text-[var(--color-text-primary)]">
                {card.title}
              </h3>
              <p className="mt-3 text-sm text-[var(--color-text-secondary)] leading-relaxed">
                {card.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
