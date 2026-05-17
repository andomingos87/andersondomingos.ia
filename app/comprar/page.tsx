import type { Metadata } from "next";
import Link from "next/link";

import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { Overline } from "@/components/landing/Overline";
import { HeadlineWithItalic } from "@/components/landing/HeadlineWithItalic";
import { Button } from "@/components/ui/button";
import { startCheckout } from "@/app/_actions/checkout";
import { PREMIUM_PRICE, PREMIUM_TITLE } from "@/lib/mercadopago";
import { createClient } from "@/lib/supabase/server";
import { ArrowRight, Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Acesso completo aos prompts",
  description:
    "Pacote completo: todos os prompts premium, exemplos e atualizações vitalícias. Pagamento único via Pix, cartão ou boleto.",
};

const FEATURES = [
  "Todos os prompts premium (modelo + produto + lookbook)",
  "Exemplos reais de cada prompt, sem filtro",
  "Variantes pra qualquer roupa, produto ou cenário",
  "Atualizações vitalícias quando novos prompts entram",
  "Acesso imediato pelo link mágico no seu email",
];

export default async function ComprarPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const params = await searchParams;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const priceFormatted = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(PREMIUM_PRICE);

  // JSON-LD: Product + Offer
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: PREMIUM_TITLE,
    description:
      "Pacote completo dos prompts de IA para modelos femininas — Anderson Domingos .IA",
    brand: { "@type": "Brand", name: "Anderson Domingos .IA" },
    offers: {
      "@type": "Offer",
      price: PREMIUM_PRICE,
      priceCurrency: "BRL",
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <>
      <Navbar />

      <main className="px-6 pt-32 pb-24 md:pt-40">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <div className="mx-auto max-w-3xl">
          {params.status === "failure" ? (
            <div className="mb-10 rounded-md border border-[var(--color-border-accent)] bg-[var(--color-surface)] px-5 py-4 text-sm text-[var(--color-text-secondary)]">
              O pagamento não foi concluído. Sem problema — você pode tentar
              de novo a qualquer momento.
            </div>
          ) : null}

          <div className="text-center space-y-6">
            <Overline>acesso completo</Overline>
            <HeadlineWithItalic
              as="h1"
              lines={["Todos os prompts."]}
              italic="Acesso vitalício."
            />
            <p className="mx-auto max-w-xl text-base md:text-lg text-[var(--color-text-secondary)] leading-relaxed">
              Pula a versão grátis e desbloqueia tudo de uma vez. Pagamento
              único — Pix, cartão ou boleto, processado pelo Mercado Pago.
            </p>
          </div>

          <div className="mt-14 rounded-lg border border-[var(--color-border)] border-t-2 border-t-[var(--color-primary)] bg-[var(--color-surface)] p-8 md:p-10">
            <div className="flex flex-col items-center gap-3 border-b border-[var(--color-border)] pb-8">
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-text-muted)]">
                Pagamento único
              </p>
              <p className="font-sans text-5xl font-semibold text-[var(--color-text-primary)]">
                {priceFormatted}
              </p>
              <p className="font-serif italic text-sm text-[var(--color-text-muted)]">
                ou em até 3x sem juros no cartão
              </p>
            </div>

            <ul className="my-8 space-y-3">
              {FEATURES.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-3 text-sm text-[var(--color-text-secondary)]"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            {user ? (
              <form action={startCheckout}>
                <Button type="submit" size="lg" className="w-full">
                  <span>Comprar com Mercado Pago</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </form>
            ) : (
              <Button asChild size="lg" className="w-full">
                <Link href="/?signup=1">
                  <span>Entrar e comprar</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            )}

            <p className="mt-4 text-center text-[11px] uppercase tracking-[0.25em] text-[var(--color-text-muted)]">
              Pagamento seguro · Mercado Pago
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
