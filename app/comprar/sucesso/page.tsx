import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Clock } from "lucide-react";

import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { Overline } from "@/components/landing/Overline";
import { HeadlineWithItalic } from "@/components/landing/HeadlineWithItalic";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Pagamento confirmado",
  description: "Acesso completo desbloqueado.",
  robots: { index: false, follow: false },
};

export default async function SucessoPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const params = await searchParams;
  const isPending = params.status === "pending";

  // Tenta refrescar o tier (webhook pode ter chegado antes do redirect).
  let tier: "free" | "premium" = "free";
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("access_tier")
      .eq("id", user.id)
      .single();
    if (profile?.access_tier === "premium") {
      tier = "premium";
    }
  }

  return (
    <>
      <Navbar />

      <main className="px-6 pt-32 pb-24 md:pt-40">
        <div className="mx-auto max-w-xl text-center space-y-7">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[var(--color-primary)] text-[var(--color-primary)]">
            {isPending ? (
              <Clock className="h-7 w-7" />
            ) : (
              <CheckCircle2 className="h-7 w-7" />
            )}
          </div>

          <Overline>
            {isPending ? "pagamento em análise" : "pagamento confirmado"}
          </Overline>

          {isPending ? (
            <HeadlineWithItalic
              as="h1"
              lines={["Tô esperando o Mercado Pago"]}
              italic="confirmar."
            />
          ) : (
            <HeadlineWithItalic
              as="h1"
              lines={["Bem-vindo aos prompts."]}
              italic="É todo seu agora."
            />
          )}

          <p className="mx-auto max-w-md text-base md:text-lg text-[var(--color-text-secondary)] leading-relaxed">
            {isPending
              ? "Pagamentos por Pix e boleto podem demorar alguns minutos pra confirmar. Você recebe um email assim que liberar."
              : tier === "premium"
              ? "Seu acesso vitalício está liberado. Vai lá e gera as imagens."
              : "Estamos liberando seu acesso. Se demorar mais de 1 minuto, recarregue a página."}
          </p>

          <div className="pt-4">
            <Button asChild size="lg">
              <Link href="/prompts">
                <span>Ir para os prompts</span>
              </Link>
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
