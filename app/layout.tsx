import type { Metadata } from "next";
import { Outfit, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Anderson Domingos .IA — Prompts para modelos femininas com IA",
    template: "%s · Anderson Domingos .IA",
  },
  description:
    "Acesse gratuitamente os prompts para criar modelos femininas ultra-realistas com roupas e produtos usando IA — sem fotógrafa, modelo ou estúdio.",
  keywords: [
    "prompts IA",
    "modelos com IA",
    "fotografia de moda IA",
    "modelo feminina IA",
    "geração de imagens",
    "Anderson Domingos",
  ],
  authors: [{ name: "Anderson Domingos" }],
  creator: "Anderson Domingos",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: "Anderson Domingos .IA",
    title: "Anderson Domingos .IA — Prompts para modelos com IA",
    description:
      "Crie modelos femininas com qualidade de estúdio usando só IA. Acesse os prompts gratuitos.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anderson Domingos .IA",
    description:
      "Crie modelos femininas com qualidade de estúdio usando só IA.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${outfit.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--color-bg)] text-[var(--color-text-secondary)]">
        {children}
      </body>
    </html>
  );
}
