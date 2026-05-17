"use client";

import * as React from "react";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Mail } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  signInWithMagicLink,
  type AuthState,
} from "@/app/_actions/auth";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" size="lg" disabled={pending}>
      <span>{pending ? "Enviando..." : "Receber link"}</span>
      <ArrowRight className="h-4 w-4" />
    </Button>
  );
}

export function SignupDialog() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const open = searchParams.get("signup") === "1";

  const [state, formAction] = useActionState<AuthState | null, FormData>(
    signInWithMagicLink,
    null
  );

  const handleOpenChange = React.useCallback(
    (nextOpen: boolean) => {
      if (!nextOpen) {
        const next = new URLSearchParams(searchParams.toString());
        next.delete("signup");
        const qs = next.toString();
        router.replace(qs ? `/?${qs}` : "/", { scroll: false });
      }
    },
    [router, searchParams]
  );

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent>
        {state?.ok ? (
          <SuccessView email={state.email ?? ""} />
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>Receba os prompts grátis</DialogTitle>
              <DialogDescription>
                A gente manda um link mágico pro seu email — sem senha, sem
                cadastro chato.
              </DialogDescription>
            </DialogHeader>

            <form action={formAction} className="space-y-4">
              <div className="space-y-2">
                <label
                  htmlFor="signup-email"
                  className="text-xs uppercase tracking-[0.25em] text-[var(--color-text-muted)]"
                >
                  Seu melhor email
                </label>
                <Input
                  id="signup-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="voce@exemplo.com"
                  defaultValue={state?.email}
                />
              </div>

              {state?.error ? (
                <p
                  role="alert"
                  className="text-xs text-[var(--color-primary)]"
                >
                  {state.error}
                </p>
              ) : null}

              <SubmitButton />

              <p className="text-center text-[11px] text-[var(--color-text-muted)] tracking-wide">
                Sem spam. Cancelamento em 1 clique.
              </p>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

function SuccessView({ email }: { email: string }) {
  return (
    <div className="text-center space-y-5 py-2">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[var(--color-primary)] text-[var(--color-primary)]">
        <Mail className="h-5 w-5" />
      </div>
      <DialogHeader className="text-center">
        <DialogTitle className="text-center">
          Olha sua caixa de entrada
        </DialogTitle>
        <DialogDescription className="text-center">
          Mandamos um link mágico pra{" "}
          <span className="text-[var(--color-text-primary)]">{email}</span>.
          Clica nele e você entra direto na área dos prompts.
        </DialogDescription>
      </DialogHeader>
      <p className="text-[11px] text-[var(--color-text-muted)] tracking-wide">
        Não chegou em 1 minuto? Veja o spam ou tente outro email.
      </p>
    </div>
  );
}
