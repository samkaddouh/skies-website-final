import type { Metadata } from "next"
import { notFound } from "next/navigation"
import LocaleLink from "@/components/LocaleLink"
import { Check, ArrowRight, ArrowLeft } from "lucide-react"
import { BASE_URL, buildAlternates, isLocale, locales, type Locale } from "@/lib/i18n"
import { getService, services, serviceSlugs } from "@/lib/services"

export function generateStaticParams() {
  return locales.flatMap((lang) => serviceSlugs.map((service) => ({ lang, service })))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; service: string }>
}): Promise<Metadata> {
  const { lang, service } = await params
  const svc = getService(service)
  if (!svc || !isLocale(lang)) return {}
  const c = svc[lang]
  const path = `/services/${svc.slug}`
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    alternates: buildAlternates(path, lang as Locale),
    openGraph: {
      title: `${c.metaTitle} | Skies Shipping & Clearing`,
      description: c.metaDescription,
      url: lang === "ar" ? `${BASE_URL}/ar${path}` : `${BASE_URL}${path}`,
    },
  }
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ lang: string; service: string }>
}) {
  const { lang, service } = await params
  if (!isLocale(lang)) notFound()
  const svc = getService(service)
  if (!svc) notFound()

  const locale = lang as Locale
  const ar = locale === "ar"
  const c = svc[locale]
  const Arrow = ar ? ArrowLeft : ArrowRight
  const Icon = svc.icon
  const path = `/services/${svc.slug}`
  const url = ar ? `${BASE_URL}/ar${path}` : `${BASE_URL}${path}`

  const related = services.filter((s) => s.slug !== svc.slug)

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: c.title,
        description: c.metaDescription,
        serviceType: c.title,
        url,
        inLanguage: locale,
        provider: { "@id": `${BASE_URL}/#business` },
        areaServed: [
          { "@type": "Country", name: "Lebanon" },
          { "@type": "City", name: "Beirut" },
        ],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: ar ? "الرئيسية" : "Home",
            item: ar ? `${BASE_URL}/ar` : BASE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: ar ? "خدماتنا" : "Services",
            item: ar ? `${BASE_URL}/ar/services` : `${BASE_URL}/services`,
          },
          { "@type": "ListItem", position: 3, name: c.title, item: url },
        ],
      },
    ],
  }

  return (
    <div className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-950">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[400px] w-[700px] rounded-full bg-sky-500/20 blur-3xl" />
        <div className="container relative mx-auto px-6 sm:px-8 py-14 md:py-20">
          <nav className="mb-6 text-sm text-slate-400" aria-label="Breadcrumb">
            <LocaleLink href="/" className="hover:text-sky-400 transition-colors">
              {ar ? "الرئيسية" : "Home"}
            </LocaleLink>
            <span className="mx-2">/</span>
            <LocaleLink href="/services" className="hover:text-sky-400 transition-colors">
              {ar ? "خدماتنا" : "Services"}
            </LocaleLink>
            <span className="mx-2">/</span>
            <span className="text-slate-300">{c.title}</span>
          </nav>
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-sky-500/15 ring-1 ring-sky-500/30">
              <Icon size={28} className="text-sky-400" strokeWidth={1.8} />
            </span>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white">{c.title}</h1>
          </div>
          <p className="mt-5 max-w-2xl text-lg text-slate-300 leading-relaxed">{c.lead}</p>
        </div>
      </section>

      {/* Overview */}
      <section className="py-14 md:py-20">
        <div className="container mx-auto px-6 sm:px-8">
          <div className="max-w-3xl space-y-5 text-lg text-slate-700 leading-relaxed">
            <p>{c.body}</p>
            <p>{c.extended}</p>
          </div>

          {/* What's included */}
          <div className="mt-12 max-w-3xl">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              {ar ? "ماذا يشمل" : "What's included"}
            </h2>
            <ul className="mt-6 grid sm:grid-cols-2 gap-4">
              {c.points.map((point) => (
                <li key={point} className="flex items-start gap-3 rounded-2xl ring-1 ring-slate-200 p-4">
                  <Check size={20} className="mt-0.5 shrink-0 text-sky-600" strokeWidth={2.2} />
                  <span className="text-slate-700">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div className="mt-12 flex flex-wrap gap-3">
            <LocaleLink
              href="/quote"
              className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-6 py-3.5 text-base font-semibold text-white hover:bg-sky-400 transition-colors"
            >
              {ar ? "اطلب عرض سعر" : "Get a Quote"}
              <Arrow size={18} />
            </LocaleLink>
            <LocaleLink
              href="/contact"
              className="inline-flex items-center rounded-xl ring-1 ring-slate-300 px-6 py-3.5 text-base font-semibold text-slate-900 hover:bg-slate-50 transition-colors"
            >
              {ar ? "تواصل معنا" : "Contact Us"}
            </LocaleLink>
          </div>
        </div>
      </section>

      {/* Related services */}
      <section className="py-14 md:py-20 bg-slate-50 border-t border-slate-100">
        <div className="container mx-auto px-6 sm:px-8">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            {ar ? "خدمات أخرى" : "Other services"}
          </h2>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {related.map((s) => {
              const rc = s[locale]
              const RIcon = s.icon
              return (
                <LocaleLink
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="group flex flex-col rounded-2xl bg-white ring-1 ring-slate-200 p-6 hover:ring-sky-300 hover:shadow-sm transition"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-100">
                    <RIcon size={20} className="text-sky-600" strokeWidth={1.8} />
                  </span>
                  <h3 className="mt-4 font-semibold text-slate-900 group-hover:text-sky-700 transition-colors">
                    {rc.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-500 leading-relaxed">{rc.lead}</p>
                </LocaleLink>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
