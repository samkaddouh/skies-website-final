"use client"

import { createContext, useContext } from "react"
import type { ReactNode } from "react"
import type { Locale } from "@/lib/i18n"

interface LanguageContextType {
  language: Locale
  dir: "ltr" | "rtl"
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

// Language now comes from the URL (the /[lang] route segment) and is passed in
// from the server layout, so the very first server-rendered HTML is already in the
// right language and direction — no localStorage, no client-side flip.
export function LanguageProvider({ language, children }: { language: Locale; children: ReactNode }) {
  const dir: "ltr" | "rtl" = language === "ar" ? "rtl" : "ltr"
  return <LanguageContext.Provider value={{ language, dir }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
