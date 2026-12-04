import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { LanguageProvider } from "@/contexts/LanguageContext"
import LanguageAwareLayout from "@/components/LanguageAwareLayout"
import { Analytics } from "@vercel/analytics/react"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { structuredData } from "./structured-data"
import GoogleAnalytics from "@/components/GoogleAnalytics"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://www.skieslb.com"),
  title: {
    default: "Customs Clearance & Freight with Live Tracking — Beirut, Lebanon | Skies Shipping & Clearing",
    template: "%s | Skies Shipping & Clearing",
  },
  description:
    "Licensed customs clearing and freight company at the Port of Beirut and Beirut Airport. Air, sea & land freight, customs clearance, and a client portal with live shipment tracking. We Move It, You Track It.",
  keywords: [
    "customs clearance Beirut",
    "clearing company Beirut",
    "shipping company Beirut",
    "shipping company Lebanon",
    "freight forwarding Lebanon",
    "customs broker Lebanon",
    "Port of Beirut clearing",
    "Beirut Airport cargo clearance",
    "air freight Lebanon",
    "sea freight Beirut",
    "land freight Lebanon",
    "road freight Lebanon",
    "cross-border trucking Lebanon",
    "import export Lebanon",
    "shipment tracking Lebanon",
    "تخليص جمركي بيروت",
    "شركة شحن لبنان",
  ],
  alternates: {
    canonical: "/",
  },
  verification: {
    // Set GOOGLE_SITE_VERIFICATION in your environment (Vercel → Project → Settings →
    // Environment Variables) to the token from Google Search Console → "HTML tag" method.
    google: process.env.GOOGLE_SITE_VERIFICATION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Skies Shipping & Clearing — We Move It, You Track It.",
    description:
      "Air, Sea & Land Freight · Customs Clearance · Live Tracking. The first clearing company in Lebanon with a real-time client portal.",
    url: "https://www.skieslb.com",
    siteName: "Skies Shipping & Clearing",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Skies Shipping & Clearing — We Move It, You Track It.",
    description: "Air, Sea & Land Freight · Customs Clearance · Live Tracking — Beirut, Lebanon.",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={`${inter.className} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <LanguageProvider>
          <LanguageAwareLayout>{children}</LanguageAwareLayout>
        </LanguageProvider>
        <Analytics />
        <SpeedInsights />
        <GoogleAnalytics />
      </body>
    </html>
  )
}
