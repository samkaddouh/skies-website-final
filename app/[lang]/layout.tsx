import type React from "react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Inter, Cairo } from "next/font/google"
import "../globals.css"
import { LanguageProvider } from "@/contexts/LanguageContext"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import { Analytics } from "@vercel/analytics/react"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { getStructuredData } from "@/app/structured-data"
import GoogleAnalytics from "@/components/GoogleAnalytics"
import { BASE_URL, buildAlternates, isLocale, locales, type Locale } from "@/lib/i18n"

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" })
const cairo = Cairo({ subsets: ["arabic"], display: "swap", variable: "--font-cairo" })

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>
}): Promise<Metadata> {
  const { lang } = await params
  const ar = lang === "ar"

  return {
    metadataBase: new URL(BASE_URL),
    title: {
      default: ar
        ? "تخليص جمركي وشحن مع تتبّع مباشر — بيروت، لبنان | Skies Shipping & Clearing"
        : "Customs Clearance & Freight with Live Tracking — Beirut, Lebanon | Skies Shipping & Clearing",
      template: ar ? "%s | Skies للشحن والتخليص" : "%s | Skies Shipping & Clearing",
    },
    description: ar
      ? "شركة مرخّصة للتخليص الجمركي والشحن في مرفأ بيروت ومطار بيروت. شحن جوي وبحري وبرّي، تخليص جمركي، وبوابة عملاء لتتبّع الشحنات مباشرةً. نحن ننقلها، أنت تتابعها."
      : "Licensed customs clearing and freight company at the Port of Beirut and Beirut Airport. Air, sea & land freight, customs clearance, and a client portal with live shipment tracking. We Move It, You Track It.",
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
    alternates: buildAlternates("", lang as Locale),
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
      title: ar
        ? "Skies للشحن والتخليص — نحن ننقلها، أنت تتابعها."
        : "Skies Shipping & Clearing — We Move It, You Track It.",
      description: ar
        ? "شحن جوي وبحري وبرّي · تخليص جمركي · تتبّع مباشر. أول شركة تخليص في لبنان ببوابة عملاء فورية."
        : "Air, Sea & Land Freight · Customs Clearance · Live Tracking. The first clearing company in Lebanon with a real-time client portal.",
      url: ar ? `${BASE_URL}/ar` : BASE_URL,
      siteName: "Skies Shipping & Clearing",
      locale: ar ? "ar_LB" : "en_US",
      alternateLocale: ar ? "en_US" : "ar_LB",
      type: "website",
      images: ["/opengraph-image"],
    },
    twitter: {
      card: "summary_large_image",
      title: ar
        ? "Skies للشحن والتخليص — نحن ننقلها، أنت تتابعها."
        : "Skies Shipping & Clearing — We Move It, You Track It.",
      description: ar
        ? "شحن جوي وبحري وبرّي · تخليص جمركي · تتبّع مباشر — بيروت، لبنان."
        : "Air, Sea & Land Freight · Customs Clearance · Live Tracking — Beirut, Lebanon.",
    },
    verification: {
      google: process.env.GOOGLE_SITE_VERIFICATION,
    },
  }
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  if (!isLocale(lang)) {
    notFound()
  }
  const locale = lang as Locale
  const dir = locale === "ar" ? "rtl" : "ltr"

  return (
    <html lang={locale} dir={dir} className={`${inter.variable} ${cairo.variable}`}>
      <body className={`${inter.className} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(getStructuredData(locale)) }}
        />
        <LanguageProvider language={locale}>
          <Header />
          <main className={dir === "rtl" ? "font-cairo" : ""}>{children}</main>
          <Footer />
        </LanguageProvider>
        <Analytics />
        <SpeedInsights />
        <GoogleAnalytics />
      </body>
    </html>
  )
}
