import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

// English is served at the root without a locale prefix, Arabic at /ar.
// Internally every route lives under app/[lang], so we rewrite non-/ar requests
// to /en/* (the URL in the browser stays clean). /ar/* already maps to [lang]=ar.
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Already Arabic — let it map to [lang]=ar as-is.
  if (pathname === "/ar" || pathname.startsWith("/ar/")) {
    return NextResponse.next()
  }

  // English: rewrite to the internal /en prefix without changing the visible URL.
  const url = request.nextUrl.clone()
  url.pathname = `/en${pathname === "/" ? "" : pathname}`
  return NextResponse.rewrite(url)
}

export const config = {
  // Skip Next internals, the API, generated metadata image routes, and any file
  // with an extension (sitemap.xml, robots.txt, icon.svg, images, etc.).
  matcher: ["/((?!_next/|api/|opengraph-image|apple-icon|.*\\..*).*)"],
}
