"use client"

import type React from "react"
import { useLanguage } from "@/contexts/LanguageContext"
import { faq } from "@/lib/faq"
import { ChevronDown } from "lucide-react"

const Faq: React.FC = () => {
  const { language } = useLanguage()
  const items = faq[language]
  const ar = language === "ar"

  return (
    <section className="py-16 md:py-24 bg-slate-50" aria-labelledby="faq-heading">
      <div className="container mx-auto px-6 sm:px-8 max-w-3xl">
        <h2 id="faq-heading" className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 text-center">
          {ar ? "الأسئلة الشائعة" : "Frequently Asked Questions"}
        </h2>
        <p className="mt-4 text-center text-slate-600">
          {ar
            ? "كل ما تحتاج معرفته عن شركة Skies للشحن والتخليص في بيروت، لبنان."
            : "Everything you need to know about Skies Shipping & Clearing in Beirut, Lebanon."}
        </p>

        <div className="mt-10 space-y-4">
          {items.map((item, i) => (
            <details
              key={i}
              className="group rounded-xl border border-slate-200 bg-white px-5 py-4 open:shadow-sm transition-shadow"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 font-semibold text-slate-900 list-none [&::-webkit-details-marker]:hidden">
                <span>{item.q}</span>
                <ChevronDown
                  size={20}
                  className="shrink-0 text-sky-500 transition-transform duration-200 group-open:rotate-180"
                />
              </summary>
              <p className="mt-3 text-slate-600 leading-relaxed">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Faq
