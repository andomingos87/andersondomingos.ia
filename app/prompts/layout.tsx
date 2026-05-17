import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";

export default async function PromptsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Proteção redundante ao proxy.ts — defesa em profundidade.
  if (!user) {
    redirect("/?signup=1");
  }

  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}
