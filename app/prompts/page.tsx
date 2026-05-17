import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";
import { Overline } from "@/components/landing/Overline";
import { HeadlineWithItalic } from "@/components/landing/HeadlineWithItalic";
import { PromptCard } from "@/components/prompts/PromptCard";
import { UpgradeBanner } from "@/components/prompts/UpgradeBanner";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";

export const metadata: Metadata = {
  title: "Seus prompts",
  description: "Área protegida com os prompts liberados pra você.",
  robots: { index: false, follow: false },
};

export default async function PromptsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/?signup=1");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("access_tier, full_name")
    .eq("id", user.id)
    .single();

  const tier = profile?.access_tier ?? "free";

  // RLS já filtra: free só vê tier='free'. Premium vê tudo.
  const { data: prompts } = await supabase
    .from("prompts")
    .select("id, title, body, tier, sort_order")
    .order("sort_order", { ascending: true });

  const list = prompts ?? [];

  return (
    <main className="px-6 pt-32 pb-24 md:pt-40">
      <div className="mx-auto max-w-5xl">
        <header className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <Overline>seus prompts</Overline>
            <HeadlineWithItalic
              as="h1"
              lines={[
                tier === "premium"
                  ? "Tudo desbloqueado."
                  : "Os prompts grátis.",
              ]}
              italic={tier === "premium" ? "É só copiar." : "Pra você começar."}
            />
            <p className="text-sm text-[var(--color-text-muted)]">
              Logado como{" "}
              <span className="text-[var(--color-text-secondary)]">
                {user.email}
              </span>
            </p>
          </div>

          <form action="/auth/signout" method="post">
            <Button type="submit" variant="ghost" size="sm">
              <LogOut className="h-3.5 w-3.5" />
              <span>Sair</span>
            </Button>
          </form>
        </header>

        {tier === "free" ? (
          <div className="mt-12">
            <UpgradeBanner />
          </div>
        ) : null}

        <section className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.length === 0 ? (
            <p className="col-span-full text-center text-sm text-[var(--color-text-muted)] py-16">
              Nenhum prompt cadastrado ainda. Avisa o Anderson.
            </p>
          ) : (
            list.map((p) => (
              <PromptCard
                key={p.id}
                title={p.title}
                body={p.body}
                tier={p.tier}
                locked={false}
              />
            ))
          )}
        </section>
      </div>
    </main>
  );
}
