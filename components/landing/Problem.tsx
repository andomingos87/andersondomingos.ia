import { Overline } from "./Overline";
import { HeadlineWithItalic } from "./HeadlineWithItalic";

export function Problem() {
  return (
    <section
      aria-labelledby="problem-heading"
      className="px-6 py-24 md:py-32 bg-[var(--color-surface)]"
    >
      <div className="mx-auto max-w-2xl text-center space-y-6">
        <Overline>o problema</Overline>

        <HeadlineWithItalic
          as="h2"
          lines={[
            "Você já tentou criar fotos de produto com modelo",
            "e o resultado pareceu falso?",
          ]}
          className="!text-3xl md:!text-4xl"
        />

        <p className="text-base md:text-lg text-[var(--color-text-secondary)] leading-relaxed text-pretty">
          A maioria das pessoas erra porque usa o prompt errado —{" "}
          <span className="font-serif italic text-[var(--color-primary)]">
            não a ferramenta errada
          </span>
          .
        </p>
      </div>
    </section>
  );
}
