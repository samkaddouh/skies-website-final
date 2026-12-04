// Shared FAQ content — rendered both as visible on-page content (components/Faq.tsx)
// and as FAQPage structured data (app/structured-data.ts). Keeping a single source
// means the JSON-LD always matches what users and crawlers see on the page, which is
// what Google and AI answer engines (AEO) require to trust and cite it.

export interface FaqItem {
  q: string
  a: string
}

export const faq: { en: FaqItem[]; ar: FaqItem[] } = {
  en: [
    {
      q: "Who is Skies Shipping & Clearing?",
      a: "Skies Shipping & Clearing is a licensed customs clearing and freight forwarding company based in Beirut, Lebanon. We handle air, sea and land freight and customs clearance at the Port of Beirut and Beirut Rafic Hariri International Airport, and we give every client a portal to track their shipments in real time.",
    },
    {
      q: "Where is Skies Shipping & Clearing located?",
      a: "We are based in Beirut, Lebanon, and operate at the Port of Beirut and Beirut Rafic Hariri International Airport. You can reach us by phone at +961 1 456 000 or by email at sales@skieslb.com.",
    },
    {
      q: "What services does Skies offer?",
      a: "We provide customs clearance, air freight, sea freight (FCL and LCL), cross-border land freight, and real-time shipment tracking through our client portal.",
    },
    {
      q: "Can I track my shipment online?",
      a: "Yes. Every Skies client gets access to a client portal that shows the live status of their shipments and customs clearance — that is why our slogan is “We Move It, You Track It.”",
    },
    {
      q: "Do you handle customs clearance at the Port of Beirut?",
      a: "Yes. We are a licensed customs broker and clear shipments at both the Port of Beirut and Beirut Rafic Hariri International Airport.",
    },
    {
      q: "Do you offer cross-border land freight from Lebanon?",
      a: "Yes. We arrange full-truckload (FTL) and less-than-truckload (LTL) road freight between Lebanon and the wider region.",
    },
    {
      q: "How do I get a shipping or clearance quote?",
      a: "Request a quote on our website quote page, call us at +961 1 456 000, or email sales@skieslb.com. Share your shipment type, origin, and destination and we will respond with pricing.",
    },
    {
      q: "What are your working hours?",
      a: "Our office is open Monday to Friday, 8:00 AM to 5:00 PM. We are closed on Saturday and Sunday.",
    },
  ],
  ar: [
    {
      q: "من هي شركة Skies للشحن والتخليص؟",
      a: "Skies للشحن والتخليص هي شركة مرخّصة للتخليص الجمركي والشحن مقرّها بيروت، لبنان. نتولّى الشحن الجوي والبحري والبرّي والتخليص الجمركي في مرفأ بيروت ومطار بيروت رفيق الحريري الدولي، ونوفّر لكل عميل بوابة لتتبّع شحناته مباشرةً.",
    },
    {
      q: "أين يقع مقر شركة Skies للشحن والتخليص؟",
      a: "مقرّنا في بيروت، لبنان، ونعمل في مرفأ بيروت ومطار بيروت رفيق الحريري الدولي. يمكنكم التواصل معنا على الرقم ‎+961 1 456 000‎ أو عبر البريد الإلكتروني sales@skieslb.com.",
    },
    {
      q: "ما هي الخدمات التي تقدّمها Skies؟",
      a: "نقدّم التخليص الجمركي، والشحن الجوي، والشحن البحري (حاويات كاملة وجزئية)، والشحن البرّي عبر الحدود، وتتبّع الشحنات مباشرةً عبر بوابة العملاء.",
    },
    {
      q: "هل يمكنني تتبّع شحنتي عبر الإنترنت؟",
      a: "نعم. يحصل كل عميل لدى Skies على بوابة تُظهر حالة شحناته والتخليص الجمركي مباشرةً — ولهذا شعارنا “نحن ننقلها، أنت تتابعها”.",
    },
    {
      q: "هل تتولّون التخليص الجمركي في مرفأ بيروت؟",
      a: "نعم. نحن مخلّص جمركي مرخّص ونخلّص الشحنات في كل من مرفأ بيروت ومطار بيروت رفيق الحريري الدولي.",
    },
    {
      q: "هل تقدّمون خدمة الشحن البرّي عبر الحدود من لبنان؟",
      a: "نعم. ننظّم الشحن البرّي بحمولة شاحنة كاملة (FTL) أو جزئية (LTL) بين لبنان والمنطقة.",
    },
    {
      q: "كيف أحصل على عرض سعر للشحن أو التخليص؟",
      a: "اطلبوا عرض سعر من صفحة عروض الأسعار على موقعنا، أو اتصلوا بنا على ‎+961 1 456 000‎، أو راسلونا على sales@skieslb.com. أرسلوا لنا نوع الشحنة ونقطة الانطلاق والوجهة وسنوافيكم بالسعر.",
    },
    {
      q: "ما هي ساعات عملكم؟",
      a: "مكتبنا مفتوح من الاثنين إلى الجمعة، من الساعة 8:00 صباحاً حتى 5:00 مساءً. نحن مغلقون يومي السبت والأحد.",
    },
  ],
}
