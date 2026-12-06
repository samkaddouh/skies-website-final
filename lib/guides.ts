// Long-form guides — the content that ranks for informational searches and gets
// cited by AI answer engines (AEO). Each guide is bilingual, with sections and an
// FAQ that become Article + FAQPage structured data on its page.

export interface GuideSection {
  heading: string
  body: string[]
}

export interface GuideQA {
  q: string
  a: string
}

export interface GuideCopy {
  title: string
  description: string
  intro: string
  sections: GuideSection[]
  faq: GuideQA[]
}

export interface Guide {
  slug: string
  datePublished: string
  en: GuideCopy
  ar: GuideCopy
}

export const guides: Guide[] = [
  {
    slug: "customs-clearance-port-of-beirut",
    datePublished: "2026-12-06",
    en: {
      title: "A Complete Guide to Customs Clearance at the Port of Beirut",
      description:
        "How customs clearance works at the Port of Beirut — the documents you need, the steps from arrival to release, duties and VAT, and how to avoid the delays that cost importers money.",
      intro:
        "Customs clearance is the stage where imports to Lebanon most often get stuck. A shipment can cross the sea in days and then sit at the Port of Beirut for weeks because of a missing document, a misclassified tariff code, or a ministry approval nobody arranged. This guide explains how clearance actually works at the Port of Beirut, what you need to prepare, and where the delays come from.",
      sections: [
        {
          heading: "What customs clearance means",
          body: [
            "Customs clearance is the legal process of getting imported goods released from customs control so you can take possession of them. In Lebanon it is handled by a licensed customs broker who files a declaration on your behalf, calculates the duties and VAT owed, presents the goods for inspection if required, and obtains the release once everything is settled.",
            "Only licensed brokers can submit declarations through Lebanese customs. Working with a company that employs its own brokers — rather than subcontracting the step — means the people who booked your freight are the same ones clearing it, with no handoff in the middle.",
          ],
        },
        {
          heading: "Documents you need",
          body: [
            "The core set for most shipments: a commercial invoice, a packing list, the bill of lading (sea) or air waybill (air), and a certificate of origin. Regulated goods need more — a Ministry of Public Health import license for pharmaceuticals and medical devices, a Ministry of Agriculture permit for food and agricultural products, and IRI conformity certificates for many consumer goods.",
            "The single most common cause of delay is a mismatch between the documents and the goods — a quantity, value, or description that doesn't line up. Getting the paperwork right before the vessel arrives is the cheapest insurance an importer can buy.",
          ],
        },
        {
          heading: "The steps from arrival to release",
          body: [
            "After the vessel berths, the shipping line issues a delivery order. The broker files the customs declaration with the correct tariff classification, customs assesses duties and VAT, and the goods may be selected for physical inspection. Once duties are paid and any inspection is cleared, customs issues the release and the container can gate out of the port.",
            "At Skies, each of these steps is reflected live in a client portal, so you see the status — and the official duties receipt — instead of chasing updates by phone.",
          ],
        },
        {
          heading: "Duties, VAT and how costs are set",
          body: [
            "What you pay depends on the tariff classification (HS code) of the goods, their customs value, and any applicable VAT. Misclassification cuts both ways: it can mean paying too much, or an assessment and penalty for paying too little. A broker who estimates duties before you commit lets you price the landed cost accurately up front.",
          ],
        },
      ],
      faq: [
        {
          q: "How long does customs clearance take at the Port of Beirut?",
          a: "With complete, correct documents and any required ministry approvals in hand, clearance is usually a matter of days. Missing paperwork, misclassified goods, or an unarranged ministry approval are what turn days into weeks.",
        },
        {
          q: "Do I need a licensed customs broker in Lebanon?",
          a: "Yes. Only licensed customs brokers can file declarations through Lebanese customs. Skies employs its own licensed brokers at the Port of Beirut and Beirut Airport.",
        },
        {
          q: "What makes a shipment get held at customs?",
          a: "The most common causes are documents that don't match the goods, an incorrect tariff classification, unpaid duties, or a regulated product missing its ministry approval (MOH, MOA, or IRI).",
        },
      ],
    },
    ar: {
      title: "دليل كامل للتخليص الجمركي في مرفأ بيروت",
      description:
        "كيف يعمل التخليص الجمركي في مرفأ بيروت — المستندات المطلوبة، والخطوات من الوصول إلى الإفراج، والرسوم والضريبة، وكيف تتجنّب التأخير الذي يكلّف المستوردين.",
      intro:
        "التخليص الجمركي هو المرحلة التي تتعثّر فيها الواردات إلى لبنان غالباً. قد تعبر الشحنة البحر في أيام ثم تبقى في مرفأ بيروت أسابيع بسبب مستند ناقص، أو تصنيف جمركي خاطئ، أو موافقة وزارية لم ينسّقها أحد. يشرح هذا الدليل كيف يعمل التخليص فعلياً في مرفأ بيروت، وما الذي عليك تحضيره، ومن أين يأتي التأخير.",
      sections: [
        {
          heading: "ما معنى التخليص الجمركي",
          body: [
            "التخليص الجمركي هو العملية القانونية للإفراج عن البضائع المستوردة من رقابة الجمارك لتتمكن من استلامها. في لبنان يتولاها مخلّص جمركي مرخّص يقدّم البيان نيابةً عنك، ويحتسب الرسوم والضريبة المستحقة، ويقدّم البضائع للمعاينة عند الحاجة، ويحصل على الإفراج بعد تسوية كل شيء.",
            "المخلّصون المرخّصون وحدهم يستطيعون تقديم البيانات عبر الجمارك اللبنانية. والعمل مع شركة توظّف مخلّصيها — بدل التعاقد على هذه الخطوة — يعني أن من حجز شحنك هو نفسه من يخلّصها، من دون انتقال في المنتصف.",
          ],
        },
        {
          heading: "المستندات التي تحتاجها",
          body: [
            "المجموعة الأساسية لمعظم الشحنات: فاتورة تجارية، وقائمة تعبئة، وبوليصة شحن بحري أو جوي، وشهادة منشأ. وتحتاج البضائع الخاضعة للرقابة إلى أكثر — رخصة استيراد من وزارة الصحة للأدوية والأجهزة الطبية، وتصريح من وزارة الزراعة للأغذية والمنتجات الزراعية، وشهادات مطابقة IRI لكثير من السلع الاستهلاكية.",
            "أكثر أسباب التأخير شيوعاً هو عدم تطابق المستندات مع البضائع — كمية أو قيمة أو وصف لا يتطابق. وضبط الأوراق قبل وصول الباخرة هو أرخص تأمين يشتريه المستورد.",
          ],
        },
        {
          heading: "الخطوات من الوصول إلى الإفراج",
          body: [
            "بعد رسوّ الباخرة، يصدر خط الشحن إذن التسليم. يقدّم المخلّص البيان الجمركي بالتصنيف الصحيح، وتقدّر الجمارك الرسوم والضريبة، وقد تُختار البضائع لمعاينة فعلية. وبعد دفع الرسوم وإنهاء أي معاينة، تصدر الجمارك الإفراج وتخرج الحاوية من المرفأ.",
            "في سكايز، تظهر كل خطوة من هذه الخطوات مباشرة في بوابة العملاء، فترى الحالة — وإيصال الرسوم الرسمي — بدل ملاحقة التحديثات بالهاتف.",
          ],
        },
        {
          heading: "الرسوم والضريبة وكيف تُحتسب الكلفة",
          body: [
            "ما تدفعه يعتمد على التصنيف الجمركي (رمز HS) للبضائع، وقيمتها الجمركية، والضريبة المطبّقة. والتصنيف الخاطئ سيف ذو حدّين: قد يعني دفعاً زائداً، أو إعادة تقييم وغرامة لدفع أقل من المستحق. والمخلّص الذي يقدّر الرسوم قبل أن تلتزم يتيح لك تسعير الكلفة النهائية بدقة مسبقاً.",
          ],
        },
      ],
      faq: [
        {
          q: "كم يستغرق التخليص الجمركي في مرفأ بيروت؟",
          a: "مع مستندات كاملة وصحيحة وأي موافقات وزارية مطلوبة جاهزة، يكون التخليص عادةً مسألة أيام. أما المستندات الناقصة أو التصنيف الخاطئ أو موافقة وزارية لم تُنسَّق فهي ما يحوّل الأيام إلى أسابيع.",
        },
        {
          q: "هل أحتاج إلى مخلّص جمركي مرخّص في لبنان؟",
          a: "نعم. المخلّصون الجمركيون المرخّصون وحدهم يستطيعون تقديم البيانات عبر الجمارك اللبنانية. وتوظّف سكايز مخلّصيها المرخّصين في مرفأ بيروت ومطار بيروت.",
        },
        {
          q: "ما الذي يجعل الشحنة تُحتجز في الجمارك؟",
          a: "أكثر الأسباب شيوعاً مستندات لا تتطابق مع البضائع، أو تصنيف جمركي خاطئ، أو رسوم غير مدفوعة، أو منتج خاضع للرقابة تنقصه موافقته الوزارية (الصحة أو الزراعة أو IRI).",
        },
      ],
    },
  },
  {
    slug: "importing-to-lebanon",
    datePublished: "2026-12-06",
    en: {
      title: "How to Import to Lebanon: Duties, Documents and Timeline",
      description:
        "A practical overview of importing to Lebanon: choosing a freight mode, the documents and approvals you need, how duties and VAT work, and a realistic timeline from order to delivery.",
      intro:
        "Importing into Lebanon is straightforward once you understand the sequence. The mistakes that cost money are almost always about order and preparation — booking freight before sorting approvals, or arriving at customs without the right paperwork. Here is the process end to end.",
      sections: [
        {
          heading: "1. Choose how your goods travel",
          body: [
            "Air freight through Beirut Airport is fastest and suits urgent or high-value cargo. Sea freight through the Port of Beirut is the most economical for volume, as a full container (FCL) or consolidated (LCL). Land freight by truck connects Lebanon to the region and sits between the two on cost and speed.",
          ],
        },
        {
          heading: "2. Prepare documents and approvals early",
          body: [
            "Every shipment needs a commercial invoice, packing list, transport document (B/L or AWB) and certificate of origin. Regulated goods need their approvals arranged before arrival: MOH import licenses for pharmaceuticals and medical devices, MOA permits for food and agricultural products, and IRI conformity for many consumer goods. Arrange these in parallel with booking the freight, not after.",
          ],
        },
        {
          heading: "3. Understand duties and VAT",
          body: [
            "Your landed cost is the goods value plus freight plus customs duties plus VAT. Duties depend on the tariff classification (HS code). The safest approach is to have a licensed broker classify the goods and estimate duties before you commit, so there are no surprises at release.",
          ],
        },
        {
          heading: "4. Clearance and delivery",
          body: [
            "On arrival, the broker files the declaration, duties are assessed and paid, any inspection is completed, and customs issues the release. From there the goods are delivered — door-to-door if you want a single accountable partner handling pickup, freight, clearance and final delivery on one contract.",
          ],
        },
      ],
      faq: [
        {
          q: "What's the cheapest way to import to Lebanon?",
          a: "For volume, sea freight through the Port of Beirut is usually the most economical — a full container if you have the volume, or LCL consolidation if you don't. Air freight costs more but saves time on urgent or high-value cargo.",
        },
        {
          q: "What documents do I need to import into Lebanon?",
          a: "At minimum a commercial invoice, packing list, bill of lading or air waybill, and certificate of origin. Regulated goods also need ministry approvals (MOH, MOA) and often IRI conformity certificates.",
        },
        {
          q: "How are import duties calculated in Lebanon?",
          a: "Duties are based on the tariff classification (HS code) and the customs value of the goods, with VAT applied on top. A licensed broker can estimate the total before your goods ship so you can price the landed cost accurately.",
        },
      ],
    },
    ar: {
      title: "كيف تستورد إلى لبنان: الرسوم والمستندات والمدة",
      description:
        "نظرة عملية على الاستيراد إلى لبنان: اختيار وسيلة الشحن، والمستندات والموافقات المطلوبة، وكيف تعمل الرسوم والضريبة، ومدة واقعية من الطلب إلى التسليم.",
      intro:
        "الاستيراد إلى لبنان بسيط متى فهمت التسلسل. والأخطاء التي تكلّف المال تتعلق دائماً تقريباً بالترتيب والتحضير — حجز الشحن قبل ترتيب الموافقات، أو الوصول إلى الجمارك من دون الأوراق الصحيحة. إليك العملية من البداية إلى النهاية.",
      sections: [
        {
          heading: "١. اختر كيف تسافر بضائعك",
          body: [
            "الشحن الجوي عبر مطار بيروت الأسرع ويناسب الشحنات العاجلة أو العالية القيمة. والشحن البحري عبر مرفأ بيروت الأوفر للأحجام الكبيرة، بحاوية كاملة (FCL) أو مجمّعة (LCL). والشحن البرّي بالشاحنات يربط لبنان بالمنطقة ويقع بين الاثنين من حيث الكلفة والسرعة.",
          ],
        },
        {
          heading: "٢. حضّر المستندات والموافقات مبكراً",
          body: [
            "تحتاج كل شحنة إلى فاتورة تجارية، وقائمة تعبئة، ومستند نقل (بوليصة شحن بحري أو جوي)، وشهادة منشأ. وتحتاج البضائع الخاضعة للرقابة إلى ترتيب موافقاتها قبل الوصول: رخص وزارة الصحة للأدوية والأجهزة الطبية، وتصاريح وزارة الزراعة للأغذية والمنتجات الزراعية، ومطابقة IRI لكثير من السلع الاستهلاكية. رتّب هذه بالتوازي مع حجز الشحن، لا بعده.",
          ],
        },
        {
          heading: "٣. افهم الرسوم والضريبة",
          body: [
            "كلفتك النهائية هي قيمة البضائع زائد الشحن زائد الرسوم الجمركية زائد الضريبة. وتعتمد الرسوم على التصنيف الجمركي (رمز HS). والأسلم أن يصنّف مخلّص مرخّص البضائع ويقدّر الرسوم قبل أن تلتزم، فلا مفاجآت عند الإفراج.",
          ],
        },
        {
          heading: "٤. التخليص والتسليم",
          body: [
            "عند الوصول، يقدّم المخلّص البيان، وتُقدَّر الرسوم وتُدفع، وتُنهى أي معاينة، وتصدر الجمارك الإفراج. ومن هناك تُسلَّم البضائع — من الباب إلى الباب إن أردت شريكاً واحداً مسؤولاً يتولى الاستلام والشحن والتخليص والتسليم النهائي بعقد واحد.",
          ],
        },
      ],
      faq: [
        {
          q: "ما أرخص طريقة للاستيراد إلى لبنان؟",
          a: "للأحجام الكبيرة، الشحن البحري عبر مرفأ بيروت عادةً الأوفر — حاوية كاملة إن توفّر الحجم، أو تجميع LCL إن لم يتوفّر. والشحن الجوي أغلى لكنه يوفّر الوقت للشحنات العاجلة أو العالية القيمة.",
        },
        {
          q: "ما المستندات التي أحتاجها للاستيراد إلى لبنان؟",
          a: "كحدّ أدنى فاتورة تجارية، وقائمة تعبئة، وبوليصة شحن بحري أو جوي، وشهادة منشأ. وتحتاج البضائع الخاضعة للرقابة أيضاً إلى موافقات وزارية (الصحة، الزراعة) وغالباً شهادات مطابقة IRI.",
        },
        {
          q: "كيف تُحتسب الرسوم الجمركية في لبنان؟",
          a: "تُحتسب الرسوم بناءً على التصنيف الجمركي (رمز HS) والقيمة الجمركية للبضائع، مع إضافة الضريبة. ويستطيع مخلّص مرخّص تقدير الإجمالي قبل شحن بضائعك لتسعّر الكلفة النهائية بدقة.",
        },
      ],
    },
  },
  {
    slug: "air-sea-land-freight-lebanon",
    datePublished: "2026-12-06",
    en: {
      title: "Air vs Sea vs Land Freight to Lebanon: How to Choose",
      description:
        "Air, sea or land freight to Lebanon? Compare cost, speed and the cargo each mode suits best, so you pick the right option for your shipment to Beirut.",
      intro:
        "Choosing a freight mode comes down to a trade-off between cost, speed, and what you're shipping. Here is how air, sea and land freight compare for shipments to and from Lebanon.",
      sections: [
        {
          heading: "Air freight — fastest, for urgent and high-value cargo",
          body: [
            "Air freight through Beirut Rafic Hariri International Airport is the quickest option and the natural choice when time is critical: spare parts, pharmaceuticals, samples, or high-value goods where speed outweighs cost. It carries the highest per-kilo price, so it suits lighter, time-sensitive shipments best.",
          ],
        },
        {
          heading: "Sea freight — most economical, for volume",
          body: [
            "Sea freight through the Port of Beirut is the backbone of trade and the most economical way to move volume. Ship a full container (FCL) if you have the quantity, or consolidate (LCL) if you're sending less than a container. It's slower than air but dramatically cheaper per unit — ideal for non-urgent, bulky, or heavy goods.",
          ],
        },
        {
          heading: "Land freight — the regional middle ground",
          body: [
            "Road freight by truck connects Lebanon to Syria, Jordan, Iraq, Turkey and the GCC. It sits between air and sea on cost and speed, and is often the best option for regional trade where sea routing would be indirect and air too expensive. Cross-border trucking depends on customs transit and border formalities being handled correctly.",
          ],
        },
        {
          heading: "How to decide",
          body: [
            "Ask three questions: How fast do you need it? How much does it weigh and how big is it? What is it worth? Urgent and high-value leans air; heavy, bulky and non-urgent leans sea; regional and time-flexible often leans land. When in doubt, a freight forwarder that offers all three — and clears customs in-house — can price each option so you choose on real numbers.",
          ],
        },
      ],
      faq: [
        {
          q: "Is air or sea freight cheaper to Lebanon?",
          a: "Sea freight is significantly cheaper per unit and is the economical choice for volume. Air freight costs more per kilo but is far faster, which pays off for urgent or high-value cargo.",
        },
        {
          q: "When should I use land freight to Lebanon?",
          a: "Land freight is usually the best choice for regional trade with Syria, Jordan, Iraq, Turkey or the GCC, where it balances cost and speed and avoids indirect sea routing. It requires customs transit and border formalities to be handled end-to-end.",
        },
        {
          q: "Can one company handle air, sea and land freight plus clearance?",
          a: "Yes. Skies arranges air, sea and land freight and clears customs in-house at the Port of Beirut and Beirut Airport, so one team owns the shipment from origin to final delivery.",
        },
      ],
    },
    ar: {
      title: "الشحن الجوي أم البحري أم البري إلى لبنان: كيف تختار",
      description:
        "شحن جوي أم بحري أم برّي إلى لبنان؟ قارن الكلفة والسرعة ونوع البضائع التي تناسب كل وسيلة، لتختار الخيار الأنسب لشحنتك إلى بيروت.",
      intro:
        "اختيار وسيلة الشحن يتلخّص بموازنة بين الكلفة والسرعة وما تشحنه. إليك كيف يقارَن الشحن الجوي والبحري والبرّي للشحنات من وإلى لبنان.",
      sections: [
        {
          heading: "الشحن الجوي — الأسرع، للشحنات العاجلة والعالية القيمة",
          body: [
            "الشحن الجوي عبر مطار رفيق الحريري الدولي الخيار الأسرع والطبيعي حين يكون الوقت حاسماً: قطع غيار، أدوية، عيّنات، أو بضائع عالية القيمة حيث تفوق السرعة الكلفة. وهو الأعلى سعراً للكيلو، فيناسب الشحنات الأخفّ والحسّاسة للوقت.",
          ],
        },
        {
          heading: "الشحن البحري — الأوفر، للأحجام الكبيرة",
          body: [
            "الشحن البحري عبر مرفأ بيروت العمود الفقري للتجارة والطريقة الأوفر لنقل الأحجام الكبيرة. اشحن حاوية كاملة (FCL) إن توفّر الحجم، أو جمّع (LCL) إن كنت تشحن أقل من حاوية. وهو أبطأ من الجوي لكنه أرخص بكثير للوحدة — مثالي للبضائع غير العاجلة أو الكبيرة أو الثقيلة.",
          ],
        },
        {
          heading: "الشحن البري — الحل الإقليمي الوسط",
          body: [
            "الشحن البرّي بالشاحنات يربط لبنان بسوريا والأردن والعراق وتركيا والخليج. ويقع بين الجوي والبحري في الكلفة والسرعة، وغالباً الخيار الأفضل للتجارة الإقليمية حيث يكون التوجيه البحري غير مباشر والجوي باهظاً. ويعتمد النقل عبر الحدود على إدارة العبور الجمركي وإجراءات الحدود بشكل صحيح.",
          ],
        },
        {
          heading: "كيف تقرّر",
          body: [
            "اطرح ثلاثة أسئلة: كم تحتاجها بسرعة؟ كم تزن وما حجمها؟ كم قيمتها؟ العاجل والعالي القيمة يميل للجوي؛ والثقيل الكبير وغير العاجل يميل للبحري؛ والإقليمي المرن في الوقت يميل للبرّي. وعند الشك، وكيل شحن يقدّم الوسائل الثلاث — ويخلّص جمركياً من فريقه — يمكنه تسعير كل خيار لتختار على أرقام حقيقية.",
          ],
        },
      ],
      faq: [
        {
          q: "أيّهما أرخص إلى لبنان، الجوي أم البحري؟",
          a: "الشحن البحري أرخص بكثير للوحدة وهو الخيار الاقتصادي للأحجام الكبيرة. والشحن الجوي أغلى للكيلو لكنه أسرع بكثير، ما يبرّر كلفته للشحنات العاجلة أو العالية القيمة.",
        },
        {
          q: "متى أستخدم الشحن البري إلى لبنان؟",
          a: "الشحن البرّي عادةً الخيار الأفضل للتجارة الإقليمية مع سوريا والأردن والعراق وتركيا والخليج، حيث يوازن الكلفة والسرعة ويتجنّب التوجيه البحري غير المباشر. ويتطلّب إدارة العبور الجمركي وإجراءات الحدود من البداية للنهاية.",
        },
        {
          q: "هل تستطيع شركة واحدة تولّي الشحن الجوي والبحري والبرّي والتخليص؟",
          a: "نعم. تؤمّن سكايز الشحن الجوي والبحري والبرّي وتخلّص جمركياً من فريقها في مرفأ بيروت ومطار بيروت، فيتولى فريق واحد الشحنة من المنشأ إلى التسليم النهائي.",
        },
      ],
    },
  },
]

export const guideSlugs = guides.map((g) => g.slug)

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug)
}
