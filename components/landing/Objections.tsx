import { Overline } from "./Overline";
import { HeadlineWithItalic } from "./HeadlineWithItalic";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = [
  {
    q: "Precisa saber programar?",
    a: "Não. Você cola o prompt, gera a imagem. É isso.",
  },
  {
    q: "Funciona em qual ferramenta?",
    a: "ChatGPT (GPT-4o) e Sora. Ambas têm planos gratuitos pra começar.",
  },
  {
    q: "Quanto tempo leva pra gerar uma imagem?",
    a: "Menos de 5 minutos por imagem — incluindo escolher o prompt, colar e ajustar.",
  },
];

export function Objections() {
  return (
    <section
      aria-labelledby="objections-heading"
      className="px-6 py-24 md:py-32 bg-[var(--color-surface)]"
    >
      <div className="mx-auto max-w-3xl space-y-10">
        <div className="space-y-5 text-center">
          <Overline>perguntas frequentes</Overline>
          <HeadlineWithItalic
            as="h2"
            lines={["Antes que você pergunte"]}
            italic="é simples mesmo."
          />
        </div>

        <Accordion type="single" collapsible className="w-full">
          {FAQ.map((item, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger>{item.q}</AccordionTrigger>
              <AccordionContent>{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
