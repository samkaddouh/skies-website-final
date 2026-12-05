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
      ? "اطلب عرض سعر للشحن والتخليص الجمركي — بيروت، لبنان"
      : "Get a Shipping & Customs Clearance Quote — Beirut, Lebanon",
    description: ar
      ? "اطلب عرض سعر مجاني للشحن الجوي أو البحري أو البرّي أو التخليص الجمركي في بيروت. ردّ سريع من شركة تخليص مرخّصة في مرفأ بيروت ومطار بيروت."
      : "Request a free quote for air freight, sea freight, land freight, or customs clearance in Beirut. Fast response from a licensed clearing company at the Port of Beirut and Beirut Airport.",
    alternates: buildAlternates("/quote", lang as Locale),
    openGraph: {
      title: ar
        ? "اطلب عرض سعر للشحن والتخليص — بيروت | Skies للشحن والتخليص"
        : "Get a Shipping & Customs Clearance Quote — Beirut | Skies Shipping & Clearing",
      description: ar
        ? "عرض سعر مجاني للشحن الجوي والبحري والبرّي والتخليص الجمركي في بيروت، لبنان. ردّ سريع وتسعير شفّاف."
        : "Free quote for air, sea & land freight and customs clearance in Beirut, Lebanon. Fast response, transparent pricing.",
      url: ar ? `${BASE_URL}/ar/quote` : `${BASE_URL}/quote`,
    },
  }
}

export default function QuoteLayout({ children }: { children: React.ReactNode }) {
  return children
}
