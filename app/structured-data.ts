import { faq } from "@/lib/faq"
import { GMAPS_URL } from "@/lib/i18n"

const BASE_URL = "https://www.skieslb.com"
const BUSINESS_ID = `${BASE_URL}/#business`

// Social / third-party profiles that confirm this is the same real-world entity.
// Adding these (Google Business Profile, Facebook, Instagram, LinkedIn) is one of the
// strongest signals for both Google's Knowledge Graph and AI answer engines. Fill in
// the real URLs as they become available.
const sameAs: string[] = [
  GMAPS_URL,
  // Add social profiles as they go live (strengthens entity recognition):
  // "https://www.facebook.com/...",
  // "https://www.instagram.com/...",
  // "https://www.linkedin.com/company/...",
]

const services = [
  {
    name: "Customs Clearance",
    description:
      "Licensed customs clearance at the Port of Beirut and Beirut Rafic Hariri International Airport.",
  },
  {
    name: "Air Freight",
    description: "Air freight to and from Beirut Airport with live shipment tracking.",
  },
  {
    name: "Sea Freight",
    description: "FCL and LCL sea freight through the Port of Beirut.",
  },
  {
    name: "Land Freight",
    description:
      "Cross-border FTL and LTL road freight to and from Lebanon and the region.",
  },
  {
    name: "Live Shipment Tracking",
    description: "Real-time client portal to track shipments and clearance status.",
  },
]

// Returns the schema.org graph for the given page language. The business and
// website entities are language-neutral; the FAQ is emitted in the page's language
// so the structured data always matches the visible, server-rendered content.
export function getStructuredData(lang: "en" | "ar") {
  return {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["LocalBusiness", "MovingCompany"],
      "@id": BUSINESS_ID,
      name: "Skies Shipping & Clearing",
      alternateName: ["Skies Lebanon", "Skies Shipping and Clearing", "شركة Skies للشحن والتخليص"],
      slogan: "We Move It, You Track It.",
      foundingDate: "2003-05",
      description:
        "Licensed customs clearing and freight forwarding company in Beirut, Lebanon. Air, sea & land freight, customs clearance at the Port of Beirut and Beirut Airport, with live shipment tracking through a client portal.",
      url: BASE_URL,
      logo: `${BASE_URL}/Skies_Logo.png`,
      image: `${BASE_URL}/Skies_Logo.png`,
      telephone: "+961 1 456 000",
      email: "sales@skieslb.com",
      priceRange: "$$",
      currenciesAccepted: "USD",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Beydoun Bldg, 1st Floor, Airport Road",
        addressLocality: "Beirut",
        addressRegion: "Beirut",
        addressCountry: "LB",
      },
      hasMap: GMAPS_URL,
      geo: {
        "@type": "GeoCoordinates",
        latitude: 33.8938,
        longitude: 35.5018,
      },
      areaServed: [
        { "@type": "Country", name: "Lebanon" },
        { "@type": "City", name: "Beirut" },
      ],
      knowsLanguage: ["en", "ar"],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "08:00",
          closes: "17:00",
        },
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+961 1 456 000",
        email: "sales@skieslb.com",
        contactType: "customer service",
        areaServed: "LB",
        availableLanguage: ["en", "ar"],
      },
      sameAs,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Shipping & Clearing Services",
        itemListElement: services.map((s) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: s.name,
            description: s.description,
            provider: { "@id": BUSINESS_ID },
          },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${BASE_URL}/#website`,
      url: BASE_URL,
      name: "Skies Shipping & Clearing",
      publisher: { "@id": BUSINESS_ID },
      inLanguage: ["en", "ar"],
    },
    {
      "@type": "FAQPage",
      "@id": `${BASE_URL}${lang === "ar" ? "/ar" : ""}/#faq`,
      inLanguage: lang,
      mainEntity: faq[lang].map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    },
  ],
  }
}
