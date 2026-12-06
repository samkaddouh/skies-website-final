import {
  Plane,
  Ship,
  Truck,
  FileCheck,
  ShieldCheck,
  Thermometer,
  Warehouse,
  type LucideIcon,
} from "lucide-react"

// Single source of truth for services — used by the services hub page and by the
// dedicated per-service pages (app/[lang]/services/[service]). Each service has a
// stable slug (its URL), bilingual content, an extended paragraph for depth on its
// own page, and a meta description for SEO/AEO.

export interface ServiceCopy {
  title: string
  lead: string
  body: string
  extended: string
  points: string[]
  metaTitle: string
  metaDescription: string
}

export interface Service {
  slug: string
  icon: LucideIcon
  en: ServiceCopy
  ar: ServiceCopy
}

export const services: Service[] = [
  {
    slug: "air-freight",
    icon: Plane,
    en: {
      title: "Air Freight",
      lead: "Urgent cargo through Beirut Airport, without the airport chaos.",
      body: "We book, consolidate, and receive air shipments at Beirut Rafic Hariri International Airport — airport-to-airport or door-to-door. From AWB issuance to airline follow-up, one team owns the file from origin to release.",
      extended:
        "Air freight is the right call when time matters more than cost — spare parts that stop a production line, pharmaceuticals on a shelf-life clock, samples that have to land before a deadline. Skies handles both import and export through Beirut Airport (BEY), working with our origin agents to collect cargo on EXW or FOB terms and consolidate where it saves you money. Because we are also the licensed customs broker, the shipment doesn't change hands when it lands: the same team that booked the flight clears it at the airport and releases it to you, with every document in your portal.",
      points: [
        "Import & export via Beirut Airport (BEY)",
        "EXW and FOB pickups coordinated with our origin agents",
        "Priority handling for urgent and time-critical cargo",
        "AWB and all documents uploaded to your portal account",
      ],
      metaTitle: "Air Freight to & from Beirut Airport (BEY)",
      metaDescription:
        "Import and export air freight through Beirut Rafic Hariri International Airport with in-house customs clearance and live tracking. Airport-to-airport or door-to-door.",
    },
    ar: {
      title: "الشحن الجوي",
      lead: "شحنات عاجلة عبر مطار بيروت، من دون فوضى المطار.",
      body: "نحجز وندمج ونستلم الشحنات الجوية في مطار رفيق الحريري الدولي — من مطار إلى مطار أو من الباب إلى الباب. من إصدار بوليصة الشحن إلى متابعة شركة الطيران، فريق واحد يتولى الملف من المنشأ حتى الإفراج.",
      extended:
        "الشحن الجوي هو الخيار الصحيح حين يكون الوقت أهم من الكلفة — قطع غيار توقف خط إنتاج، أو أدوية محدودة الصلاحية، أو عيّنات يجب أن تصل قبل موعد نهائي. تتولى سكايز الاستيراد والتصدير عبر مطار بيروت (BEY) بالتنسيق مع وكلائنا في بلد المنشأ لاستلام البضائع بشروط EXW أو FOB ودمجها حين يوفّر ذلك عليك. ولأننا أيضاً المخلّص الجمركي المرخّص، لا تنتقل الشحنة إلى جهة أخرى عند وصولها: الفريق نفسه الذي حجز الرحلة يخلّصها في المطار ويفرج عنها إليك، مع كل مستند في بوابتك.",
      points: [
        "استيراد وتصدير عبر مطار بيروت (BEY)",
        "استلام EXW وFOB بالتنسيق مع وكلائنا في بلد المنشأ",
        "معالجة أولوية للشحنات العاجلة والحساسة للوقت",
        "بوليصة الشحن وجميع المستندات في حسابك على البوابة",
      ],
      metaTitle: "الشحن الجوي من وإلى مطار بيروت",
      metaDescription:
        "استيراد وتصدير الشحن الجوي عبر مطار رفيق الحريري الدولي مع تخليص جمركي من فريقنا وتتبّع مباشر. من مطار إلى مطار أو من الباب إلى الباب.",
    },
  },
  {
    slug: "sea-freight",
    icon: Ship,
    en: {
      title: "Sea Freight — FCL & LCL",
      lead: "Full containers or consolidated cargo through the Port of Beirut.",
      body: "Whether it's a full 40' container or a few pallets in consolidation, we manage the ocean leg and everything after it: shipping-line follow-up, delivery order collection, port handling, and gate-out.",
      extended:
        "Sea freight carries the bulk of Lebanon's trade, and the Port of Beirut is where most of it lands. Skies manages the full ocean cycle — full-container-load for large volumes and LCL consolidation when you're shipping less than a container — then handles the part most freight forwarders leave to you: collecting the delivery order from the shipping line, port handling, and gate-out. With clearance in-house, your container moves from vessel to release without a handoff, and your bill of lading and duties receipts stay visible in your portal the whole time.",
      points: [
        "FCL: 20', 40', 40'HC, reefer and special equipment",
        "LCL consolidation for smaller shipments",
        "D/O collection and shipping-line coordination handled for you",
        "B/L and duties receipts visible in your portal",
      ],
      metaTitle: "Sea Freight (FCL & LCL) via the Port of Beirut",
      metaDescription:
        "Full-container and LCL sea freight through the Port of Beirut, with delivery-order collection, port handling, and in-house customs clearance. Track your B/L live.",
    },
    ar: {
      title: "الشحن البحري — حاويات كاملة ومجمّعة",
      lead: "حاويات كاملة أو شحن مجمّع عبر مرفأ بيروت.",
      body: "سواء كانت حاوية 40 قدماً كاملة أو بضع طبليات مجمّعة، ندير الرحلة البحرية وكل ما بعدها: متابعة خط الشحن، استلام إذن التسليم، معاملات المرفأ، والخروج من البوابة.",
      extended:
        "يحمل الشحن البحري الجزء الأكبر من تجارة لبنان، ومرفأ بيروت هو حيث يصل معظمها. تدير سكايز الدورة البحرية كاملة — حاويات كاملة للأحجام الكبيرة وتجميع LCL حين تشحن أقل من حاوية — ثم تتولى الجزء الذي يتركه معظم وكلاء الشحن لك: استلام إذن التسليم من خط الشحن، ومعاملات المرفأ، والخروج من البوابة. ومع التخليص من فريقنا، تنتقل حاويتك من الباخرة إلى الإفراج من دون انتقال بين جهات، وتبقى بوليصة الشحن وإيصالات الرسوم ظاهرة في بوابتك طوال الوقت.",
      points: [
        "حاويات كاملة: 20 و40 و40HC ومبرّدة ومعدات خاصة",
        "تجميع الشحنات الصغيرة (LCL)",
        "استلام إذن التسليم والتنسيق مع خط الشحن نيابة عنك",
        "بوليصة الشحن وإيصالات الرسوم ظاهرة في بوابتك",
      ],
      metaTitle: "الشحن البحري (حاويات كاملة ومجمّعة) عبر مرفأ بيروت",
      metaDescription:
        "شحن بحري بحاويات كاملة وتجميع LCL عبر مرفأ بيروت، مع استلام إذن التسليم ومعاملات المرفأ والتخليص الجمركي من فريقنا. تابع بوليصتك مباشرة.",
    },
  },
  {
    slug: "land-freight",
    icon: Truck,
    en: {
      title: "Land Freight — FTL & LTL",
      lead: "Overland trucking across the region, when air is too costly and sea too slow.",
      body: "Road freight connects Lebanon to the region by truck. We arrange full-truckload and groupage transport — including cross-border movements to and from Syria, Jordan, Iraq, Turkey and the GCC — with customs transit, border formalities, and the same live tracking wrapped around every leg.",
      extended:
        "When air is too expensive and sea too slow, the road is the sweet spot — especially for regional trade. Skies arranges full-truckload (FTL) for dedicated loads and groupage (LTL) when you're sharing space, across the corridors that connect Lebanon to Syria, Jordan, Iraq, Turkey and the Gulf. Cross-border trucking lives or dies on paperwork, so we handle customs transit and border-crossing formalities end-to-end, and your CMR and transit documents land in your portal as each leg clears.",
      points: [
        "Full-truckload (FTL) and groupage (LTL / part-load) options",
        "Cross-border road freight to and from Lebanon and the region",
        "Customs transit and border-crossing formalities handled end-to-end",
        "CMR and transit documents uploaded to your portal account",
      ],
      metaTitle: "Land Freight (FTL & LTL) — Cross-Border Trucking from Lebanon",
      metaDescription:
        "Full-truckload and groupage road freight between Lebanon and Syria, Jordan, Iraq, Turkey and the GCC, with customs transit and border formalities handled end-to-end.",
    },
    ar: {
      title: "الشحن البري — حمولات كاملة ومجمّعة",
      lead: "نقل برّي عبر المنطقة، حين يكون الجوي مكلفاً والبحري بطيئاً.",
      body: "يربط الشحن البرّي لبنان بالمنطقة عبر الشاحنات. نؤمّن النقل بالحمولة الكاملة أو المجمّعة — بما في ذلك العبور البرّي من وإلى سوريا والأردن والعراق وتركيا ودول الخليج — مع معاملات العبور الجمركي وإجراءات الحدود، والتتبّع المباشر نفسه حول كل مرحلة.",
      extended:
        "حين يكون الجوي باهظاً والبحري بطيئاً، يكون الطريق البرّي الحل الأمثل — خصوصاً للتجارة الإقليمية. تؤمّن سكايز الحمولة الكاملة (FTL) للشحنات المخصّصة والحمولة المجمّعة (LTL) عند مشاركة المساحة، عبر الممرات التي تربط لبنان بسوريا والأردن والعراق وتركيا والخليج. ويعتمد النقل عبر الحدود كلياً على الأوراق، لذا نتولى معاملات العبور الجمركي وإجراءات الحدود من البداية للنهاية، وتصل مستندات CMR والعبور إلى بوابتك مع تخليص كل مرحلة.",
      points: [
        "حمولة كاملة (FTL) أو مجمّعة (LTL / حمولة جزئية)",
        "شحن برّي عبر الحدود من وإلى لبنان وفي أنحاء المنطقة",
        "معاملات العبور الجمركي وإجراءات الحدود من البداية للنهاية",
        "مستندات CMR والعبور في حسابك على البوابة",
      ],
      metaTitle: "الشحن البري (حمولات كاملة ومجمّعة) — نقل عبر الحدود من لبنان",
      metaDescription:
        "شحن برّي بحمولة كاملة أو مجمّعة بين لبنان وسوريا والأردن والعراق وتركيا ودول الخليج، مع معاملات العبور الجمركي وإجراءات الحدود من البداية للنهاية.",
    },
  },
  {
    slug: "customs-clearance",
    icon: FileCheck,
    en: {
      title: "Customs Clearance",
      lead: "Our core craft — in-house licensed brokers, not subcontractors.",
      body: "Skies is a licensed customs clearing company. Our own brokers work the Port of Beirut and Beirut Airport daily: tariff classification, declarations, inspections, and release. No middlemen, no black box — you see the official duties receipt in your account.",
      extended:
        "Customs clearance is where shipments get stuck — and where Skies started. We are a licensed customs clearing company with our own brokers at the Port of Beirut and Beirut Rafic Hariri International Airport, not a forwarder that subcontracts the hard part. That means tariff classification and a duty estimate before you commit, declarations filed correctly the first time, inspection attendance in person, and follow-up until release. Because there are no middlemen, there's no black box: the official customs duties receipt is uploaded straight to your portal.",
      points: [
        "Licensed in-house brokers at port and airport",
        "Tariff classification and duty estimation before you commit",
        "Inspection attendance and follow-up until release",
        "Official customs duties receipts uploaded to your portal",
      ],
      metaTitle: "Customs Clearance at the Port of Beirut & Beirut Airport",
      metaDescription:
        "Licensed in-house customs brokers clearing at the Port of Beirut and Beirut Airport: tariff classification, declarations, inspections, and release with official duties receipts.",
    },
    ar: {
      title: "التخليص الجمركي",
      lead: "اختصاصنا الأساسي — مخلّصون مرخّصون من فريقنا، لا متعاقدون.",
      body: "سكايز شركة تخليص جمركي مرخّصة. مخلّصونا يعملون يومياً في مرفأ بيروت ومطار بيروت: التصنيف الجمركي، البيانات، المعاينات، والإفراج. لا وسطاء ولا غموض — ترى إيصال الرسوم الرسمي في حسابك.",
      extended:
        "التخليص الجمركي هو حيث تتعثّر الشحنات — ومنه بدأت سكايز. نحن شركة تخليص جمركي مرخّصة لها مخلّصوها في مرفأ بيروت ومطار رفيق الحريري الدولي، لا وكيل شحن يتعاقد على الجزء الصعب. هذا يعني تصنيفاً جمركياً وتقديراً للرسوم قبل أن تلتزم، وبيانات تُقدَّم بشكل صحيح من أول مرة، وحضوراً شخصياً للمعاينات، ومتابعة حتى الإفراج. ولأنه لا وسطاء، لا غموض: يُرفع إيصال الرسوم الجمركية الرسمي مباشرة إلى بوابتك.",
      points: [
        "مخلّصون مرخّصون من فريقنا في المرفأ والمطار",
        "التصنيف الجمركي وتقدير الرسوم قبل أن تلتزم",
        "حضور المعاينات والمتابعة حتى الإفراج",
        "إيصالات الرسوم الجمركية الرسمية في بوابتك",
      ],
      metaTitle: "التخليص الجمركي في مرفأ بيروت ومطار بيروت",
      metaDescription:
        "مخلّصون جمركيون مرخّصون من فريقنا في مرفأ بيروت ومطار بيروت: التصنيف الجمركي والبيانات والمعاينات والإفراج مع إيصالات رسوم رسمية.",
    },
  },
  {
    slug: "regulatory-compliance",
    icon: ShieldCheck,
    en: {
      title: "Regulatory Compliance",
      lead: "MOH, MOA, MOE and IRI approvals — before your cargo becomes a problem.",
      body: "Pharma, food, cosmetics, and medical devices don't clear on customs paperwork alone. We manage ministry approvals end-to-end: Ministry of Public Health, Agriculture, Economy, and IRI conformity — filed correctly, followed up daily.",
      extended:
        "Regulated goods have a second gate beyond customs: ministry approval. A pharmaceutical shipment without a valid MOH import license, or food without an MOA permit, won't clear no matter how clean the customs file is. Skies manages that layer end-to-end — Ministry of Public Health licenses for pharma and medical devices, Ministry of Agriculture permits for food and agricultural goods, Ministry of Economy and IRI conformity for consumer products — filed correctly and chased daily so approval and clearance land together instead of one holding up the other.",
      points: [
        "Pharmaceuticals & medical devices — MOH import licenses",
        "Food & agricultural products — MOA permits",
        "Cosmetics and consumer goods — MOH / MOE requirements",
        "IRI conformity certificates coordinated with the port file",
      ],
      metaTitle: "Regulatory Compliance — MOH, MOA, MOE & IRI Approvals in Lebanon",
      metaDescription:
        "End-to-end ministry approvals for regulated imports to Lebanon: MOH licenses for pharma, MOA permits for food, and IRI conformity — filed and followed up until release.",
    },
    ar: {
      title: "الامتثال التنظيمي",
      lead: "موافقات وزارات الصحة والزراعة والاقتصاد وIRI — قبل أن تصبح شحنتك مشكلة.",
      body: "الأدوية والأغذية ومستحضرات التجميل والأجهزة الطبية لا تُخلَّص بالأوراق الجمركية وحدها. ندير موافقات الوزارات من البداية للنهاية: وزارة الصحة العامة، الزراعة، الاقتصاد، وشهادات مطابقة IRI — تُقدَّم بشكل صحيح وتُتابَع يومياً.",
      extended:
        "للبضائع الخاضعة للرقابة بوابة ثانية بعد الجمارك: موافقة الوزارة. فشحنة أدوية من دون رخصة استيراد سارية من وزارة الصحة، أو أغذية من دون تصريح وزارة الزراعة، لن تُخلَّص مهما كان الملف الجمركي سليماً. تدير سكايز هذه الطبقة من البداية للنهاية — رخص وزارة الصحة للأدوية والأجهزة الطبية، وتصاريح وزارة الزراعة للأغذية والمنتجات الزراعية، ومتطلبات وزارة الاقتصاد ومطابقة IRI للسلع الاستهلاكية — تُقدَّم بشكل صحيح وتُتابَع يومياً لتصل الموافقة والتخليص معاً.",
      points: [
        "الأدوية والأجهزة الطبية — تراخيص استيراد من وزارة الصحة",
        "الأغذية والمنتجات الزراعية — تصاريح وزارة الزراعة",
        "مستحضرات التجميل والسلع الاستهلاكية — متطلبات الصحة والاقتصاد",
        "شهادات مطابقة IRI بالتنسيق مع ملف المرفأ",
      ],
      metaTitle: "الامتثال التنظيمي — موافقات الصحة والزراعة والاقتصاد وIRI في لبنان",
      metaDescription:
        "موافقات الوزارات من البداية للنهاية للواردات الخاضعة للرقابة في لبنان: رخص الصحة للأدوية، وتصاريح الزراعة للأغذية، ومطابقة IRI — حتى الإفراج.",
    },
  },
  {
    slug: "cold-chain",
    icon: Thermometer,
    en: {
      title: "Cold-Chain Handling",
      lead: "2–8°C pharma shipments, with conditional release done right.",
      body: "Temperature-sensitive cargo doesn't wait in line. We coordinate cold-room storage, priority processing, and conditional-release procedures with MOH so your 2–8°C shipments move from aircraft to cold truck to your warehouse without breaking the chain.",
      extended:
        "A broken cold chain can write off an entire shipment, so temperature-sensitive cargo can't sit in a queue. Skies coordinates cold-room storage at Beirut Airport, priority processing, and the conditional-release procedures the Ministry of Public Health requires for pharma — so your 2–8°C shipments move from aircraft to cold room to refrigerated truck to your warehouse without a gap. It's customs clearance and cold-chain logistics handled by the same team, so nothing waits for a handoff.",
      points: [
        "2–8°C and controlled-temperature pharma handling",
        "Conditional-release procedures with the Ministry of Public Health",
        "Cold-room coordination at Beirut Airport",
        "Refrigerated last-mile delivery to your facility",
      ],
      metaTitle: "Cold-Chain Handling — 2–8°C Pharma Logistics in Beirut",
      metaDescription:
        "Temperature-controlled 2–8°C pharma handling at Beirut Airport: cold-room storage, MOH conditional release, and refrigerated last-mile delivery without breaking the chain.",
    },
    ar: {
      title: "سلسلة التبريد",
      lead: "شحنات أدوية بدرجة 2–8 مئوية، مع إفراج مشروط بإجراءات صحيحة.",
      body: "الشحنات الحساسة للحرارة لا تنتظر في الطابور. ننسّق التخزين المبرّد والمعالجة ذات الأولوية وإجراءات الإفراج المشروط مع وزارة الصحة، لتنتقل شحناتك من الطائرة إلى الشاحنة المبرّدة إلى مستودعك من دون كسر السلسلة.",
      extended:
        "كسر سلسلة التبريد قد يُتلف شحنة كاملة، لذا لا يمكن للبضائع الحساسة للحرارة أن تنتظر في الطابور. تنسّق سكايز التخزين المبرّد في مطار بيروت، والمعالجة ذات الأولوية، وإجراءات الإفراج المشروط التي تطلبها وزارة الصحة للأدوية — لتنتقل شحناتك بدرجة 2–8 مئوية من الطائرة إلى الغرفة المبرّدة إلى الشاحنة المبرّدة إلى مستودعك من دون فجوة. إنه تخليص جمركي ولوجستيات تبريد يتولاهما الفريق نفسه، فلا شيء ينتظر انتقالاً بين جهات.",
      points: [
        "معالجة أدوية بدرجة 2–8 مئوية وحرارة مضبوطة",
        "إجراءات الإفراج المشروط مع وزارة الصحة العامة",
        "تنسيق الغرف المبرّدة في مطار بيروت",
        "توصيل مبرّد حتى منشأتك",
      ],
      metaTitle: "سلسلة التبريد — لوجستيات أدوية بدرجة 2–8 مئوية في بيروت",
      metaDescription:
        "معالجة أدوية بحرارة مضبوطة 2–8 مئوية في مطار بيروت: تخزين مبرّد، وإفراج مشروط مع وزارة الصحة، وتوصيل مبرّد من دون كسر السلسلة.",
    },
  },
  {
    slug: "door-to-door",
    icon: Warehouse,
    en: {
      title: "Door-to-Door Delivery",
      lead: "From your supplier's dock to your warehouse floor — one accountable partner.",
      body: "We close the loop: origin pickup, freight, clearance, and final delivery anywhere in Lebanon on our coordinated trucks. One contract, one point of contact, one portal showing the whole journey.",
      extended:
        "Most shipments pass through four or five companies between the supplier's dock and your warehouse — and every handoff is a place for delays and finger-pointing. Door-to-door with Skies collapses that into one accountable partner: origin pickup through our agent network on EXW terms, the freight leg by air, sea or land, in-house customs clearance, and final delivery anywhere in Lebanon on our coordinated trucks. One contract, one point of contact, one itemized invoice, and one portal that shows the whole journey with proof of delivery at the end.",
      points: [
        "Origin pickup via our network of agents (EXW)",
        "Coordinated trucking across Lebanon",
        "Proof of delivery recorded in your shipment file",
        "One invoice, itemized line by line",
      ],
      metaTitle: "Door-to-Door Delivery — Supplier to Warehouse, One Partner",
      metaDescription:
        "End-to-end door-to-door shipping to Lebanon: origin pickup, freight, in-house customs clearance, and final delivery on coordinated trucks — one contract, one portal.",
    },
    ar: {
      title: "التوصيل من الباب إلى الباب",
      lead: "من رصيف المورّد إلى مستودعك — شريك واحد مسؤول.",
      body: "نغلق الدائرة: الاستلام في المنشأ، الشحن، التخليص، والتسليم النهائي في أي مكان في لبنان عبر شاحناتنا المنسّقة. عقد واحد، جهة اتصال واحدة، وبوابة واحدة تعرض الرحلة كاملة.",
      extended:
        "تمرّ معظم الشحنات عبر أربع أو خمس شركات بين رصيف المورّد ومستودعك — وكل انتقال مكان محتمل للتأخير وتبادل اللوم. التوصيل من الباب إلى الباب مع سكايز يختصر ذلك إلى شريك واحد مسؤول: الاستلام في المنشأ عبر شبكة وكلائنا بشروط EXW، ومرحلة الشحن جواً أو بحراً أو برّاً، والتخليص الجمركي من فريقنا، والتسليم النهائي في أي مكان في لبنان عبر شاحناتنا المنسّقة. عقد واحد، وجهة اتصال واحدة، وفاتورة مفصّلة، وبوابة واحدة تعرض الرحلة كاملة مع إثبات التسليم في النهاية.",
      points: [
        "الاستلام في المنشأ عبر شبكة وكلائنا (EXW)",
        "نقل برّي منسّق في جميع أنحاء لبنان",
        "إثبات التسليم مسجّل في ملف شحنتك",
        "فاتورة واحدة، مفصّلة بنداً بنداً",
      ],
      metaTitle: "التوصيل من الباب إلى الباب — من المورّد إلى المستودع، شريك واحد",
      metaDescription:
        "توصيل من الباب إلى الباب إلى لبنان من البداية للنهاية: الاستلام في المنشأ، والشحن، والتخليص الجمركي من فريقنا، والتسليم النهائي — عقد واحد وبوابة واحدة.",
    },
  },
]

export const serviceSlugs = services.map((s) => s.slug)

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug)
}
