import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Skies Shipping & Clearing",
    short_name: "Skies",
    description:
      "Licensed customs clearing and freight company in Beirut, Lebanon — air, sea & land freight with live shipment tracking.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#007abe",
    icons: [
      {
        src: "/icon.png",
        sizes: "256x256",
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
