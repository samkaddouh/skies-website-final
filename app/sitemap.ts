import type { MetadataRoute } from "next"

const BASE_URL = "https://www.skieslb.com"

export default function sitemap(): MetadataRoute.Sitemap {
  // Stable date of the last meaningful content update. Bump this when page content
  // changes — using new Date() made every URL look edited on every deploy, which
  // trains crawlers to ignore the signal.
  const lastModified = new Date("2026-12-04")

  return [
    { url: `${BASE_URL}/`, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE_URL}/services`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/quote`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/about`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/demo`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/contact`, lastModified, changeFrequency: "monthly", priority: 0.6 },
  ]
}
