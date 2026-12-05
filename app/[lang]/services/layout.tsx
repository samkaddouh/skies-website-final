import type { Metadata } from "next"
import { BASE_URL, buildAlternates, type Locale } from "@/lib/i18n"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>
}): Promise<Metadata> {
  const { lang } = await params
  const ar = lang === "ar"
  return {
    title: ar
      ? "خدمات الشحن والتخليص الجمركي في بيروت"
      : "Shipping, Customs Clearance & Freight Services in Beirut",
    description: ar
      ? "شحن جوي وبحري (حاويات كاملة وجزئية) وبرّي، وتخليص جمركي مرخّص في مرفأ بيروت ومطار بيروت. شحن عبر الحدود ومن الباب إلى الباب في لبنان والمنطقة مع تتبّع مباشر."
      : "Air freight, sea freight (FCL & LCL), land freight, and licensed customs clearance at the Port of Beirut and Beirut Airport. Cross-border and door-to-door shipping across Lebanon and the region with live tracking.",
    alternates: buildAlternates("/services", lang as Locale),
    openGraph: {
      title: ar
        ? "خدمات الشحن والتخليص الجمركي في بيروت | Skies للشحن والتخليص"
        : "Shipping, Customs Clearance & Freight Services in Beirut | Skies Shipping & Clearing",
      description: ar
        ? "شحن جوي وبحري وبرّي، تخليص جمركي مرخّص في مرفأ بيروت ومطار بيروت، وتتبّع مباشر للشحنات."
        : "Air, sea & land freight, licensed customs clearance at the Port of Beirut and Beirut Airport, and live shipment tracking.",
      url: ar ? `${BASE_URL}/ar/services` : `${BASE_URL}/services`,
    },
  }
}

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children
}
