import type { Metadata } from "next"
import { notFound } from "next/navigation"
import LocaleLink from "@/components/LocaleLink"
import { ArrowRight, ArrowLeft, BookOpen } from "lucide-react"
import { buildAlternates, isLocale, type Locale } from "@/lib/i18n"
import { guides } from "@/lib/guides"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>
}): Promise<Metadata> {
  const { lang } = await params
  const ar = lang === "ar"
  return {
    title: ar ? "أدلة الشحن والتخليص الجمركي" : "Shipping & Customs Clearance Guides",
    description: ar
      ? "أدلة عملية حول الاستيراد إلى لبنان، والتخليص الجمركي في مرفأ بيروت، واختيار الشحن الجوي أو البحري أو البرّي."
      : "Practical guides on importing to Lebanon, customs clearance at the Port of Beirut, and choosing air, sea or land freight.",
    alternates: buildAlternates("/resources", lang as Locale),
  }
}

export default async function ResourcesPage({
  params,
}: {
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const locale = lang as Locale
  const ar = locale === "ar"
  const Arrow = ar ? ArrowLeft : ArrowRight

  return (
    <div className="bg-white">
      <section className="relative overflow-hidden bg-slate-950">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[400px] w-[700px] rounded-full bg-sky-500/20 blur-3xl" />
        <div className="container relative mx-auto px-6 sm:px-8 py-16 md:py-20">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white">
              {ar ? "أدلة الشحن والتخليص" : "Shipping & Clearance Guides"}
            </h1>
            <p className="mt-5 text-lg text-slate-300 leading-relaxed">
              {ar
                ? "شروحات عملية عن الاستيراد إلى لبنان والتخليص الجمركي واختيار وسيلة الشحن — من فريق مرخّص يعمل يومياً في مرفأ بيروت ومطار بيروت."
                : "Practical, no-jargon explainers on importing to Lebanon, customs clearance, and choosing a freight mode — from a licensed team that works the Port of Beirut and Beirut Airport every day."}
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="container mx-auto px-6 sm:px-8">
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
            {guides.map((g) => {
              const c = g[locale]
              return (
                <LocaleLink
                  key={g.slug}
                  href={`/resources/${g.slug}`}
                  className="group flex flex-col rounded-3xl ring-1 ring-slate-200 p-7 hover:ring-sky-300 hover:shadow-sm transition"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-100">
                    <BookOpen size={20} className="text-sky-600" strokeWidth={1.8} />
                  </span>
                  <h2 className="mt-5 text-xl font-bold text-slate-900 group-hover:text-sky-700 transition-colors leading-snug">
                    {c.title}
                  </h2>
                  <p className="mt-3 text-slate-600 leading-relaxed flex-1">{c.description}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600">
                    {ar ? "اقرأ الدليل" : "Read the guide"}
                    <Arrow size={15} />
                  </span>
                </LocaleLink>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
