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
      ? "عرض توضيحي لتتبّع الشحنات مباشرةً — بوابة العملاء"
      : "Live Shipment Tracking Demo — Client Portal",
    description: ar
      ? "شاهد بوابة عملاء Skies مباشرةً: تتبّع فوري للشحن الجوي والبحري والبرّي والتخليص الجمركي في بيروت، لبنان. احجز عرضاً خاصاً بك."
      : "See the Skies client portal live: real-time shipment tracking for air, sea & land freight and customs clearance in Beirut, Lebanon. Book a personal demo.",
    alternates: buildAlternates("/demo", lang as Locale),
    openGraph: {
      title: ar
        ? "عرض توضيحي لتتبّع الشحنات مباشرةً | Skies للشحن والتخليص"
        : "Live Shipment Tracking Demo | Skies Shipping & Clearing",
      description: ar
        ? "تتبّع فوري للشحن والتخليص الجمركي في بيروت. احجز عرضاً شخصياً لبوابة العملاء."
        : "Real-time shipment tracking for freight and customs clearance in Beirut. Book a personal demo of the client portal.",
      url: ar ? `${BASE_URL}/ar/demo` : `${BASE_URL}/demo`,
    },
  }
}

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return children
}
