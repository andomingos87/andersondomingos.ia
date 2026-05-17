"use client";

import * as React from "react";
import { Check, Copy, Lock } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface PromptCardProps {
  title: string;
  body: string;
  tier: "free" | "premium";
  locked?: boolean;
}

export function PromptCard({ title, body, tier, locked }: PromptCardProps) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(body);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // ignore
    }
  };

  return (
    <article
      className={cn(
        "group flex flex-col rounded-b-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-6 transition-colors",
        tier === "premium"
          ? "border-t-2 border-t-[var(--color-primary)]"
          : "border-t border-t-[var(--color-border)]",
        "hover:border-[var(--color-border-accent)] hover:bg-[var(--color-surface-hover)]"
      )}
    >
      <header className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <p
            className={cn(
              "text-[10px] uppercase tracking-[0.3em]",
              tier === "premium"
                ? "text-[var(--color-primary)]"
                : "text-[var(--color-text-muted)]"
            )}
          >
            {tier === "premium" ? "premium" : "grátis"}
          </p>
          <h3 className="font-sans text-lg font-semibold text-[var(--color-text-primary)]">
            {title}
          </h3>
        </div>
        {locked ? (
          <div
            className="flex h-8 w-8 items-center justify-center rounded-sm border border-[var(--color-border-accent)] text-[var(--color-text-muted)]"
            aria-label="Bloqueado — upgrade necessário"
          >
            <Lock className="h-3.5 w-3.5" />
          </div>
        ) : null}
      </header>

      <div className="mt-4 flex-1">
        {locked ? (
          <p className="text-sm italic text-[var(--color-text-muted)] leading-relaxed">
            Disponível com o acesso completo. Desbloqueie todos os prompts
            premium pelo Mercado Pago.
          </p>
        ) : (
          <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed whitespace-pre-line">
            {body}
          </p>
        )}
      </div>

      {!locked ? (
        <div className="mt-5">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleCopy}
            aria-label={copied ? "Copiado" : "Copiar prompt"}
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>Copiado</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copiar prompt</span>
              </>
            )}
          </Button>
        </div>
      ) : null}
    </article>
  );
}
