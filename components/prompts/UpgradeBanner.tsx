import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";

export function UpgradeBanner() {
  return (
    <aside
      role="complementary"
      aria-label="Desbloqueie todos os prompts"
      className="rounded-lg border border-[var(--color-border-accent)] bg-[var(--color-surface-warm)] p-6 md:p-8"
    >
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-[var(--color-primary)]" />
            <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--color-primary)]">
              acesso completo
            </p>
          </div>
          <h2 className="font-sans text-xl md:text-2xl font-semibold text-[var(--color-text-primary)]">
            Desbloqueie todos os prompts premium
          </h2>
          <p className="text-sm text-[var(--color-text-secondary)] max-w-lg leading-relaxed">
            Editoriais, catálogo, lookbook e mais. Pagamento único, acesso
            vitalício, sem assinatura.
          </p>
        </div>

        <Button asChild size="lg" className="shrink-0">
          <Link href="/comprar">
            <span>Ver detalhes</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    </aside>
  );
}
