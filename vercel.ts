import { type VercelConfig } from "@vercel/config/v1";

const config: VercelConfig = {
  buildCommand: "pnpm build",
  installCommand: "pnpm install",
  framework: "nextjs",

  // Headers de segurança + cache de OG
  headers: [
    {
      source: "/(.*)",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        {
          key: "Permissions-Policy",
          value: "camera=(), microphone=(), geolocation=()",
        },
      ],
    },
    {
      source: "/opengraph-image",
      headers: [
        {
          key: "Cache-Control",
          value: "public, max-age=3600, s-maxage=86400",
        },
      ],
    },
  ],
};

export default config;
