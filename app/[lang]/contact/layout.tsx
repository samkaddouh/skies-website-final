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
      ? "اتصل بنا — الشحن والتخليص الجمركي في بيروت"
      : "Contact Us — Shipping & Customs Clearance in Beirut",
    description: ar
      ? "تواصل مع Skies للشحن والتخليص في بيروت، لبنان. اتصل على ‎+961 1 456 000‎ أو راسلنا على sales@skieslb.com للشحن الجوي والبحري والبرّي والتخليص الجمركي."
      : "Contact Skies Shipping & Clearing in Beirut, Lebanon. Call +961 1 456 000 or email sales@skieslb.com for air, sea & land freight and customs clearance.",
    alternates: buildAlternates("/contact", lang as Locale),
    openGraph: {
      title: ar
        ? "تواصل مع Skies للشحن والتخليص — بيروت، لبنان"
        : "Contact Skies Shipping & Clearing — Beirut, Lebanon",
      description: ar
        ? "تحدّث إلى شركة تخليص مرخّصة في بيروت: ‎+961 1 456 000‎ · sales@skieslb.com."
        : "Talk to a licensed clearing company in Beirut: +961 1 456 000 · sales@skieslb.com.",
      url: ar ? `${BASE_URL}/ar/contact` : `${BASE_URL}/contact`,
    },
  }
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children
}
