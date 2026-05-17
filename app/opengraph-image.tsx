import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Anderson Domingos .IA — Prompts para modelos com IA";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px 96px",
          background:
            "radial-gradient(ellipse at top right, #2a1a0e 0%, #0c0c0c 60%)",
          fontFamily: "sans-serif",
        }}
      >
        {/* Overline / brand */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            color: "#5a4a38",
            fontSize: 18,
            letterSpacing: 6,
            textTransform: "uppercase",
          }}
        >
          <span style={{ color: "#e07830" }}>Anderson</span>
          <span style={{ color: "#f5ede4" }}>Domingos</span>
          <span style={{ color: "#e07830", fontStyle: "italic" }}>.IA</span>
        </div>

        {/* Headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 16,
            maxWidth: 980,
          }}
        >
          <div
            style={{
              fontSize: 78,
              fontWeight: 600,
              lineHeight: 1.05,
              color: "#f5ede4",
              letterSpacing: -1,
            }}
          >
            Crie modelos femininas com qualidade de estúdio.
          </div>
          <div
            style={{
              fontSize: 56,
              fontStyle: "italic",
              color: "#e07830",
              lineHeight: 1.1,
            }}
          >
            Usando só IA.
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            color: "#5a4a38",
            fontSize: 22,
            letterSpacing: 3,
            textTransform: "uppercase",
          }}
        >
          <span>Prompts grátis →</span>
          <span style={{ color: "#e07830" }}>andersondomingos.ai</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
