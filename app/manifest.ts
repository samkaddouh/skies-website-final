import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Skies Shipping & Clearing",
    short_name: "Skies",
    description:
      "Licensed customs clearing and freight company in Beirut, Lebanon — air, sea & land freight with live shipment tracking.",
    start_url: "/",
    display: "standalone",
    background_color: "#020617",
    theme_color: "#0ea5e9",
    icons: [
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
      {
        src: "/Skies_Logo.png",
        sizes: "758x530",
        type: "image/png",
      },
    ],
  }
}
