import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/content/site";
import { ogContentType, ogSize } from "@/lib/og-size";

export { ogContentType, ogSize };

type OgImageInput = {
  title?: string;
  subtitle?: string;
  eyebrow?: string;
  /** Usa o wordmark oficial no lugar do título tipográfico. */
  brandWordmark?: boolean;
};

async function wordmarkDataUri() {
  const file = await readFile(
    join(process.cwd(), "public/brand/wordmark-cream.svg"),
  );
  return `data:image/svg+xml;base64,${file.toString("base64")}`;
}

/** Cartão visual para WhatsApp, LinkedIn, iMessage e redes. */
export async function createOgImage({
  title = siteConfig.shortName,
  subtitle = siteConfig.slogan,
  eyebrow = "Tocantins · Cerrado · Tecnologia",
  brandWordmark = false,
}: OgImageInput = {}) {
  const wordmarkSrc = brandWordmark ? await wordmarkDataUri() : null;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          overflow: "hidden",
          background:
            "linear-gradient(165deg, #16382C 0%, #0F241C 48%, #1A2E24 100%)",
          color: "#F6F1E7",
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -80,
            right: -40,
            width: 420,
            height: 420,
            borderRadius: 999,
            background:
              "radial-gradient(circle, rgba(200,147,43,0.55) 0%, rgba(200,147,43,0.12) 42%, transparent 70%)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 72,
            right: 110,
            width: 118,
            height: 118,
            borderRadius: 999,
            background: "#C8932B",
            display: "flex",
          }}
        />

        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 210,
            display: "flex",
            background:
              "linear-gradient(180deg, transparent 0%, rgba(8,22,16,0.35) 40%, #0B1A14 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: -40,
            bottom: 0,
            width: 520,
            height: 180,
            borderRadius: "60% 40% 0 0",
            background: "#1F4636",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 280,
            bottom: 0,
            width: 640,
            height: 150,
            borderRadius: "50% 50% 0 0",
            background: "#2A5A45",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -80,
            bottom: 0,
            width: 520,
            height: 200,
            borderRadius: "45% 55% 0 0",
            background: "#16382C",
            display: "flex",
          }}
        />

        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            height: "100%",
            padding: "64px 72px 56px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 18,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "rgba(246,241,231,0.62)",
            }}
          >
            {eyebrow}
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 28,
              maxWidth: 920,
              marginBottom: 28,
            }}
          >
            {wordmarkSrc ? (
              <img
                src={wordmarkSrc}
                width={720}
                height={132}
                alt=""
                style={{ width: 720, height: 132, objectFit: "contain" }}
              />
            ) : (
              <div
                style={{
                  fontSize: title.length > 28 ? 64 : 76,
                  fontWeight: 800,
                  lineHeight: 1.02,
                  letterSpacing: "-0.045em",
                  color: "#F6F1E7",
                  textTransform: "lowercase",
                }}
              >
                {title}
              </div>
            )}
            <div
              style={{
                fontSize: 30,
                lineHeight: 1.3,
                color: "rgba(246,241,231,0.78)",
                maxWidth: 760,
              }}
            >
              {subtitle}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 24,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                fontSize: 22,
                color: "#C8932B",
                fontWeight: 600,
              }}
            >
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 999,
                  background: "#C8932B",
                  display: "flex",
                }}
              />
              cerratins.com.br
            </div>
            <div
              style={{
                fontSize: 20,
                color: "rgba(246,241,231,0.55)",
              }}
            >
              Sistemas · Automação · IA
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...ogSize,
    },
  );
}
