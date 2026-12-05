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
      ? "من نحن — شركة تخليص مرخّصة في بيروت، لبنان"
      : "About Us — Licensed Clearing Company in Beirut, Lebanon",
    description: ar
      ? "Skies للشحن والتخليص شركة مرخّصة للتخليص الجمركي والشحن في بيروت، لبنان — الأولى ببوابة عملاء لتتبّع الشحنات مباشرةً."
      : "Skies Shipping & Clearing is a licensed customs clearing and freight company in Beirut, Lebanon — the first with a real-time client portal for live shipment tracking.",
    alternates: buildAlternates("/about", lang as Locale),
    openGraph: {
      title: ar
        ? "عن Skies للشحن والتخليص — بيروت، لبنان"
        : "About Skies Shipping & Clearing — Beirut, Lebanon",
      description: ar
        ? "شركة تخليص مرخّصة في بيروت تعمل كشركة تقنية: تسعير شفّاف وتتبّع مباشر للشحنات."
        : "A licensed clearing company in Beirut that works like a tech company: transparent pricing and live shipment tracking.",
      url: ar ? `${BASE_URL}/ar/about` : `${BASE_URL}/about`,
    },
  }
}

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children
}
