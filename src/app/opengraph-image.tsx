import { ImageResponse } from "next/og";

export const alt = "Stackholic — B2B SaaS Development Company";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Branded 1200×630 social card, generated at build time for every route. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #0a1b3d 0%, #102347 60%, #0a4fd0 140%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 18,
              height: 18,
              borderRadius: 9999,
              background: "#1f9d57",
              boxShadow: "0 0 0 6px rgba(31,157,87,0.25)",
            }}
          />
          <div style={{ fontSize: 26, letterSpacing: 6, textTransform: "uppercase", color: "#b3bfd9" }}>
            Stackholic Infotech
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.08, letterSpacing: -2 }}>
            B2B SaaS Development Company
          </div>
          <div style={{ fontSize: 32, color: "#b3bfd9", lineHeight: 1.4 }}>
            Secure, scalable SaaS platforms, custom software, web &amp; mobile apps.
          </div>
        </div>
        <div style={{ display: "flex", gap: 40, fontSize: 26, color: "#7ea0ff" }}>
          <span>140+ projects</span>
          <span>15+ industries</span>
          <span>www.stackholic.com</span>
        </div>
      </div>
    ),
    size,
  );
}
