import type { Metadata } from "next"
import { notFound } from "next/navigation"
import LocaleLink from "@/components/LocaleLink"
import { ArrowRight, ArrowLeft } from "lucide-react"
import { BASE_URL, buildAlternates, isLocale, locales, type Locale } from "@/lib/i18n"
import { getGuide, guideSlugs } from "@/lib/guides"

export function generateStaticParams() {
  return locales.flatMap((lang) => guideSlugs.map((guide) => ({ lang, guide })))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; guide: string }>
}): Promise<Metadata> {
  const { lang, guide } = await params
  const g = getGuide(guide)
  if (!g || !isLocale(lang)) return {}
  const c = g[lang]
  const path = `/resources/${g.slug}`
  return {
    title: c.title,
    description: c.description,
    alternates: buildAlternates(path, lang as Locale),
    openGraph: {
      title: c.title,
      description: c.description,
      url: lang === "ar" ? `${BASE_URL}/ar${path}` : `${BASE_URL}${path}`,
      type: "article",
    },
  }
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ lang: string; guide: string }>
}) {
  const { lang, guide } = await params
  if (!isLocale(lang)) notFound()
  const g = getGuide(guide)
  if (!g) notFound()

  const locale = lang as Locale
  const ar = locale === "ar"
  const c = g[locale]
  const Arrow = ar ? ArrowLeft : ArrowRight
  const path = `/resources/${g.slug}`
  const url = ar ? `${BASE_URL}/ar${path}` : `${BASE_URL}${path}`

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: c.title,
        description: c.description,
        inLanguage: locale,
        datePublished: g.datePublished,
        dateModified: g.datePublished,
        mainEntityOfPage: url,
        author: { "@id": `${BASE_URL}/#business` },
        publisher: { "@id": `${BASE_URL}/#business` },
      },
      {
        "@type": "FAQPage",
        mainEntity: c.faq.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: ar ? "الرئيسية" : "Home", item: ar ? `${BASE_URL}/ar` : BASE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: ar ? "أدلة" : "Guides",
            item: ar ? `${BASE_URL}/ar/resources` : `${BASE_URL}/resources`,
          },
          { "@type": "ListItem", position: 3, name: c.title, item: url },
        ],
      },
    ],
  }

  return (
    <div className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="relative overflow-hidden bg-slate-950">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[400px] w-[700px] rounded-full bg-sky-500/20 blur-3xl" />
        <div className="container relative mx-auto px-6 sm:px-8 py-14 md:py-20">
          <nav className="mb-6 text-sm text-slate-400" aria-label="Breadcrumb">
            <LocaleLink href="/" className="hover:text-sky-400 transition-colors">
              {ar ? "الرئيسية" : "Home"}
            </LocaleLink>
            <span className="mx-2">/</span>
            <LocaleLink href="/resources" className="hover:text-sky-400 transition-colors">
              {ar ? "أدلة" : "Guides"}
            </LocaleLink>
          </nav>
          <h1 className="max-w-3xl text-3xl md:text-5xl font-bold tracking-tight text-white leading-tight">
            {c.title}
          </h1>
        </div>
      </section>

      <article className="py-14 md:py-20">
        <div className="container mx-auto px-6 sm:px-8">
          <div className="max-w-3xl mx-auto">
            <p className="text-xl text-slate-700 leading-relaxed">{c.intro}</p>

            {c.sections.map((section) => (
              <section key={section.heading} className="mt-10">
                <h2 className="text-2xl font-bold tracking-tight text-slate-900">{section.heading}</h2>
                <div className="mt-4 space-y-4 text-lg text-slate-700 leading-relaxed">
                  {section.body.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </section>
            ))}

            {/* FAQ */}
            <section className="mt-14">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                {ar ? "أسئلة شائعة" : "Frequently asked questions"}
              </h2>
              <div className="mt-6 space-y-4">
                {c.faq.map((item, i) => (
                  <details
                    key={i}
                    className="group rounded-xl border border-slate-200 bg-white px-5 py-4 open:shadow-sm transition-shadow"
                  >
                    <summary className="cursor-pointer font-semibold text-slate-900 list-none [&::-webkit-details-marker]:hidden">
                      {item.q}
                    </summary>
                    <p className="mt-3 text-slate-600 leading-relaxed">{item.a}</p>
                  </details>
                ))}
              </div>
            </section>

            {/* CTA */}
            <div className="mt-14 rounded-3xl bg-slate-950 px-8 py-10 text-center">
              <h2 className="text-2xl font-bold text-white">
                {ar ? "جاهز لشحن أو تخليص بضائعك؟" : "Ready to ship or clear your cargo?"}
              </h2>
              <p className="mt-3 text-slate-300">
                {ar
                  ? "أخبرنا ماذا تشحن — نسعّرها، نخلّصها، وأنت تتابعها مباشرة."
                  : "Tell us what you're shipping — we'll quote it, clear it, and you'll track it live."}
              </p>
              <LocaleLink
                href="/quote"
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-sky-500 px-6 py-3.5 text-base font-semibold text-white hover:bg-sky-400 transition-colors"
              >
                {ar ? "اطلب عرض سعر" : "Get a Quote"}
                <Arrow size={18} />
              </LocaleLink>
            </div>
          </div>
        </div>
      </article>
    </div>
  )
}
