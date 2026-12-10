import { ImageResponse } from "next/og";
import { siteConfig } from "@/content/site";
import { ogContentType, ogSize } from "@/lib/og-size";

export { ogContentType, ogSize };

type OgImageInput = {
  title?: string;
  subtitle?: string;
  eyebrow?: string;
};

/** Cartão visual para WhatsApp, LinkedIn, iMessage e redes. */
export function createOgImage({
  title = siteConfig.shortName,
  subtitle = siteConfig.slogan,
  eyebrow = "Tocantins · Cerrado · Tecnologia",
}: OgImageInput = {}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          overflow: "hidden",
          background: "linear-gradient(165deg, #16382C 0%, #0F241C 48%, #1A2E24 100%)",
          color: "#F6F1E7",
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
        }}
      >
        {/* Sol / halo */}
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

        {/* Serra estilizada */}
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

        {/* Conteúdo */}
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
              alignItems: "center",
              gap: 18,
            }}
          >
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 999,
                border: "3px solid rgba(246,241,231,0.35)",
                background:
                  "linear-gradient(180deg, #FFC23D 0%, #EA5A1E 100%)",
                display: "flex",
              }}
            />
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 4,
              }}
            >
              <div
                style={{
                  fontSize: 28,
                  fontWeight: 700,
                  letterSpacing: "-0.03em",
                  color: "#F6F1E7",
                }}
              >
                {siteConfig.shortName}
              </div>
              <div
                style={{
                  fontSize: 18,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "rgba(246,241,231,0.62)",
                }}
              >
                {eyebrow}
              </div>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 22,
              maxWidth: 860,
              marginBottom: 36,
            }}
          >
            <div
              style={{
                fontSize: title.length > 28 ? 64 : 76,
                fontWeight: 800,
                lineHeight: 1.02,
                letterSpacing: "-0.045em",
                color: "#F6F1E7",
              }}
            >
              {title}
            </div>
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
