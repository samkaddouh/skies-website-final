import Script from "next/script"

// Google Analytics 4. The measurement ID is public (it ships in the client HTML),
// so it is set directly here. NEXT_PUBLIC_GA_ID can still override it per environment.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-C2JFFM48R6"

export default function GoogleAnalytics() {
  const gaId = GA_ID
  if (!gaId) return null

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${gaId}');
        `}
      </Script>
    </>
  )
}
