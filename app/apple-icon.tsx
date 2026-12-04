import { ImageResponse } from "next/og"

// Square icon used when someone adds the site to an iOS/Android home screen.
// Generated (not the non-square logo) so it renders crisply without letterboxing.
export const size = { width: 180, height: 180 }
export const contentType = "image/png"

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0f172a 0%, #0c4a6e 100%)",
          color: "#ffffff",
          fontSize: 110,
          fontWeight: 800,
          fontFamily: "sans-serif",
        }}
      >
        S
      </div>
    ),
    { ...size },
  )
}
