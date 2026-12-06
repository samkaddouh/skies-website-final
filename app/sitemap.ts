import type { MetadataRoute } from "next"
import { BASE_URL } from "@/lib/i18n"
import { serviceSlugs } from "@/lib/services"
import { guideSlugs } from "@/lib/guides"

type ChangeFreq = NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>

const routes: { path: string; changeFrequency: ChangeFreq; priority: number }[] = [
  { path: "", changeFrequency: "weekly", priority: 1 },
  { path: "/services", changeFrequency: "monthly", priority: 0.9 },
  { path: "/quote", changeFrequency: "monthly", priority: 0.9 },
  ...serviceSlugs.map((slug) => ({
    path: `/services/${slug}`,
    changeFrequency: "monthly" as ChangeFreq,
    priority: 0.8,
  })),
  { path: "/resources", changeFrequency: "weekly", priority: 0.7 },
  ...guideSlugs.map((slug) => ({
    path: `/resources/${slug}`,
    changeFrequency: "monthly" as ChangeFreq,
    priority: 0.7,
  })),
  { path: "/about", changeFrequency: "monthly", priority: 0.7 },
  { path: "/demo", changeFrequency: "monthly", priority: 0.7 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.6 },
]

export default function sitemap(): MetadataRoute.Sitemap {
  // Stable date of the last meaningful content update. Bump when page content
  // changes rather than using new Date(), which made every URL look edited on
  // every deploy and trained crawlers to ignore the signal.
  const lastModified = new Date("2026-12-04")

  return routes.map((r) => {
    const en = `${BASE_URL}${r.path || "/"}`
    const ar = `${BASE_URL}/ar${r.path}`
    return {
      url: en,
      lastModified,
      changeFrequency: r.changeFrequency,
      priority: r.priority,
      alternates: {
        languages: { en, ar },
      },
    }
  })
}
