"use client"

import type React from "react"
import Link from "next/link"
import { useLanguage } from "@/contexts/LanguageContext"
import { localizedPath } from "@/lib/i18n"

type LocaleLinkProps = Omit<React.ComponentProps<typeof Link>, "href"> & {
  // A clean English path, e.g. "/about" or "/demo#book". It is automatically
  // prefixed with /ar when the current page is Arabic, so visitors stay in their
  // language as they navigate.
  href: string
}

const LocaleLink: React.FC<LocaleLinkProps> = ({ href, ...props }) => {
  const { language } = useLanguage()
  return <Link href={localizedPath(href, language)} {...props} />
}

export default LocaleLink
