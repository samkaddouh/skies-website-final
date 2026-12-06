"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import Image from "next/image"
import { useLanguage } from "@/contexts/LanguageContext"
import LocaleLink from "@/components/LocaleLink"
import { translations, type TranslationKey } from "@/utils/translations"
import { Menu, X, LogIn } from "lucide-react"

const Header: React.FC = () => {
  const { language } = useLanguage()
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const t = (key: TranslationKey) => translations[language][key]

  const navItems = [
    { href: "/", label: "home" },
    { href: "/services", label: "services" },
    { href: "/about", label: "about" },
    { href: "/resources", label: "resources" },
    { href: "/quote", label: "getQuote" },
    { href: "/contact", label: "contact" },
  ]

  // The language toggle navigates to the same page in the other language:
  // /about ↔ /ar/about, / ↔ /ar.
  const switchHref =
    language === "en"
      ? pathname === "/"
        ? "/ar"
        : `/ar${pathname}`
      : pathname.replace(/^\/ar/, "") || "/"

  return (
    <header className="bg-white/95 backdrop-blur border-b border-slate-200 sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-center h-16 md:h-20">
          <LocaleLink href="/" className="flex items-center shrink-0">
            <Image
              src="/Skies_Logo.png"
              alt="Skies Shipping & Clearing"
              width={758}
              height={530}
              className="h-12 w-auto md:h-16"
              priority
            />
          </LocaleLink>

          <nav className="hidden lg:block">
            <ul className="flex gap-7 items-center">
              {navItems.map((item) => (
                <li key={item.href}>
                  <LocaleLink
                    href={item.href}
                    className="text-slate-700 hover:text-sky-600 transition-colors text-[15px] font-medium"
                  >
                    {t(item.label as TranslationKey)}
                  </LocaleLink>
                </li>
              ))}
              <li>
                <LocaleLink
                  href="/demo"
                  className="text-sky-600 hover:text-sky-500 transition-colors text-[15px] font-semibold"
                >
                  {language === "ar" ? "احجز عرضاً" : "Book a Demo"}
                </LocaleLink>
              </li>
            </ul>
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <Link
              href={switchHref}
              className="text-slate-600 hover:text-slate-900 px-3 py-2 rounded-lg hover:bg-slate-100 transition-colors text-sm font-medium"
            >
              {language === "en" ? "عربي" : "English"}
            </Link>
            <a
              href="https://skieslogistics.com/login"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-600 hover:text-slate-900 px-3 py-2 rounded-lg hover:bg-slate-100 transition-colors text-sm font-medium"
            >
              <LogIn size={15} />
              {language === "ar" ? "دخول العملاء" : "Client Login"}
            </a>
            <LocaleLink
              href="/demo#book"
              className="inline-flex items-center bg-slate-950 text-white px-5 py-2.5 rounded-xl hover:bg-slate-800 transition-colors text-sm font-semibold"
            >
              {language === "ar" ? "ابدأ الآن" : "Get Started"}
            </LocaleLink>
          </div>

          <button
            className="lg:hidden text-slate-700 p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-100">
          <nav className="bg-white px-6 pt-3 pb-6">
            <ul className="space-y-1">
              {navItems.map((item) => (
                <li key={item.href}>
                  <LocaleLink
                    href={item.href}
                    className="block py-2.5 text-slate-800 hover:text-sky-600 transition-colors font-medium"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {t(item.label as TranslationKey)}
                  </LocaleLink>
                </li>
              ))}
              <li>
                <LocaleLink
                  href="/demo"
                  className="block py-2.5 text-sky-600 font-semibold"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {language === "ar" ? "احجز عرضاً" : "Book a Demo"}
                </LocaleLink>
              </li>
            </ul>
            <div className="mt-4 space-y-3">
              <LocaleLink
                href="/demo#book"
                className="flex items-center justify-center w-full bg-slate-950 text-white px-4 py-3 rounded-xl font-semibold"
                onClick={() => setMobileMenuOpen(false)}
              >
                {language === "ar" ? "ابدأ الآن" : "Get Started"}
              </LocaleLink>
              <a
                href="https://skieslogistics.com/login"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full text-slate-600 px-4 py-3 rounded-xl border border-slate-200 font-medium"
              >
                <LogIn size={16} />
                {language === "ar" ? "دخول العملاء" : "Client Login"}
              </a>
              <Link
                href={switchHref}
                className="block text-center w-full text-slate-600 px-4 py-2.5 rounded-xl border border-slate-200 font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                {language === "en" ? "عربي" : "English"}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}

export default Header
