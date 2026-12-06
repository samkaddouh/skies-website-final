// Central i18n config. English is the default locale and lives at the root
// (/about); Arabic lives under /ar (/ar/about). The language is derived from the
// URL on the server, so crawlers see fully-rendered Arabic HTML.

export type Locale = "en" | "ar"

export const locales: Locale[] = ["en", "ar"]
export const defaultLocale: Locale = "en"

export const BASE_URL = "https://www.skieslb.com"

// Google Business Profile / Maps link — used for the clickable address and the
// sameAs / hasMap structured data so the site and the listing are one entity.
export const GMAPS_URL = "https://maps.app.goo.gl/Fjo8mAXkjx8U3f536"

export function isLocale(value: string): value is Locale {
  return (locales as string[]).includes(value)
}

// Prefix a clean English path (e.g. "/about", "/services?x=1", "/demo#book")
// for the given locale. English is returned unchanged; Arabic gets the /ar prefix.
export function localizedPath(path: string, lang: Locale): string {
  if (lang === "en") return path
  if (path === "/" || path === "") return "/ar"
  return `/ar${path}`
}

// Build the canonical + hreflang alternates for a given route path.
// `path` is the clean English path WITHOUT locale ("" for home, "/about", ...).
// Returns values relative to metadataBase so Next resolves them to absolute URLs.
export function buildAlternates(path: string, lang: Locale) {
  const en = path === "" ? "/" : path
  const ar = path === "" ? "/ar" : `/ar${path}`
  return {
    canonical: lang === "ar" ? ar : en,
    languages: {
      en,
      ar,
      "x-default": en,
    },
  }
}
