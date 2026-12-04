import { ImageResponse } from "next/og"

// Branded 1200x630 card shown when the site is shared on WhatsApp, LinkedIn,
// Facebook, X, iMessage, etc. Next.js wires this up as og:image and twitter:image
// automatically for the whole site (per-route files can override it later).
export const alt = "Skies Shipping & Clearing — We Move It, You Track It."
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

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
          background: "linear-gradient(135deg, #020617 0%, #0f172a 55%, #0c4a6e 100%)",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              background: "#0ea5e9",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 40,
            }}
          >
            ✈
          </div>
          <div style={{ color: "#7dd3fc", fontSize: 30, fontWeight: 600, letterSpacing: 2 }}>
            BEIRUT · LEBANON
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ color: "#ffffff", fontSize: 76, fontWeight: 800, lineHeight: 1.05 }}>
            Skies Shipping
          </div>
          <div style={{ color: "#ffffff", fontSize: 76, fontWeight: 800, lineHeight: 1.05 }}>
            &amp; Clearing
          </div>
          <div style={{ color: "#38bdf8", fontSize: 40, fontWeight: 600, marginTop: 20 }}>
            We Move It, You Track It.
          </div>
        </div>

        <div style={{ color: "#cbd5e1", fontSize: 30, fontWeight: 500 }}>
          Air · Sea · Land Freight   ·   Customs Clearance   ·   Live Tracking
        </div>
      </div>
    ),
    { ...size },
  )
}
