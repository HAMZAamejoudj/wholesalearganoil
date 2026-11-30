import type { BlogPost } from "./blog-posts";

/**
 * Six in-depth buyer guides (2026). Each entry carries the full English post
 * plus complete French, Spanish and Arabic translations (body included).
 */

type Localized = Omit<BlogPost, "slug" | "category" | "image">;

export type ExtraBlogPost = {
  en: BlogPost;
  fr: Localized;
  es: Localized;
  ar: Localized;
};

const IMG = "/assets/img/factory";

/* -------------------------------------------------------------------------- */
/* 1. Wholesale price guide                                                    */
/* -------------------------------------------------------------------------- */
const priceGuide: ExtraBlogPost = {
  en: {
    slug: "argan-oil-wholesale-price-guide",
    category: "buy",
    tag: "Pricing",
    cardTitle: "Argan Oil Wholesale Price Guide",
    cardSummary:
      "What really drives the price per liter of bulk argan oil — grade, certification, volume, packaging and Incoterms — and how to compare quotes fairly.",
    image: `${IMG}/argan-oil-5l-jerrycans-bulk-stock.webp`,
    imageAlt: "5 liter jerrycans of bulk Moroccan argan oil ready for wholesale",
    h1: "Argan Oil Wholesale Price per Liter: What Drives the Cost in 2026",
    lede: "Two quotes for “pure argan oil” can differ by a factor of two or more. This guide explains the six factors behind the price per liter, so you can compare suppliers on the same basis and spot offers that are too good to be true.",
    metaTitle: "Argan Oil Wholesale Price per Liter 2026 | Bulk Buyer Guide",
    metaDescription:
      "What determines the wholesale price of Moroccan argan oil per liter: grade, organic certification, volume, packaging, Incoterms and harvest. How to compare bulk quotes.",
    keywords: [
      "argan oil wholesale price",
      "argan oil price per liter",
      "bulk argan oil price",
      "argan oil price per kg",
      "how much does argan oil cost wholesale",
    ],
    sections: [
      {
        title: "Why argan oil is expensive by nature",
        paragraphs: [
          "The argan tree grows naturally only in south-west Morocco. Its fruit is harvested once a year, dried, de-pulped and cracked to free the kernels — and cracking is still largely done by hand by women's cooperatives. It takes a large quantity of dried fruit to obtain a single liter of oil, which is why argan oil sits far above common carrier oils such as sunflower or almond.",
          "Raw-material cost also moves with the harvest. Drought years reduce fruit yield in the Souss-Massa region and push kernel prices up for everyone. A serious supplier will tell you when a new-crop price applies instead of silently changing quality.",
        ],
        quote: "If a bulk offer is far below every other quote, the difference is usually in the bottle — not in the supplier's efficiency.",
      },
      {
        title: "The six factors in a wholesale quote",
        paragraphs: [
          "Grade: cosmetic oil (raw kernels) and culinary oil (roasted kernels) are priced differently, and deodorized cosmetic oil adds a processing step. Certification: ECOCERT / USDA Organic lots require certified kernels and audited traceability, which adds cost compared with conventional oil.",
          "Volume and packaging: the price per liter drops as you move from 1 L bottles to 5–25 L jerrycans, 200 L drums and 1,000 L IBC totes, because filling, packaging and handling costs are spread over more oil. Private label bottles add glass, droppers, labels and labour.",
          "Incoterms: an EXW price excludes everything after our door; FOB includes export clearance and loading; CIF adds freight and insurance to your port; DDP includes duties and delivery to your address. Always compare quotes on the same Incoterm.",
        ],
      },
      {
        title: "How to compare quotes fairly",
        paragraphs: [
          "Ask every supplier for the same thing: grade, certification status, packaging, quantity, Incoterm and destination. Then ask for the COA of the lot being offered — not a generic sheet. Compare acidity, peroxide value and fatty-acid profile across suppliers.",
          "Finally, order samples from the shortlisted suppliers and compare color, smell and skin feel side by side. The cheapest quote that fails a COA or a sample test is the most expensive mistake you can make.",
        ],
      },
    ],
    pointsTitle: "Price checklist for buyers",
    points: [
      { title: "Same specification", body: "Compare identical grade, certification, packaging and Incoterm." },
      { title: "Lot-specific COA", body: "A real batch analysis, not a generic data sheet." },
      { title: "Volume tiers", body: "Ask for prices at 5 L, 25 L, 200 L and 1,000 L to see the curve." },
      { title: "Harvest timing", body: "Ask whether the price is valid for the current crop and for how long." },
    ],
    faqTitle: "Argan oil pricing — FAQs",
    faq: [
      {
        question: "Why is organic argan oil more expensive?",
        answer:
          "Certified kernels, separate storage and annual audits by the certifier add cost. You only need it if your finished product will carry an organic claim.",
      },
      {
        question: "Is a 200 L drum cheaper per liter than jerrycans?",
        answer:
          "Yes, generally. Larger units reduce packaging and handling costs per liter. IBC totes of 1,000 L give the lowest unit cost for large buyers.",
      },
      {
        question: "Can you give me a fixed price for a year?",
        answer:
          "Prices depend on the harvest, so long contracts are usually agreed per crop season. Ask our export desk about volume agreements.",
      },
    ],
    ctaTitle: "Get a clear wholesale price",
    ctaDescription:
      "Tell us your grade, volume, packaging and destination. We reply with a per-liter price, the Incoterm and the COA of the available lot.",
  },
  fr: {
    tag: "Prix",
    cardTitle: "Guide des Prix de l'Huile d'Argan en Gros",
    cardSummary:
      "Ce qui détermine vraiment le prix au litre de l'huile d'argan en vrac — qualité, certification, volume, emballage, Incoterms — et comment comparer les devis.",
    imageAlt: "Bidons de 5 litres d'huile d'argan marocaine en vrac prêts pour la vente en gros",
    h1: "Prix de l'Huile d'Argan en Gros au Litre : Ce Qui Fait le Coût en 2026",
    lede: "Deux devis pour une « huile d'argan pure » peuvent varier du simple au double. Ce guide explique les six facteurs du prix au litre pour comparer les fournisseurs sur la même base et repérer les offres trop belles pour être vraies.",
    metaTitle: "Prix Huile d'Argan en Gros au Litre 2026 | Guide Acheteur",
    metaDescription:
      "Ce qui détermine le prix de gros de l'huile d'argan marocaine au litre : qualité, certification bio, volume, emballage, Incoterms et récolte. Comment comparer les devis.",
    keywords: ["prix huile argan gros", "prix huile argan litre", "huile argan vrac prix", "tarif huile argan grossiste"],
    sections: [
      {
        title: "Pourquoi l'huile d'argan est chère par nature",
        paragraphs: [
          "L'arganier ne pousse naturellement qu'au sud-ouest du Maroc. Ses fruits sont récoltés une fois par an, séchés, dépulpés puis concassés pour libérer les amandons — un travail encore largement manuel réalisé par des coopératives féminines. Il faut une grande quantité de fruits secs pour obtenir un seul litre d'huile, d'où un prix bien supérieur aux huiles végétales courantes.",
          "Le coût de la matière première varie aussi avec la récolte. Les années de sécheresse réduisent la production dans le Souss-Massa et font monter le prix des amandons pour tous. Un fournisseur sérieux vous prévient quand un nouveau prix de récolte s'applique au lieu de changer discrètement la qualité.",
        ],
        quote: "Si une offre en vrac est très inférieure à toutes les autres, la différence se trouve généralement dans le flacon — pas dans l'efficacité du fournisseur.",
      },
      {
        title: "Les six facteurs d'un devis de gros",
        paragraphs: [
          "Qualité : l'huile cosmétique (amandons crus) et l'huile alimentaire (amandons torréfiés) n'ont pas le même prix, et la désodorisation ajoute une étape. Certification : les lots ECOCERT / USDA Organic exigent des amandons certifiés et une traçabilité auditée.",
          "Volume et emballage : le prix au litre baisse en passant des bouteilles de 1 L aux bidons de 5–25 L, aux fûts de 200 L et aux cuves IBC de 1 000 L. La marque blanche ajoute le verre, les pipettes, les étiquettes et la main-d'œuvre.",
          "Incoterms : un prix EXW s'arrête à notre porte ; le FOB inclut le dédouanement export et le chargement ; le CIF ajoute le fret et l'assurance jusqu'à votre port ; le DDP inclut les droits et la livraison. Comparez toujours sur le même Incoterm.",
        ],
      },
      {
        title: "Comment comparer les devis équitablement",
        paragraphs: [
          "Demandez la même chose à chaque fournisseur : qualité, certification, emballage, quantité, Incoterm et destination. Exigez ensuite le COA du lot proposé — pas une fiche générique — et comparez acidité, indice de peroxyde et profil en acides gras.",
          "Commandez enfin des échantillons chez les fournisseurs retenus et comparez couleur, odeur et toucher côte à côte. Le devis le moins cher qui échoue au COA ou au test d'échantillon est l'erreur la plus coûteuse.",
        ],
      },
    ],
    pointsTitle: "Check-list prix pour les acheteurs",
    points: [
      { title: "Même spécification", body: "Comparez qualité, certification, emballage et Incoterm identiques." },
      { title: "COA du lot", body: "Une vraie analyse de lot, pas une fiche technique générique." },
      { title: "Paliers de volume", body: "Demandez les prix à 5 L, 25 L, 200 L et 1 000 L." },
      { title: "Période de récolte", body: "Vérifiez la validité du prix pour la récolte en cours." },
    ],
    faqTitle: "Prix de l'huile d'argan — FAQ",
    faq: [
      { question: "Pourquoi l'huile d'argan bio est-elle plus chère ?", answer: "Amandons certifiés, stockage séparé et audits annuels ont un coût. Elle n'est nécessaire que si votre produit fini revendique le bio." },
      { question: "Un fût de 200 L est-il moins cher au litre que des bidons ?", answer: "Oui, en général. Les grands contenants réduisent les coûts d'emballage par litre. Les IBC de 1 000 L offrent le coût unitaire le plus bas." },
      { question: "Pouvez-vous fixer un prix pour un an ?", answer: "Les prix dépendent de la récolte ; les contrats longs se négocient généralement par saison. Contactez notre service export." },
    ],
    ctaTitle: "Obtenez un prix de gros clair",
    ctaDescription: "Indiquez qualité, volume, emballage et destination. Nous répondons avec un prix au litre, l'Incoterm et le COA du lot disponible.",
  },
  es: {
    tag: "Precios",
    cardTitle: "Guía de Precios del Aceite de Argán al por Mayor",
    cardSummary:
      "Qué determina el precio por litro del aceite de argán a granel — grado, certificación, volumen, envase e Incoterms — y cómo comparar cotizaciones.",
    imageAlt: "Garrafas de 5 litros de aceite de argán marroquí a granel listas para la venta mayorista",
    h1: "Precio del Aceite de Argán al por Mayor por Litro: Qué Influye en 2026",
    lede: "Dos cotizaciones de «aceite de argán puro» pueden duplicarse entre sí. Esta guía explica los seis factores del precio por litro para comparar proveedores con la misma base y detectar ofertas demasiado buenas para ser verdad.",
    metaTitle: "Precio Aceite de Argán al por Mayor por Litro 2026 | Guía",
    metaDescription:
      "Qué determina el precio mayorista del aceite de argán marroquí por litro: grado, certificación ecológica, volumen, envase, Incoterms y cosecha. Cómo comparar cotizaciones.",
    keywords: ["precio aceite de argan por mayor", "precio aceite argan litro", "aceite de argan granel precio"],
    sections: [
      {
        title: "Por qué el aceite de argán es caro por naturaleza",
        paragraphs: [
          "El árbol de argán solo crece de forma natural en el suroeste de Marruecos. Su fruto se cosecha una vez al año, se seca, se despulpa y se parte para extraer las almendras, un trabajo en gran parte manual de cooperativas de mujeres. Se necesita una gran cantidad de fruto seco para obtener un litro de aceite, por eso su precio supera con creces al de los aceites vegetales comunes.",
          "El coste de la materia prima también varía con la cosecha. Los años de sequía reducen la producción en Souss-Massa y suben el precio de la almendra para todos. Un proveedor serio avisa cuando aplica un nuevo precio de cosecha en lugar de cambiar la calidad en silencio.",
        ],
        quote: "Si una oferta a granel está muy por debajo de todas las demás, la diferencia suele estar en la botella, no en la eficiencia del proveedor.",
      },
      {
        title: "Los seis factores de una cotización mayorista",
        paragraphs: [
          "Grado: el aceite cosmético (almendra cruda) y el alimentario (almendra tostada) tienen precios distintos, y el desodorizado añade un proceso. Certificación: los lotes ECOCERT / USDA Organic requieren almendra certificada y trazabilidad auditada.",
          "Volumen y envase: el precio por litro baja al pasar de botellas de 1 L a garrafas de 5–25 L, bidones de 200 L e IBC de 1.000 L. La marca blanca añade vidrio, goteros, etiquetas y mano de obra.",
          "Incoterms: EXW termina en nuestra puerta; FOB incluye despacho de exportación y carga; CIF añade flete y seguro hasta su puerto; DDP incluye aranceles y entrega. Compare siempre con el mismo Incoterm.",
        ],
      },
      {
        title: "Cómo comparar cotizaciones de forma justa",
        paragraphs: [
          "Pida lo mismo a cada proveedor: grado, certificación, envase, cantidad, Incoterm y destino. Luego pida el COA del lote ofrecido —no una ficha genérica— y compare acidez, índice de peróxidos y perfil de ácidos grasos.",
          "Por último, pida muestras a los proveedores preseleccionados y compare color, olor y tacto. La cotización más barata que falla en el COA o en la muestra es el error más caro.",
        ],
      },
    ],
    pointsTitle: "Lista de control de precios",
    points: [
      { title: "Misma especificación", body: "Compare grado, certificación, envase e Incoterm idénticos." },
      { title: "COA del lote", body: "Un análisis real del lote, no una ficha técnica genérica." },
      { title: "Escalas de volumen", body: "Pida precios a 5 L, 25 L, 200 L y 1.000 L." },
      { title: "Cosecha", body: "Confirme la validez del precio para la cosecha actual." },
    ],
    faqTitle: "Precios del aceite de argán — Preguntas",
    faq: [
      { question: "¿Por qué el aceite de argán ecológico es más caro?", answer: "Almendra certificada, almacenamiento separado y auditorías anuales tienen un coste. Solo lo necesita si su producto declara ser ecológico." },
      { question: "¿Un bidón de 200 L es más barato por litro que las garrafas?", answer: "Sí, en general. Los envases grandes reducen el coste de embalaje por litro. Los IBC de 1.000 L ofrecen el menor coste unitario." },
      { question: "¿Pueden fijar un precio para un año?", answer: "Los precios dependen de la cosecha; los contratos largos suelen acordarse por temporada. Consulte a nuestro departamento de exportación." },
    ],
    ctaTitle: "Obtenga un precio mayorista claro",
    ctaDescription: "Indique grado, volumen, envase y destino. Respondemos con precio por litro, Incoterm y el COA del lote disponible.",
  },
  ar: {
    tag: "الأسعار",
    cardTitle: "دليل أسعار زيت الأركان بالجملة",
    cardSummary: "ما الذي يحدد فعلاً سعر لتر زيت الأركان بالجملة — الدرجة، الشهادة، الكمية، التعبئة وشروط الشحن — وكيف تقارن العروض.",
    imageAlt: "جراكن 5 لترات من زيت الأركان المغربي بالجملة جاهزة للبيع",
    h1: "سعر لتر زيت الأركان بالجملة: ما الذي يحدد التكلفة في 2026",
    lede: "قد يختلف عرضان لـ«زيت أركان نقي» بالضعف أو أكثر. يشرح هذا الدليل العوامل الستة وراء سعر اللتر لتقارن الموردين على نفس الأساس وتكتشف العروض المشبوهة.",
    metaTitle: "سعر زيت الأركان بالجملة للتر 2026 | دليل المشترين",
    metaDescription: "ما الذي يحدد سعر زيت الأركان المغربي بالجملة: الدرجة، الشهادة العضوية، الكمية، التعبئة، شروط Incoterms والمحصول. كيف تقارن العروض.",
    keywords: ["سعر زيت الأركان بالجملة", "سعر لتر زيت الأركان", "زيت الأركان بالجملة"],
    sections: [
      {
        title: "لماذا زيت الأركان غالٍ بطبيعته",
        paragraphs: [
          "تنمو شجرة الأركان طبيعياً فقط في جنوب غرب المغرب. تُجنى ثمارها مرة في السنة، ثم تُجفف وتُقشر وتُكسر لاستخراج اللوز — وهو عمل يدوي في الغالب تقوم به التعاونيات النسائية. يتطلب لتر واحد من الزيت كمية كبيرة من الثمار المجففة، لذلك يفوق سعره بكثير الزيوت النباتية الشائعة.",
          "تتغير تكلفة المادة الخام أيضاً حسب المحصول. سنوات الجفاف تقلل الإنتاج في سوس ماسة وترفع سعر اللوز على الجميع. المورد الجاد يخبرك عند تطبيق سعر المحصول الجديد بدل تغيير الجودة بصمت.",
        ],
        quote: "إذا كان عرض الجملة أقل بكثير من كل العروض الأخرى، فالفرق غالباً في القنينة — لا في كفاءة المورد.",
      },
      {
        title: "العوامل الستة في عرض سعر الجملة",
        paragraphs: [
          "الدرجة: الزيت التجميلي (لوز نيء) والغذائي (لوز محمص) يختلفان في السعر، وإزالة الرائحة تضيف مرحلة. الشهادة: دفعات ECOCERT / USDA العضوية تتطلب لوزاً معتمداً وتتبعاً مدققاً.",
          "الكمية والتعبئة: ينخفض سعر اللتر عند الانتقال من قنينات 1 لتر إلى جراكن 5–25 لتر، ثم براميل 200 لتر وحاويات IBC سعة 1000 لتر. العلامة الخاصة تضيف الزجاج والقطارات والملصقات واليد العاملة.",
          "شروط الشحن: سعر EXW ينتهي عند بابنا؛ FOB يشمل التخليص والتحميل؛ CIF يضيف الشحن والتأمين حتى ميناءك؛ DDP يشمل الرسوم والتوصيل. قارن دائماً بنفس الشرط.",
        ],
      },
      {
        title: "كيف تقارن العروض بإنصاف",
        paragraphs: [
          "اطلب نفس المعلومات من كل مورد: الدرجة، الشهادة، التعبئة، الكمية، شرط الشحن والوجهة. ثم اطلب شهادة تحليل الدفعة المعروضة — لا ورقة عامة — وقارن الحموضة والبيروكسيد والأحماض الدهنية.",
          "أخيراً، اطلب عينات من الموردين المختارين وقارن اللون والرائحة والملمس. أرخص عرض يفشل في التحليل أو في العينة هو أغلى خطأ.",
        ],
      },
    ],
    pointsTitle: "قائمة التحقق من الأسعار",
    points: [
      { title: "نفس المواصفات", body: "قارن نفس الدرجة والشهادة والتعبئة وشرط الشحن." },
      { title: "تحليل الدفعة", body: "تحليل حقيقي للدفعة، لا ورقة تقنية عامة." },
      { title: "شرائح الكمية", body: "اطلب الأسعار عند 5 و25 و200 و1000 لتر." },
      { title: "موسم المحصول", body: "تأكد من صلاحية السعر للمحصول الحالي." },
    ],
    faqTitle: "أسعار زيت الأركان — أسئلة شائعة",
    faq: [
      { question: "لماذا زيت الأركان العضوي أغلى؟", answer: "اللوز المعتمد والتخزين المنفصل والتدقيق السنوي لها تكلفة. تحتاجه فقط إذا كان منتجك النهائي يحمل ادعاء عضوي." },
      { question: "هل البرميل 200 لتر أرخص للتر من الجراكن؟", answer: "نعم عموماً. العبوات الكبيرة تقلل تكلفة التعبئة لكل لتر، وحاويات IBC تعطي أقل تكلفة." },
      { question: "هل يمكنكم تثبيت السعر لسنة؟", answer: "الأسعار مرتبطة بالمحصول، لذلك تُتفق العقود الطويلة عادة لكل موسم. تواصل مع قسم التصدير." },
    ],
    ctaTitle: "احصل على سعر جملة واضح",
    ctaDescription: "أخبرنا بالدرجة والكمية والتعبئة والوجهة. نرد بسعر اللتر وشرط الشحن وشهادة تحليل الدفعة المتوفرة.",
  },
};

/* -------------------------------------------------------------------------- */
/* 2. Lab tests / fake argan oil                                               */
/* -------------------------------------------------------------------------- */
const labTests: ExtraBlogPost = {
  en: {
    slug: "argan-oil-coa-lab-tests",
    category: "buy",
    tag: "Quality Control",
    cardTitle: "Reading an Argan Oil COA",
    cardSummary:
      "Acidity, peroxide value, fatty acids and sterols: the lab tests that prove argan oil is pure — and the numbers that reveal dilution.",
    image: `${IMG}/argan-oil-1l-bottle-golden-color.webp`,
    imageAlt: "Bottle of golden cold-pressed argan oil held up for quality inspection",
    h1: "How to Read an Argan Oil COA and Detect Diluted Oil",
    lede: "A Certificate of Analysis is the single most useful document when you buy argan oil in bulk — if you know how to read it. Here are the parameters that matter, typical values for genuine oil, and the red flags that point to blending.",
    metaTitle: "Argan Oil COA Explained | Lab Tests to Detect Fake Argan Oil",
    metaDescription:
      "How to read an argan oil Certificate of Analysis: acidity, peroxide value, fatty-acid profile and sterols. Typical values for pure argan oil and signs of adulteration.",
    keywords: [
      "argan oil COA",
      "argan oil certificate of analysis",
      "fake argan oil test",
      "argan oil adulteration",
      "argan oil fatty acid profile",
    ],
    sections: [
      {
        title: "Freshness: acidity and peroxide value",
        paragraphs: [
          "Free acidity (expressed as oleic acid) shows how well kernels were handled before pressing. Extra-virgin argan oil is generally expected at or below 0.8 %. Higher values point to old or damaged kernels.",
          "Peroxide value measures early oxidation. Fresh, well-stored oil typically stays at or below 15 meq O₂/kg. A rising peroxide value on a re-test means the oil was exposed to heat, light or air.",
        ],
      },
      {
        title: "Identity: fatty acids and sterols",
        paragraphs: [
          "The fatty-acid profile is the fingerprint of argan oil. Genuine oil typically contains about 43–49 % oleic acid, 29–36 % linoleic acid, 11.5–15 % palmitic acid and 4.3–7.2 % stearic acid. Blending with sunflower oil pushes linoleic acid up; blending with olive or high-oleic oils pushes oleic acid up.",
          "Sterols are even harder to fake. Argan oil is characterised by Δ7-sterols such as schottenol and spinasterol, while most common vegetable oils are dominated by β-sitosterol. A sterol analysis is the strongest test when you suspect adulteration.",
        ],
        quote: "A COA you cannot match to a lot number is a brochure, not a certificate.",
      },
      {
        title: "How to use the COA when buying",
        paragraphs: [
          "Check that the COA carries the same lot number as your drum or jerrycan label, the analysis date, and the laboratory name. Ask for the COA before shipment, and keep a retained sample of each lot you receive.",
          "For a first order, it is worth sending a sample to an independent lab in your own country. If the results match the supplier's COA, you have a reliable partner.",
        ],
      },
    ],
    pointsTitle: "Typical values for pure argan oil",
    points: [
      { title: "Free acidity", body: "≤ 0.8 % (as oleic acid) for extra-virgin oil." },
      { title: "Peroxide value", body: "≤ 15 meq O₂/kg on fresh oil." },
      { title: "Oleic / linoleic", body: "About 43–49 % oleic and 29–36 % linoleic acid." },
      { title: "Sterols", body: "Dominated by schottenol and spinasterol (Δ7-sterols)." },
    ],
    faqTitle: "Argan oil COA — FAQs",
    faq: [
      { question: "Is a COA enough to prove authenticity?", answer: "A lot-specific COA with fatty acids is a strong indicator. For full certainty, add a sterol analysis or an independent lab test on your first order." },
      { question: "Can smell tell me if argan oil is fake?", answer: "Cosmetic argan oil has a faint nutty smell. No smell at all may mean deodorized or diluted oil; a rancid smell means oxidation. Smell is a hint, not proof." },
      { question: "Do you provide a COA for every lot?", answer: "Yes. Every lot we ship has its own COA, and organic lots also include ECOCERT / USDA Organic documentation." },
    ],
    ctaTitle: "Ask for a lot-specific COA",
    ctaDescription: "Request the COA of our current cosmetic or culinary lot together with a sample, and test it before you order.",
  },
  fr: {
    tag: "Contrôle Qualité",
    cardTitle: "Lire le COA d'une Huile d'Argan",
    cardSummary: "Acidité, peroxyde, acides gras et stérols : les analyses qui prouvent la pureté — et les chiffres qui révèlent une dilution.",
    imageAlt: "Bouteille d'huile d'argan dorée pressée à froid tenue pour contrôle qualité",
    h1: "Comment Lire le COA d'une Huile d'Argan et Détecter une Huile Coupée",
    lede: "Le certificat d'analyse est le document le plus utile pour acheter de l'huile d'argan en vrac — à condition de savoir le lire. Voici les paramètres importants, les valeurs typiques d'une huile authentique et les signaux d'alerte.",
    metaTitle: "COA Huile d'Argan Expliqué | Analyses pour Détecter la Fraude",
    metaDescription: "Comment lire un certificat d'analyse d'huile d'argan : acidité, peroxyde, acides gras et stérols. Valeurs typiques d'une huile pure et signes de fraude.",
    keywords: ["coa huile argan", "certificat analyse huile argan", "detecter fausse huile argan", "profil acides gras argan"],
    sections: [
      {
        title: "Fraîcheur : acidité et indice de peroxyde",
        paragraphs: [
          "L'acidité libre (en acide oléique) indique la qualité des amandons avant pressage. Une huile d'argan extra-vierge est généralement attendue à 0,8 % ou moins. Des valeurs plus élevées signalent des amandons vieux ou abîmés.",
          "L'indice de peroxyde mesure l'oxydation précoce. Une huile fraîche et bien stockée reste généralement à 15 méq O₂/kg ou moins. Un indice qui augmente lors d'un nouveau test révèle une exposition à la chaleur, la lumière ou l'air.",
        ],
      },
      {
        title: "Identité : acides gras et stérols",
        paragraphs: [
          "Le profil en acides gras est l'empreinte de l'huile d'argan : environ 43–49 % d'acide oléique, 29–36 % d'acide linoléique, 11,5–15 % d'acide palmitique et 4,3–7,2 % d'acide stéarique. Un coupage au tournesol fait monter le linoléique ; un coupage à l'olive fait monter l'oléique.",
          "Les stérols sont encore plus difficiles à imiter. L'huile d'argan se caractérise par des Δ7-stérols comme le schottenol et le spinastérol, alors que la plupart des huiles courantes sont dominées par le β-sitostérol. L'analyse des stérols est le test le plus fiable en cas de doute.",
        ],
        quote: "Un COA qu'on ne peut pas relier à un numéro de lot est une brochure, pas un certificat.",
      },
      {
        title: "Utiliser le COA lors de l'achat",
        paragraphs: [
          "Vérifiez que le COA porte le même numéro de lot que l'étiquette du fût ou du bidon, la date d'analyse et le nom du laboratoire. Demandez le COA avant l'expédition et conservez un échantillon de chaque lot reçu.",
          "Pour une première commande, faites analyser un échantillon par un laboratoire indépendant dans votre pays. Si les résultats correspondent au COA du fournisseur, vous tenez un partenaire fiable.",
        ],
      },
    ],
    pointsTitle: "Valeurs typiques d'une huile d'argan pure",
    points: [
      { title: "Acidité libre", body: "≤ 0,8 % (en acide oléique) pour l'extra-vierge." },
      { title: "Indice de peroxyde", body: "≤ 15 méq O₂/kg sur huile fraîche." },
      { title: "Oléique / linoléique", body: "Environ 43–49 % et 29–36 %." },
      { title: "Stérols", body: "Dominés par le schottenol et le spinastérol (Δ7-stérols)." },
    ],
    faqTitle: "COA de l'huile d'argan — FAQ",
    faq: [
      { question: "Un COA suffit-il à prouver l'authenticité ?", answer: "Un COA de lot avec profil d'acides gras est un indicateur fort. Pour une certitude totale, ajoutez une analyse des stérols ou un test indépendant." },
      { question: "L'odeur permet-elle de repérer une fausse huile ?", answer: "L'huile cosmétique a une légère odeur de noisette. Aucune odeur peut signaler une huile désodorisée ou coupée ; une odeur rance indique l'oxydation. C'est un indice, pas une preuve." },
      { question: "Fournissez-vous un COA pour chaque lot ?", answer: "Oui. Chaque lot expédié a son propre COA, et les lots bio incluent les documents ECOCERT / USDA Organic." },
    ],
    ctaTitle: "Demandez un COA de lot",
    ctaDescription: "Demandez le COA de notre lot cosmétique ou alimentaire actuel avec un échantillon, et testez-le avant de commander.",
  },
  es: {
    tag: "Control de Calidad",
    cardTitle: "Cómo Leer el COA del Aceite de Argán",
    cardSummary: "Acidez, peróxidos, ácidos grasos y esteroles: los análisis que demuestran la pureza y las cifras que revelan una mezcla.",
    imageAlt: "Botella de aceite de argán dorado prensado en frío para control de calidad",
    h1: "Cómo Leer el COA del Aceite de Argán y Detectar Aceite Adulterado",
    lede: "El certificado de análisis es el documento más útil al comprar aceite de argán a granel, si sabe leerlo. Estos son los parámetros clave, los valores típicos de un aceite auténtico y las señales de alerta.",
    metaTitle: "COA del Aceite de Argán | Análisis para Detectar Fraudes",
    metaDescription: "Cómo leer un certificado de análisis de aceite de argán: acidez, peróxidos, ácidos grasos y esteroles. Valores típicos del aceite puro y señales de adulteración.",
    keywords: ["coa aceite de argan", "certificado de analisis argan", "detectar aceite de argan falso", "perfil acidos grasos argan"],
    sections: [
      {
        title: "Frescura: acidez e índice de peróxidos",
        paragraphs: [
          "La acidez libre (como ácido oleico) indica cómo se trataron las almendras antes del prensado. Del aceite extra virgen se espera en general un 0,8 % o menos. Valores más altos indican almendras viejas o dañadas.",
          "El índice de peróxidos mide la oxidación temprana. Un aceite fresco y bien almacenado suele mantenerse en 15 meq O₂/kg o menos. Si sube en un nuevo análisis, el aceite se expuso al calor, la luz o el aire.",
        ],
      },
      {
        title: "Identidad: ácidos grasos y esteroles",
        paragraphs: [
          "El perfil de ácidos grasos es la huella del argán: aproximadamente 43–49 % de oleico, 29–36 % de linoleico, 11,5–15 % de palmítico y 4,3–7,2 % de esteárico. La mezcla con girasol sube el linoleico; con oliva, sube el oleico.",
          "Los esteroles son aún más difíciles de imitar. El argán se caracteriza por Δ7-esteroles como el schottenol y el espinasterol, mientras que la mayoría de aceites comunes están dominados por β-sitosterol. El análisis de esteroles es la prueba más sólida ante una sospecha.",
        ],
        quote: "Un COA que no se puede vincular a un número de lote es un folleto, no un certificado.",
      },
      {
        title: "Cómo usar el COA al comprar",
        paragraphs: [
          "Compruebe que el COA tenga el mismo número de lote que la etiqueta del bidón, la fecha de análisis y el nombre del laboratorio. Pida el COA antes del envío y guarde una muestra de cada lote recibido.",
          "En un primer pedido, conviene enviar una muestra a un laboratorio independiente de su país. Si coincide con el COA del proveedor, tiene un socio fiable.",
        ],
      },
    ],
    pointsTitle: "Valores típicos del aceite de argán puro",
    points: [
      { title: "Acidez libre", body: "≤ 0,8 % (como ácido oleico) en extra virgen." },
      { title: "Índice de peróxidos", body: "≤ 15 meq O₂/kg en aceite fresco." },
      { title: "Oleico / linoleico", body: "Aproximadamente 43–49 % y 29–36 %." },
      { title: "Esteroles", body: "Dominados por schottenol y espinasterol (Δ7-esteroles)." },
    ],
    faqTitle: "COA del aceite de argán — Preguntas",
    faq: [
      { question: "¿Basta un COA para demostrar la autenticidad?", answer: "Un COA del lote con ácidos grasos es un indicador sólido. Para total certeza, añada un análisis de esteroles o una prueba independiente." },
      { question: "¿El olor indica si el argán es falso?", answer: "El aceite cosmético tiene un ligero olor a nuez. Ningún olor puede indicar aceite desodorizado o mezclado; olor rancio indica oxidación. Es una pista, no una prueba." },
      { question: "¿Entregan COA de cada lote?", answer: "Sí. Cada lote enviado tiene su propio COA, y los lotes ecológicos incluyen documentación ECOCERT / USDA Organic." },
    ],
    ctaTitle: "Pida un COA del lote",
    ctaDescription: "Solicite el COA de nuestro lote cosmético o alimentario actual junto con una muestra y analícelo antes de comprar.",
  },
  ar: {
    tag: "مراقبة الجودة",
    cardTitle: "كيف تقرأ شهادة تحليل زيت الأركان",
    cardSummary: "الحموضة، البيروكسيد، الأحماض الدهنية والستيرولات: التحاليل التي تثبت النقاء والأرقام التي تكشف الخلط.",
    imageAlt: "قنينة زيت أركان ذهبي معصور على البارد لفحص الجودة",
    h1: "كيف تقرأ شهادة تحليل زيت الأركان وتكشف الزيت المغشوش",
    lede: "شهادة التحليل COA هي أهم وثيقة عند شراء زيت الأركان بالجملة — إذا عرفت كيف تقرأها. إليك المعايير المهمة والقيم النموذجية للزيت الأصلي وعلامات الخلط.",
    metaTitle: "شهادة تحليل زيت الأركان | تحاليل كشف الزيت المغشوش",
    metaDescription: "كيف تقرأ شهادة تحليل زيت الأركان: الحموضة، البيروكسيد، الأحماض الدهنية والستيرولات. القيم النموذجية للزيت النقي وعلامات الغش.",
    keywords: ["شهادة تحليل زيت الأركان", "كشف زيت الأركان المغشوش", "الأحماض الدهنية زيت الأركان"],
    sections: [
      {
        title: "الطزاجة: الحموضة ومؤشر البيروكسيد",
        paragraphs: [
          "الحموضة الحرة (بحمض الأوليك) تبين جودة اللوز قبل العصر. يُتوقع عادة أن يكون زيت الأركان البكر الممتاز عند 0.8٪ أو أقل. القيم الأعلى تدل على لوز قديم أو تالف.",
          "مؤشر البيروكسيد يقيس الأكسدة المبكرة. الزيت الطازج والمخزن جيداً يبقى عادة عند 15 ميلي مكافئ O₂/كغ أو أقل. ارتفاعه في تحليل لاحق يعني تعرض الزيت للحرارة أو الضوء أو الهواء.",
        ],
      },
      {
        title: "الهوية: الأحماض الدهنية والستيرولات",
        paragraphs: [
          "تركيبة الأحماض الدهنية هي بصمة زيت الأركان: حوالي 43–49٪ أوليك، 29–36٪ لينوليك، 11.5–15٪ بالمتيك و4.3–7.2٪ ستياريك. الخلط بزيت عباد الشمس يرفع اللينوليك، والخلط بزيت الزيتون يرفع الأوليك.",
          "الستيرولات أصعب في التقليد. يتميز زيت الأركان بستيرولات Δ7 مثل الشوتينول والسبيناستيرول، بينما تهيمن مادة β-سيتوستيرول على أغلب الزيوت الشائعة. تحليل الستيرولات هو أقوى اختبار عند الشك.",
        ],
        quote: "شهادة تحليل لا يمكن ربطها برقم دفعة هي مطوية إشهارية، لا شهادة.",
      },
      {
        title: "كيف تستعمل الشهادة عند الشراء",
        paragraphs: [
          "تأكد أن الشهادة تحمل نفس رقم الدفعة الموجود على ملصق البرميل أو الجركن، وتاريخ التحليل واسم المختبر. اطلب الشهادة قبل الشحن واحتفظ بعينة من كل دفعة.",
          "في الطلبية الأولى، من المفيد إرسال عينة إلى مختبر مستقل في بلدك. إذا طابقت النتائج شهادة المورد، فقد وجدت شريكاً موثوقاً.",
        ],
      },
    ],
    pointsTitle: "القيم النموذجية لزيت الأركان النقي",
    points: [
      { title: "الحموضة الحرة", body: "≤ 0.8٪ (بحمض الأوليك) للزيت البكر الممتاز." },
      { title: "مؤشر البيروكسيد", body: "≤ 15 ميلي مكافئ O₂/كغ للزيت الطازج." },
      { title: "أوليك / لينوليك", body: "حوالي 43–49٪ و29–36٪." },
      { title: "الستيرولات", body: "يهيمن عليها الشوتينول والسبيناستيرول (ستيرولات Δ7)." },
    ],
    faqTitle: "شهادة تحليل زيت الأركان — أسئلة شائعة",
    faq: [
      { question: "هل تكفي شهادة التحليل لإثبات الأصالة؟", answer: "شهادة دفعة تتضمن الأحماض الدهنية مؤشر قوي. لليقين التام، أضف تحليل الستيرولات أو اختباراً مستقلاً." },
      { question: "هل تكشف الرائحة الزيت المغشوش؟", answer: "للزيت التجميلي رائحة خفيفة تشبه المكسرات. غياب الرائحة قد يعني زيتاً منزوع الرائحة أو مخلوطاً، والرائحة الزنخة تعني الأكسدة. الرائحة مؤشر لا دليل." },
      { question: "هل تقدمون شهادة تحليل لكل دفعة؟", answer: "نعم. لكل دفعة شهادتها الخاصة، والدفعات العضوية تُرفق بوثائق ECOCERT / USDA." },
    ],
    ctaTitle: "اطلب شهادة تحليل الدفعة",
    ctaDescription: "اطلب شهادة تحليل دفعتنا الحالية مع عينة، واختبرها قبل الطلب.",
  },
};

/* -------------------------------------------------------------------------- */
/* 3. Private label launch guide                                               */
/* -------------------------------------------------------------------------- */
const privateLabel: ExtraBlogPost = {
  en: {
    slug: "launch-private-label-argan-oil-brand",
    category: "buy",
    tag: "Private Label",
    cardTitle: "Launch a Private Label Argan Oil Brand",
    cardSummary:
      "From choosing the bottle to labelling, regulatory registration and the first production run — a step-by-step plan for new argan oil brands.",
    image: `${IMG}/argan-oil-glass-bottles-production-line.webp`,
    imageAlt: "Glass bottles of argan oil on a private label production line",
    h1: "How to Launch a Private Label Argan Oil Brand: Step-by-Step Guide",
    lede: "Private label lets you sell premium Moroccan argan oil under your own brand without building a factory. This guide walks through the decisions in the right order — product, packaging, label, compliance and launch.",
    metaTitle: "Private Label Argan Oil Brand Launch Guide | Step by Step",
    metaDescription:
      "Step-by-step guide to launching a private label argan oil brand: product choice, bottles and droppers, label and INCI, EU and US regulatory steps, MOQ and first order.",
    keywords: [
      "private label argan oil",
      "start argan oil brand",
      "white label argan oil manufacturer",
      "argan oil private label MOQ",
      "custom argan oil bottles",
    ],
    sections: [
      {
        title: "Step 1 — Define the product and the customer",
        paragraphs: [
          "Start with one hero SKU: 100% pure cosmetic argan oil in a 30 ml or 50 ml dropper bottle is the classic entry point, because the oil itself is the story. Decide whether you need certified organic oil — it matters if you sell in clean-beauty retail or want an organic logo on pack.",
          "Next, decide your positioning: face oil, hair oil, multi-use body oil or a blend (for example argan with prickly pear seed oil). The positioning drives the bottle, the label and the claims you can make.",
        ],
      },
      {
        title: "Step 2 — Packaging and label",
        paragraphs: [
          "Amber or violet glass protects the oil from light; droppers suit face oils, pumps suit hair and body oils. Order a few packaging samples filled with real oil before you approve artwork — colors and caps look different once filled.",
          "Your label must show the product name, INCI (Argania Spinosa Kernel Oil), net quantity, batch number, best-before or period-after-opening, the responsible company's name and address, and country of origin. Keep claims factual: “100% pure”, “cold pressed”, “organic” only if certified.",
        ],
        quote: "The fastest launches use stock bottles with a custom label first, and move to custom-printed packaging once the product sells.",
      },
      {
        title: "Step 3 — Compliance in your market",
        paragraphs: [
          "In the European Union and the UK, cosmetic products need a Responsible Person, a Product Information File with a safety assessment, and notification on the CPNP (EU) or SCPN (UK) portal before sale. In the United States, the Modernization of Cosmetics Regulation Act (MoCRA) introduced facility registration and product listing requirements.",
          "Your manufacturer should supply the documents that feed these files: COA, SDS, specification sheet, allergen and composition statements, and organic certificates where relevant. Check the latest local rules with a regulatory consultant before your first shipment.",
        ],
      },
    ],
    pointsTitle: "Private label launch checklist",
    points: [
      { title: "One hero SKU", body: "Start with pure argan oil in 30–50 ml before expanding the range." },
      { title: "Packaging samples", body: "Approve bottles and droppers filled with real oil." },
      { title: "Compliant label", body: "INCI, batch, net quantity, responsible person, origin." },
      { title: "Regulatory file", body: "CPNP / SCPN or MoCRA steps before you sell." },
    ],
    faqTitle: "Private label argan oil — FAQs",
    faq: [
      { question: "What is the MOQ for private label argan oil?", answer: "It depends on the bottle and label. Stock bottles with your label allow lower quantities than fully custom printed packaging. Ask our team for a quote per format." },
      { question: "Can you help with label design?", answer: "We check that your artwork fits the bottle and includes the mandatory information. Final design and legal claims remain the brand owner's responsibility." },
      { question: "Can I sell under an organic claim?", answer: "Yes, if you buy a certified organic lot and follow the certifier's labelling rules for your market." },
    ],
    ctaTitle: "Start your private label project",
    ctaDescription: "Tell us your bottle size, quantity and target market. We send packaging options, a price per unit and the documents you need.",
  },
  fr: {
    tag: "Marque Blanche",
    cardTitle: "Lancer une Marque d'Huile d'Argan",
    cardSummary: "Du choix du flacon à l'étiquetage, aux formalités réglementaires et à la première production : un plan étape par étape.",
    imageAlt: "Flacons en verre d'huile d'argan sur une ligne de production marque blanche",
    h1: "Lancer une Marque d'Huile d'Argan en Marque Blanche : Guide Étape par Étape",
    lede: "La marque blanche permet de vendre une huile d'argan marocaine premium sous votre nom sans construire d'usine. Ce guide présente les décisions dans le bon ordre : produit, emballage, étiquette, conformité et lancement.",
    metaTitle: "Lancer une Marque d'Huile d'Argan | Guide Marque Blanche",
    metaDescription: "Guide pour lancer une marque d'huile d'argan en marque blanche : choix du produit, flacons, étiquette et INCI, démarches UE et USA, MOQ et première commande.",
    keywords: ["huile argan marque blanche", "creer marque huile argan", "fabricant huile argan marque privee", "flacon huile argan personnalise"],
    sections: [
      {
        title: "Étape 1 — Définir le produit et la clientèle",
        paragraphs: [
          "Commencez par un produit phare : une huile d'argan cosmétique 100 % pure en flacon compte-gouttes de 30 ou 50 ml, car l'huile est l'histoire elle-même. Décidez si vous avez besoin d'une huile certifiée bio, utile en distribution clean beauty ou pour un logo bio.",
          "Choisissez ensuite le positionnement : huile visage, cheveux, corps multi-usage ou mélange (par exemple argan et figue de Barbarie). Ce choix détermine le flacon, l'étiquette et les allégations possibles.",
        ],
      },
      {
        title: "Étape 2 — Emballage et étiquette",
        paragraphs: [
          "Le verre ambré ou violet protège de la lumière ; la pipette convient au visage, la pompe aux cheveux et au corps. Validez des échantillons remplis d'huile réelle avant l'impression — couleurs et bouchons changent une fois remplis.",
          "L'étiquette doit indiquer le nom du produit, l'INCI (Argania Spinosa Kernel Oil), la quantité nette, le numéro de lot, la date de durabilité ou la PAO, le nom et l'adresse de la personne responsable et le pays d'origine. Restez factuel : « 100 % pure », « pressée à froid », « bio » seulement si certifié.",
        ],
        quote: "Les lancements les plus rapides utilisent d'abord des flacons standards avec étiquette personnalisée, puis passent à l'emballage imprimé quand le produit se vend.",
      },
      {
        title: "Étape 3 — Conformité sur votre marché",
        paragraphs: [
          "Dans l'Union européenne et au Royaume-Uni, un cosmétique exige une Personne Responsable, un Dossier d'Information Produit avec évaluation de la sécurité et une notification sur le portail CPNP (UE) ou SCPN (UK) avant la vente. Aux États-Unis, la loi MoCRA a introduit l'enregistrement des sites et le listing des produits.",
          "Votre fabricant doit fournir les documents nécessaires : COA, FDS, fiche de spécification, déclarations allergènes et composition, certificats bio le cas échéant. Vérifiez les règles en vigueur avec un consultant réglementaire avant la première expédition.",
        ],
      },
    ],
    pointsTitle: "Check-list de lancement",
    points: [
      { title: "Un produit phare", body: "Commencez par l'huile pure en 30–50 ml avant d'élargir la gamme." },
      { title: "Échantillons d'emballage", body: "Validez flacons et pipettes remplis d'huile réelle." },
      { title: "Étiquette conforme", body: "INCI, lot, quantité nette, personne responsable, origine." },
      { title: "Dossier réglementaire", body: "CPNP / SCPN ou MoCRA avant la vente." },
    ],
    faqTitle: "Huile d'argan en marque blanche — FAQ",
    faq: [
      { question: "Quel est le MOQ en marque blanche ?", answer: "Il dépend du flacon et de l'étiquette. Les flacons standards avec votre étiquette permettent des quantités plus faibles que l'emballage entièrement personnalisé. Demandez un devis par format." },
      { question: "Pouvez-vous aider pour l'étiquette ?", answer: "Nous vérifions que la maquette s'adapte au flacon et contient les mentions obligatoires. Le design final et les allégations restent sous la responsabilité de la marque." },
      { question: "Puis-je vendre avec une mention bio ?", answer: "Oui, si vous achetez un lot certifié bio et respectez les règles d'étiquetage du certificateur pour votre marché." },
    ],
    ctaTitle: "Démarrez votre projet marque blanche",
    ctaDescription: "Indiquez la taille du flacon, la quantité et le marché visé. Nous envoyons options d'emballage, prix unitaire et documents nécessaires.",
  },
  es: {
    tag: "Marca Blanca",
    cardTitle: "Lanzar una Marca de Aceite de Argán",
    cardSummary: "Desde elegir el frasco hasta el etiquetado, el registro regulatorio y la primera producción: un plan paso a paso.",
    imageAlt: "Frascos de vidrio de aceite de argán en una línea de producción de marca blanca",
    h1: "Cómo Lanzar una Marca Blanca de Aceite de Argán: Guía Paso a Paso",
    lede: "La marca blanca le permite vender aceite de argán marroquí premium con su propia marca sin construir una fábrica. Esta guía recorre las decisiones en el orden correcto: producto, envase, etiqueta, normativa y lanzamiento.",
    metaTitle: "Lanzar Marca de Aceite de Argán | Guía de Marca Blanca",
    metaDescription: "Guía para lanzar una marca blanca de aceite de argán: elección del producto, frascos, etiqueta e INCI, pasos regulatorios en UE y EE. UU., MOQ y primer pedido.",
    keywords: ["aceite de argan marca blanca", "crear marca aceite de argan", "fabricante aceite argan marca propia"],
    sections: [
      {
        title: "Paso 1 — Definir el producto y el cliente",
        paragraphs: [
          "Empiece con un producto estrella: aceite de argán cosmético 100 % puro en frasco cuentagotas de 30 o 50 ml, porque el propio aceite es la historia. Decida si necesita aceite ecológico certificado, importante en retail de cosmética limpia o para un sello ecológico.",
          "Después elija el posicionamiento: aceite facial, capilar, corporal multiuso o una mezcla (por ejemplo argán con aceite de semilla de higo chumbo). Esto define el frasco, la etiqueta y las declaraciones posibles.",
        ],
      },
      {
        title: "Paso 2 — Envase y etiqueta",
        paragraphs: [
          "El vidrio ámbar o violeta protege de la luz; el gotero va bien para rostro y la bomba para cabello y cuerpo. Apruebe muestras llenas con aceite real antes de imprimir: colores y tapones cambian una vez llenos.",
          "La etiqueta debe mostrar nombre del producto, INCI (Argania Spinosa Kernel Oil), contenido neto, número de lote, fecha de caducidad o PAO, nombre y dirección del responsable y país de origen. Sea factual: «100 % puro», «prensado en frío», «ecológico» solo si está certificado.",
        ],
        quote: "Los lanzamientos más rápidos usan primero frascos estándar con etiqueta propia y pasan a envase impreso cuando el producto se vende.",
      },
      {
        title: "Paso 3 — Normativa en su mercado",
        paragraphs: [
          "En la Unión Europea y el Reino Unido, un cosmético requiere una Persona Responsable, un Expediente de Información del Producto con evaluación de seguridad y notificación en el portal CPNP (UE) o SCPN (UK) antes de la venta. En Estados Unidos, la ley MoCRA introdujo el registro de instalaciones y el listado de productos.",
          "Su fabricante debe aportar los documentos necesarios: COA, FDS, ficha de especificaciones, declaraciones de alérgenos y composición, y certificados ecológicos si procede. Verifique la normativa vigente con un consultor antes del primer envío.",
        ],
      },
    ],
    pointsTitle: "Lista de lanzamiento",
    points: [
      { title: "Un producto estrella", body: "Empiece con aceite puro en 30–50 ml antes de ampliar la gama." },
      { title: "Muestras de envase", body: "Apruebe frascos y goteros llenos con aceite real." },
      { title: "Etiqueta conforme", body: "INCI, lote, contenido neto, responsable, origen." },
      { title: "Expediente regulatorio", body: "CPNP / SCPN o MoCRA antes de vender." },
    ],
    faqTitle: "Aceite de argán marca blanca — Preguntas",
    faq: [
      { question: "¿Cuál es el MOQ de marca blanca?", answer: "Depende del frasco y la etiqueta. Los frascos estándar con su etiqueta permiten cantidades menores que el envase totalmente personalizado. Pida cotización por formato." },
      { question: "¿Ayudan con el diseño de la etiqueta?", answer: "Comprobamos que el diseño encaje en el frasco e incluya la información obligatoria. El diseño final y las declaraciones son responsabilidad de la marca." },
      { question: "¿Puedo vender como ecológico?", answer: "Sí, si compra un lote ecológico certificado y sigue las reglas de etiquetado del certificador en su mercado." },
    ],
    ctaTitle: "Inicie su proyecto de marca blanca",
    ctaDescription: "Indique tamaño de frasco, cantidad y mercado. Enviamos opciones de envase, precio por unidad y documentación.",
  },
  ar: {
    tag: "العلامة الخاصة",
    cardTitle: "أطلق علامتك الخاصة لزيت الأركان",
    cardSummary: "من اختيار القنينة إلى الملصق والتسجيل التنظيمي وأول دفعة إنتاج: خطة خطوة بخطوة.",
    imageAlt: "قنينات زجاجية لزيت الأركان على خط إنتاج العلامة الخاصة",
    h1: "كيف تطلق علامتك الخاصة لزيت الأركان: دليل خطوة بخطوة",
    lede: "العلامة الخاصة تتيح لك بيع زيت أركان مغربي فاخر باسمك دون بناء مصنع. يشرح هذا الدليل القرارات بالترتيب الصحيح: المنتج، التعبئة، الملصق، المطابقة والإطلاق.",
    metaTitle: "إطلاق علامة خاصة لزيت الأركان | دليل خطوة بخطوة",
    metaDescription: "دليل إطلاق علامة خاصة لزيت الأركان: اختيار المنتج، القنينات، الملصق و INCI، الإجراءات في أوروبا وأمريكا، الحد الأدنى للطلب وأول طلبية.",
    keywords: ["زيت الأركان علامة خاصة", "إنشاء علامة زيت الأركان", "مصنع زيت الأركان علامة خاصة"],
    sections: [
      {
        title: "الخطوة 1 — حدد المنتج والزبون",
        paragraphs: [
          "ابدأ بمنتج رئيسي واحد: زيت أركان تجميلي نقي 100٪ في قنينة قطارة 30 أو 50 مل، لأن الزيت نفسه هو القصة. قرر إن كنت تحتاج زيتاً عضوياً معتمداً، وهو مهم في متاجر التجميل النظيف أو لوضع شعار عضوي.",
          "ثم اختر التموضع: زيت للوجه، للشعر، للجسم متعدد الاستعمال أو خليط (مثل الأركان مع زيت بذور التين الشوكي). هذا يحدد القنينة والملصق والادعاءات الممكنة.",
        ],
      },
      {
        title: "الخطوة 2 — التعبئة والملصق",
        paragraphs: [
          "الزجاج الكهرماني أو البنفسجي يحمي من الضوء؛ القطارة مناسبة للوجه والمضخة للشعر والجسم. وافق على عينات معبأة بزيت حقيقي قبل الطباعة — الألوان والأغطية تتغير بعد التعبئة.",
          "يجب أن يتضمن الملصق اسم المنتج، الاسم INCI (Argania Spinosa Kernel Oil)، الكمية الصافية، رقم الدفعة، تاريخ الصلاحية أو مدة الاستعمال بعد الفتح، اسم وعنوان الشخص المسؤول وبلد المنشأ. التزم بالحقائق: «نقي 100٪»، «معصور على البارد»، «عضوي» فقط إن كان معتمداً.",
        ],
        quote: "أسرع الإطلاقات تبدأ بقنينات جاهزة مع ملصق خاص، ثم تنتقل إلى التعبئة المطبوعة عندما يبدأ المنتج في البيع.",
      },
      {
        title: "الخطوة 3 — المطابقة في سوقك",
        paragraphs: [
          "في الاتحاد الأوروبي والمملكة المتحدة، يتطلب منتج التجميل شخصاً مسؤولاً وملف معلومات المنتج مع تقييم السلامة وإشعاراً عبر بوابة CPNP (أوروبا) أو SCPN (بريطانيا) قبل البيع. في الولايات المتحدة، أدخل قانون MoCRA تسجيل المنشآت وإدراج المنتجات.",
          "يجب أن يوفر لك المصنع الوثائق اللازمة: شهادة التحليل، ورقة السلامة، ورقة المواصفات، تصريحات المكونات والمواد المسببة للحساسية والشهادات العضوية عند الحاجة. تحقق من القواعد الحالية مع مستشار تنظيمي قبل أول شحنة.",
        ],
      },
    ],
    pointsTitle: "قائمة التحقق للإطلاق",
    points: [
      { title: "منتج رئيسي واحد", body: "ابدأ بزيت نقي 30–50 مل قبل توسيع التشكيلة." },
      { title: "عينات التعبئة", body: "وافق على القنينات والقطارات معبأة بزيت حقيقي." },
      { title: "ملصق مطابق", body: "INCI، الدفعة، الكمية، الشخص المسؤول، المنشأ." },
      { title: "الملف التنظيمي", body: "CPNP / SCPN أو MoCRA قبل البيع." },
    ],
    faqTitle: "زيت الأركان بالعلامة الخاصة — أسئلة شائعة",
    faq: [
      { question: "ما هو الحد الأدنى للطلب للعلامة الخاصة؟", answer: "يعتمد على القنينة والملصق. القنينات الجاهزة مع ملصقك تسمح بكميات أقل من التعبئة المخصصة بالكامل. اطلب عرض سعر لكل حجم." },
      { question: "هل تساعدون في تصميم الملصق؟", answer: "نتحقق من ملاءمة التصميم للقنينة واحتوائه على المعلومات الإلزامية. التصميم النهائي والادعاءات مسؤولية صاحب العلامة." },
      { question: "هل يمكنني البيع بادعاء عضوي؟", answer: "نعم، إذا اشتريت دفعة عضوية معتمدة واتبعت قواعد الملصقات الخاصة بجهة الاعتماد في سوقك." },
    ],
    ctaTitle: "ابدأ مشروع علامتك الخاصة",
    ctaDescription: "أخبرنا بحجم القنينة والكمية والسوق المستهدف. نرسل لك خيارات التعبئة وسعر الوحدة والوثائق اللازمة.",
  },
};

/* -------------------------------------------------------------------------- */
/* 4. Import documents و shipping                                              */
/* -------------------------------------------------------------------------- */
const importGuide: ExtraBlogPost = {
  en: {
    slug: "import-argan-oil-from-morocco",
    category: "buy",
    tag: "Import and Shipping",
    cardTitle: "Importing Argan Oil from Morocco",
    cardSummary:
      "Documents, Incoterms, shipping modes and customs tips for importing bulk argan oil from Morocco to the EU, UK, USA and GCC.",
    image: `${IMG}/argan-oil-pallets-truck-loading-export.webp`,
    imageAlt: "Pallets of argan oil being loaded on a truck for export from Morocco",
    h1: "Importing Argan Oil from Morocco: Documents, Incoterms and Shipping",
    lede: "Importing argan oil is simple when the paperwork is right from the start. This guide lists the documents to request, explains the Incoterms, compares express, air and sea freight, and highlights the trade agreements that can reduce duties.",
    metaTitle: "Import Argan Oil from Morocco | Documents, Incoterms, Shipping",
    metaDescription:
      "How to import bulk argan oil from Morocco: COA, SDS, certificate of origin, EUR.1, Incoterms EXW/FOB/CIF/DDP, express vs air vs sea freight, and customs tips.",
    keywords: [
      "import argan oil from Morocco",
      "argan oil export documents",
      "argan oil HS code",
      "shipping argan oil",
      "argan oil importer",
    ],
    sections: [
      {
        title: "The documents to request",
        paragraphs: [
          "For every shipment, ask for a commercial invoice, a packing list, a Certificate of Analysis for each lot, a Safety Data Sheet (SDS/MSDS) and a certificate of origin. Organic lots should travel with the certifier's documents (for EU organic imports, the electronic certificate of inspection in TRACES).",
          "Argan oil is generally classified under the HS heading for other fixed vegetable oils (1515). Confirm the exact national tariff code with your customs broker, because cosmetic and food uses can be treated differently in some countries.",
        ],
      },
      {
        title: "Incoterms and trade agreements",
        paragraphs: [
          "EXW gives you full control of transport but leaves export formalities to you. FOB means we clear the goods for export and load them; CIF adds freight and insurance to your port; DDP delivers to your door with duties paid. New importers often prefer CIF or DDP for the first orders.",
          "Morocco has trade agreements with the European Union, the United Kingdom, the United States and several Arab countries. With the right proof of origin — for example a EUR.1 movement certificate or an origin declaration for the EU — goods of Moroccan origin can benefit from reduced or zero duties.",
        ],
        quote: "Agree on the Incoterm and the proof of origin before production — not when the goods are already at the port.",
      },
      {
        title: "Choosing the shipping mode",
        paragraphs: [
          "Express couriers (FedEx, DHL) are ideal for samples and small orders up to a few pallets: door-to-door in a few working days. Air freight suits urgent medium orders. Sea freight (LCL for part loads, FCL for full containers) offers the lowest cost per liter for drums and IBC totes, with longer transit times.",
          "Whatever the mode, oil should travel in sealed, food-grade containers, palletised and stretch-wrapped, with lot numbers matching the COA.",
        ],
      },
    ],
    pointsTitle: "Import checklist",
    points: [
      { title: "Commercial papers", body: "Invoice, packing list, certificate of origin." },
      { title: "Quality papers", body: "Lot COA, SDS, organic certificates if applicable." },
      { title: "Proof of origin", body: "EUR.1 or origin declaration to claim preferential duties." },
      { title: "Right mode", body: "Express for samples, air for urgency, sea for volume." },
    ],
    faqTitle: "Importing argan oil — FAQs",
    faq: [
      { question: "Do I need an import licence for argan oil?", answer: "Rules differ by country and by use (cosmetic or food). Most markets do not require a special licence for cosmetic oil, but check with your customs broker and local authority." },
      { question: "How long does shipping take?", answer: "Express door-to-door usually takes a few working days. Sea freight takes longer depending on the destination port and schedule." },
      { question: "Can you ship DDP to my address?", answer: "Yes, for many destinations. Ask our export desk for a DDP quote with your address and quantity." },
    ],
    ctaTitle: "Plan your first import",
    ctaDescription: "Send us your destination, quantity and preferred Incoterm. We prepare a quote and the full document set for customs.",
  },
  fr: {
    tag: "Import et Expédition",
    cardTitle: "Importer de l'Huile d'Argan du Maroc",
    cardSummary: "Documents, Incoterms, modes de transport et conseils douaniers pour importer de l'huile d'argan en vrac vers l'UE, le Royaume-Uni, les USA et le Golfe.",
    imageAlt: "Palettes d'huile d'argan chargées sur un camion pour l'export depuis le Maroc",
    h1: "Importer de l'Huile d'Argan du Maroc : Documents, Incoterms et Transport",
    lede: "Importer de l'huile d'argan est simple quand les documents sont corrects dès le départ. Ce guide liste les documents à demander, explique les Incoterms, compare express, aérien et maritime, et présente les accords commerciaux qui réduisent les droits.",
    metaTitle: "Importer Huile d'Argan du Maroc | Documents, Incoterms, Transport",
    metaDescription: "Comment importer de l'huile d'argan en vrac du Maroc : COA, FDS, certificat d'origine, EUR.1, Incoterms EXW/FOB/CIF/DDP, express, aérien ou maritime.",
    keywords: ["importer huile argan maroc", "documents export huile argan", "code sh huile argan", "transport huile argan"],
    sections: [
      {
        title: "Les documents à demander",
        paragraphs: [
          "Pour chaque envoi, demandez la facture commerciale, la liste de colisage, un certificat d'analyse par lot, une fiche de données de sécurité (FDS) et un certificat d'origine. Les lots bio voyagent avec les documents du certificateur (pour l'UE, le certificat d'inspection électronique dans TRACES).",
          "L'huile d'argan relève généralement de la position SH des autres huiles végétales fixes (1515). Confirmez le code tarifaire national exact avec votre transitaire, car l'usage cosmétique ou alimentaire peut être traité différemment.",
        ],
      },
      {
        title: "Incoterms et accords commerciaux",
        paragraphs: [
          "L'EXW vous laisse le contrôle du transport mais aussi les formalités d'export. En FOB, nous dédouanons et chargeons ; le CIF ajoute fret et assurance jusqu'à votre port ; le DDP livre chez vous droits acquittés. Les nouveaux importateurs choisissent souvent CIF ou DDP au départ.",
          "Le Maroc a des accords commerciaux avec l'Union européenne, le Royaume-Uni, les États-Unis et plusieurs pays arabes. Avec la bonne preuve d'origine — par exemple un certificat EUR.1 ou une déclaration d'origine pour l'UE — les marchandises d'origine marocaine peuvent bénéficier de droits réduits ou nuls.",
        ],
        quote: "Fixez l'Incoterm et la preuve d'origine avant la production — pas quand la marchandise est déjà au port.",
      },
      {
        title: "Choisir le mode de transport",
        paragraphs: [
          "L'express (FedEx, DHL) est idéal pour les échantillons et petites commandes jusqu'à quelques palettes : porte-à-porte en quelques jours ouvrés. L'aérien convient aux commandes moyennes urgentes. Le maritime (groupage LCL ou conteneur complet FCL) offre le coût au litre le plus bas pour fûts et IBC, avec des délais plus longs.",
          "Quel que soit le mode, l'huile doit voyager en contenants alimentaires scellés, palettisés et filmés, avec des numéros de lot correspondant au COA.",
        ],
      },
    ],
    pointsTitle: "Check-list import",
    points: [
      { title: "Documents commerciaux", body: "Facture, liste de colisage, certificat d'origine." },
      { title: "Documents qualité", body: "COA du lot, FDS, certificats bio si besoin." },
      { title: "Preuve d'origine", body: "EUR.1 ou déclaration d'origine pour les droits préférentiels." },
      { title: "Bon mode", body: "Express pour échantillons, aérien pour l'urgence, maritime pour le volume." },
    ],
    faqTitle: "Importer de l'huile d'argan — FAQ",
    faq: [
      { question: "Faut-il une licence d'import ?", answer: "Les règles varient selon le pays et l'usage (cosmétique ou alimentaire). La plupart des marchés n'exigent pas de licence spéciale pour l'huile cosmétique, mais vérifiez auprès de votre transitaire." },
      { question: "Quel est le délai de livraison ?", answer: "L'express porte-à-porte prend généralement quelques jours ouvrés. Le maritime est plus long selon le port de destination." },
      { question: "Livrez-vous en DDP ?", answer: "Oui, pour de nombreuses destinations. Demandez un devis DDP avec votre adresse et la quantité." },
    ],
    ctaTitle: "Préparez votre première importation",
    ctaDescription: "Envoyez destination, quantité et Incoterm souhaité. Nous préparons le devis et le dossier documentaire complet.",
  },
  es: {
    tag: "Importación y Envío",
    cardTitle: "Importar Aceite de Argán de Marruecos",
    cardSummary: "Documentos, Incoterms, modos de envío y consejos aduaneros para importar aceite de argán a granel a la UE, Reino Unido, EE. UU. y el Golfo.",
    imageAlt: "Palés de aceite de argán cargados en un camión para exportar desde Marruecos",
    h1: "Importar Aceite de Argán de Marruecos: Documentos, Incoterms y Envío",
    lede: "Importar aceite de argán es sencillo cuando la documentación es correcta desde el principio. Esta guía enumera los documentos, explica los Incoterms, compara envío exprés, aéreo y marítimo, y destaca los acuerdos que reducen aranceles.",
    metaTitle: "Importar Aceite de Argán de Marruecos | Documentos y Envío",
    metaDescription: "Cómo importar aceite de argán a granel de Marruecos: COA, FDS, certificado de origen, EUR.1, Incoterms EXW/FOB/CIF/DDP, envío exprés, aéreo o marítimo.",
    keywords: ["importar aceite de argan marruecos", "documentos exportacion argan", "codigo hs aceite de argan"],
    sections: [
      {
        title: "Documentos que debe pedir",
        paragraphs: [
          "En cada envío, pida factura comercial, lista de empaque, un certificado de análisis por lote, la ficha de datos de seguridad (FDS) y un certificado de origen. Los lotes ecológicos viajan con los documentos del certificador (para la UE, el certificado de inspección electrónico en TRACES).",
          "El aceite de argán suele clasificarse en la partida SA de otros aceites vegetales fijos (1515). Confirme el código arancelario nacional exacto con su agente de aduanas, ya que el uso cosmético o alimentario puede tratarse de forma distinta.",
        ],
      },
      {
        title: "Incoterms y acuerdos comerciales",
        paragraphs: [
          "EXW le da control total del transporte pero le deja los trámites de exportación. En FOB despachamos y cargamos; CIF añade flete y seguro hasta su puerto; DDP entrega en su puerta con aranceles pagados. Los nuevos importadores suelen preferir CIF o DDP al principio.",
          "Marruecos tiene acuerdos comerciales con la Unión Europea, el Reino Unido, Estados Unidos y varios países árabes. Con la prueba de origen adecuada —por ejemplo un certificado EUR.1 o una declaración de origen para la UE— las mercancías de origen marroquí pueden beneficiarse de aranceles reducidos o nulos.",
        ],
        quote: "Acuerde el Incoterm y la prueba de origen antes de la producción, no cuando la mercancía ya está en el puerto.",
      },
      {
        title: "Elegir el modo de envío",
        paragraphs: [
          "La mensajería exprés (FedEx, DHL) es ideal para muestras y pedidos pequeños de hasta unos pocos palés: puerta a puerta en pocos días laborables. El aéreo sirve para pedidos medianos urgentes. El marítimo (LCL para carga parcial, FCL para contenedor completo) ofrece el menor coste por litro para bidones e IBC, con tránsitos más largos.",
          "En cualquier caso, el aceite debe viajar en envases alimentarios sellados, paletizados y filmados, con números de lote que coincidan con el COA.",
        ],
      },
    ],
    pointsTitle: "Lista de importación",
    points: [
      { title: "Documentos comerciales", body: "Factura, lista de empaque, certificado de origen." },
      { title: "Documentos de calidad", body: "COA del lote, FDS, certificados ecológicos si aplica." },
      { title: "Prueba de origen", body: "EUR.1 o declaración de origen para aranceles preferentes." },
      { title: "Modo adecuado", body: "Exprés para muestras, aéreo por urgencia, marítimo por volumen." },
    ],
    faqTitle: "Importar aceite de argán — Preguntas",
    faq: [
      { question: "¿Necesito licencia de importación?", answer: "Depende del país y del uso (cosmético o alimentario). La mayoría de mercados no exigen licencia especial para aceite cosmético, pero confírmelo con su agente de aduanas." },
      { question: "¿Cuánto tarda el envío?", answer: "El exprés puerta a puerta suele tardar pocos días laborables. El marítimo tarda más según el puerto de destino." },
      { question: "¿Envían DDP a mi dirección?", answer: "Sí, a muchos destinos. Pida una cotización DDP con su dirección y cantidad." },
    ],
    ctaTitle: "Planifique su primera importación",
    ctaDescription: "Indique destino, cantidad e Incoterm. Preparamos la cotización y la documentación completa para aduanas.",
  },
  ar: {
    tag: "الاستيراد والشحن",
    cardTitle: "استيراد زيت الأركان من المغرب",
    cardSummary: "الوثائق، شروط Incoterms، طرق الشحن ونصائح جمركية لاستيراد زيت الأركان بالجملة إلى أوروبا وبريطانيا وأمريكا والخليج.",
    imageAlt: "منصات زيت الأركان تُحمل في شاحنة للتصدير من المغرب",
    h1: "استيراد زيت الأركان من المغرب: الوثائق وشروط الشحن والنقل",
    lede: "استيراد زيت الأركان سهل عندما تكون الوثائق صحيحة من البداية. يعرض هذا الدليل الوثائق المطلوبة، ويشرح شروط Incoterms، ويقارن الشحن السريع والجوي والبحري، ويبرز الاتفاقيات التي تخفض الرسوم.",
    metaTitle: "استيراد زيت الأركان من المغرب | الوثائق والشحن",
    metaDescription: "كيف تستورد زيت الأركان بالجملة من المغرب: شهادة التحليل، ورقة السلامة، شهادة المنشأ، EUR.1، شروط EXW/FOB/CIF/DDP، الشحن السريع أو الجوي أو البحري.",
    keywords: ["استيراد زيت الأركان من المغرب", "وثائق تصدير زيت الأركان", "شحن زيت الأركان"],
    sections: [
      {
        title: "الوثائق التي يجب طلبها",
        paragraphs: [
          "في كل شحنة، اطلب الفاتورة التجارية، قائمة التعبئة، شهادة تحليل لكل دفعة، ورقة بيانات السلامة وشهادة المنشأ. الدفعات العضوية تُرفق بوثائق جهة الاعتماد (للاتحاد الأوروبي، شهادة التفتيش الإلكترونية في نظام TRACES).",
          "يُصنف زيت الأركان عادة ضمن بند النظام المنسق للزيوت النباتية الثابتة الأخرى (1515). تأكد من الرمز الجمركي الوطني الدقيق مع وكيلك الجمركي، لأن الاستعمال التجميلي أو الغذائي قد يُعامل بشكل مختلف.",
        ],
      },
      {
        title: "شروط Incoterms والاتفاقيات التجارية",
        paragraphs: [
          "EXW يمنحك التحكم الكامل في النقل لكن يترك لك إجراءات التصدير. في FOB نقوم بالتخليص والتحميل؛ CIF يضيف الشحن والتأمين حتى ميناءك؛ DDP يوصل إلى بابك مع دفع الرسوم. المستوردون الجدد يفضلون غالباً CIF أو DDP في البداية.",
          "للمغرب اتفاقيات تجارية مع الاتحاد الأوروبي والمملكة المتحدة والولايات المتحدة وعدة دول عربية. مع إثبات المنشأ المناسب — مثل شهادة EUR.1 أو تصريح المنشأ للاتحاد الأوروبي — يمكن للبضائع المغربية الاستفادة من رسوم مخفضة أو معفاة.",
        ],
        quote: "اتفق على شرط الشحن وإثبات المنشأ قبل الإنتاج — لا عندما تكون البضاعة في الميناء.",
      },
      {
        title: "اختيار طريقة الشحن",
        paragraphs: [
          "الشحن السريع (FedEx و DHL) مثالي للعينات والطلبات الصغيرة حتى بضع منصات: من الباب إلى الباب في أيام عمل قليلة. الشحن الجوي مناسب للطلبات المتوسطة العاجلة. الشحن البحري (LCL للحمولة الجزئية و FCL للحاوية الكاملة) يعطي أقل تكلفة للتر للبراميل وحاويات IBC مع مدة أطول.",
          "في كل الحالات، يجب أن يُشحن الزيت في عبوات غذائية محكمة، على منصات ومغلفة، مع أرقام دفعات مطابقة لشهادة التحليل.",
        ],
      },
    ],
    pointsTitle: "قائمة التحقق للاستيراد",
    points: [
      { title: "الوثائق التجارية", body: "الفاتورة، قائمة التعبئة، شهادة المنشأ." },
      { title: "وثائق الجودة", body: "شهادة تحليل الدفعة، ورقة السلامة، الشهادات العضوية عند الحاجة." },
      { title: "إثبات المنشأ", body: "EUR.1 أو تصريح المنشأ للاستفادة من الرسوم التفضيلية." },
      { title: "الطريقة المناسبة", body: "سريع للعينات، جوي للاستعجال، بحري للكميات." },
    ],
    faqTitle: "استيراد زيت الأركان — أسئلة شائعة",
    faq: [
      { question: "هل أحتاج رخصة استيراد؟", answer: "تختلف القواعد حسب البلد والاستعمال (تجميلي أو غذائي). أغلب الأسواق لا تشترط رخصة خاصة للزيت التجميلي، لكن تحقق مع وكيلك الجمركي." },
      { question: "كم تستغرق مدة الشحن؟", answer: "الشحن السريع من الباب إلى الباب يستغرق عادة أيام عمل قليلة. الشحن البحري أطول حسب ميناء الوصول." },
      { question: "هل تشحنون بشرط DDP إلى عنواني؟", answer: "نعم، لعدد كبير من الوجهات. اطلب عرض DDP مع عنوانك والكمية." },
    ],
    ctaTitle: "خطط لأول عملية استيراد",
    ctaDescription: "أرسل لنا الوجهة والكمية وشرط الشحن المفضل. نجهز العرض والملف الكامل للجمارك.",
  },
};

/* -------------------------------------------------------------------------- */
/* 5. Organic certifications                                                   */
/* -------------------------------------------------------------------------- */
const organic: ExtraBlogPost = {
  en: {
    slug: "organic-argan-oil-certifications",
    category: "buy",
    tag: "Certifications",
    cardTitle: "ECOCERT, USDA Organic and COSMOS Explained",
    cardSummary:
      "What each organic certification for argan oil means, which markets require which logo, and how to verify a supplier's certificate.",
    image: `${IMG}/argan-kernels-hand-sorting-basket.webp`,
    imageAlt: "Hands sorting organic argan kernels in a traditional basket in Morocco",
    h1: "Organic Argan Oil Certifications: ECOCERT, USDA Organic and COSMOS Explained",
    lede: "“Organic” on an argan oil label is only as good as the certificate behind it. This guide explains the main certification schemes, which one fits your market, and how to check that a supplier's certificate really covers the oil you buy.",
    metaTitle: "Organic Argan Oil Certification | ECOCERT, USDA, COSMOS Guide",
    metaDescription:
      "Understand organic argan oil certifications: EU organic, USDA Organic (NOP), ECOCERT and COSMOS. Which market needs which, and how to verify a supplier's certificate.",
    keywords: [
      "organic argan oil wholesale",
      "ECOCERT argan oil",
      "USDA organic argan oil",
      "COSMOS certified argan oil",
      "certified organic argan oil supplier",
    ],
    sections: [
      {
        title: "Ingredient standards vs. cosmetic standards",
        paragraphs: [
          "Organic certification of the oil itself is done under agricultural organic regulations: the EU organic regulation for the European market and the USDA National Organic Program (NOP) for the United States. ECOCERT is one of the control bodies that inspects and certifies producers against these standards.",
          "COSMOS (COSMetic Organic Standard) is different: it certifies finished cosmetic products and cosmetic ingredients. If you want a COSMOS logo on your finished serum, your formula, your manufacturer and your raw materials must all fit the COSMOS rules.",
        ],
      },
      {
        title: "Which certificate for which market",
        paragraphs: [
          "Selling raw argan oil or a single-ingredient product in the EU with an organic claim: you need EU organic certification of the oil and, for imports, an electronic certificate of inspection. Selling in the USA with the USDA Organic seal: the oil must be certified to the NOP standard.",
          "Retailers in natural and clean beauty often ask for COSMOS or similar cosmetic standards for finished products. Decide early which logos you want on pack, because it determines which lot you should buy.",
        ],
        quote: "A certificate in the supplier's name is not enough — the product, the volume and the validity dates must match your order.",
      },
      {
        title: "How to verify a supplier's certificate",
        paragraphs: [
          "Ask for the current certificate and check: the company name, the product listed (argan oil, cosmetic or food), the standard (EU, NOP, COSMOS), and the validity dates. Most certifiers offer an online database where you can confirm the certificate is active.",
          "For each shipment, the organic status must also appear on the invoice and on the transaction documents. Keep these documents — your own certifier or customer may ask for them during an audit.",
        ],
      },
    ],
    pointsTitle: "Certification checklist",
    points: [
      { title: "Right standard", body: "EU organic for Europe, USDA NOP for the US, COSMOS for finished cosmetics." },
      { title: "Valid certificate", body: "Check the company, product and validity dates online." },
      { title: "Lot documents", body: "Organic status on the invoice and transaction certificate." },
      { title: "Only if needed", body: "Conventional oil is fine if you make no organic claim." },
    ],
    faqTitle: "Organic argan oil — FAQs",
    faq: [
      { question: "Is ECOCERT the same as organic?", answer: "ECOCERT is a certification body. It certifies products against standards such as EU organic, USDA NOP or COSMOS. Always check which standard is on the certificate." },
      { question: "Is organic argan oil better quality?", answer: "Organic certifies how the trees and kernels are managed and traced. Quality parameters like acidity and fatty acids are confirmed by the COA, for both organic and conventional oil." },
      { question: "Do you supply certified organic argan oil?", answer: "Yes, certified organic lots are available on request with their certificates and transaction documents." },
    ],
    ctaTitle: "Need certified organic argan oil?",
    ctaDescription: "Tell us which standard your market requires. We confirm availability, documents and pricing for certified lots.",
  },
  fr: {
    tag: "Certifications",
    cardTitle: "ECOCERT, USDA Organic et COSMOS Expliqués",
    cardSummary: "Ce que signifie chaque certification bio de l'huile d'argan, quel marché exige quel logo, et comment vérifier le certificat d'un fournisseur.",
    imageAlt: "Mains triant des amandons d'argan bio dans un panier traditionnel au Maroc",
    h1: "Certifications de l'Huile d'Argan Bio : ECOCERT, USDA Organic et COSMOS",
    lede: "La mention « bio » ne vaut que par le certificat qui la soutient. Ce guide explique les principaux référentiels, celui qui convient à votre marché et comment vérifier qu'un certificat couvre réellement l'huile achetée.",
    metaTitle: "Certification Huile d'Argan Bio | ECOCERT, USDA, COSMOS",
    metaDescription: "Comprendre les certifications de l'huile d'argan bio : bio UE, USDA Organic (NOP), ECOCERT et COSMOS. Quel marché exige quoi et comment vérifier un certificat.",
    keywords: ["huile argan bio gros", "ecocert huile argan", "usda organic huile argan", "huile argan cosmos"],
    sections: [
      {
        title: "Référentiels ingrédients et référentiels cosmétiques",
        paragraphs: [
          "La certification bio de l'huile relève des règlements de l'agriculture biologique : le règlement bio de l'UE pour l'Europe et le National Organic Program (NOP) de l'USDA pour les États-Unis. ECOCERT est l'un des organismes qui contrôlent et certifient les producteurs selon ces référentiels.",
          "COSMOS (COSMetic Organic Standard) est différent : il certifie les produits cosmétiques finis et les ingrédients cosmétiques. Pour un logo COSMOS sur votre sérum, la formule, le fabricant et les matières premières doivent respecter ses règles.",
        ],
      },
      {
        title: "Quel certificat pour quel marché",
        paragraphs: [
          "Vendre de l'huile brute ou un produit mono-ingrédient avec allégation bio dans l'UE : il faut la certification bio UE de l'huile et, à l'import, un certificat d'inspection électronique. Vendre aux USA avec le label USDA Organic : l'huile doit être certifiée selon le NOP.",
          "Les distributeurs naturels et clean beauty demandent souvent COSMOS ou un référentiel cosmétique équivalent pour les produits finis. Décidez tôt des logos voulus, car cela détermine le lot à acheter.",
        ],
        quote: "Un certificat au nom du fournisseur ne suffit pas : produit, volume et dates de validité doivent correspondre à votre commande.",
      },
      {
        title: "Vérifier le certificat d'un fournisseur",
        paragraphs: [
          "Demandez le certificat en cours et vérifiez : la raison sociale, le produit (huile d'argan cosmétique ou alimentaire), le référentiel (UE, NOP, COSMOS) et les dates de validité. La plupart des certificateurs proposent une base de données en ligne.",
          "Pour chaque envoi, le statut bio doit aussi figurer sur la facture et les documents de transaction. Conservez-les : votre certificateur ou votre client peut les demander lors d'un audit.",
        ],
      },
    ],
    pointsTitle: "Check-list certification",
    points: [
      { title: "Bon référentiel", body: "Bio UE pour l'Europe, USDA NOP pour les USA, COSMOS pour les cosmétiques finis." },
      { title: "Certificat valide", body: "Vérifiez société, produit et dates en ligne." },
      { title: "Documents de lot", body: "Statut bio sur facture et certificat de transaction." },
      { title: "Seulement si utile", body: "L'huile conventionnelle suffit sans allégation bio." },
    ],
    faqTitle: "Huile d'argan bio — FAQ",
    faq: [
      { question: "ECOCERT signifie-t-il bio ?", answer: "ECOCERT est un organisme certificateur. Il certifie selon des référentiels comme le bio UE, l'USDA NOP ou COSMOS. Vérifiez toujours le référentiel indiqué." },
      { question: "L'huile bio est-elle de meilleure qualité ?", answer: "Le bio certifie la gestion et la traçabilité des arbres et amandons. Les paramètres de qualité (acidité, acides gras) sont confirmés par le COA, bio ou non." },
      { question: "Fournissez-vous de l'huile d'argan certifiée bio ?", answer: "Oui, des lots certifiés bio sont disponibles sur demande avec certificats et documents de transaction." },
    ],
    ctaTitle: "Besoin d'huile d'argan certifiée bio ?",
    ctaDescription: "Indiquez le référentiel exigé par votre marché. Nous confirmons disponibilité, documents et prix des lots certifiés.",
  },
  es: {
    tag: "Certificaciones",
    cardTitle: "ECOCERT, USDA Organic y COSMOS Explicados",
    cardSummary: "Qué significa cada certificación ecológica del aceite de argán, qué mercado exige cada sello y cómo verificar el certificado de un proveedor.",
    imageAlt: "Manos seleccionando almendras de argán ecológicas en una cesta tradicional en Marruecos",
    h1: "Certificaciones del Aceite de Argán Ecológico: ECOCERT, USDA Organic y COSMOS",
    lede: "«Ecológico» en una etiqueta solo vale lo que el certificado que lo respalda. Esta guía explica los principales esquemas, cuál encaja con su mercado y cómo comprobar que el certificado cubre realmente el aceite que compra.",
    metaTitle: "Certificación Aceite de Argán Ecológico | ECOCERT, USDA, COSMOS",
    metaDescription: "Entienda las certificaciones del aceite de argán ecológico: ecológico UE, USDA Organic (NOP), ECOCERT y COSMOS. Qué exige cada mercado y cómo verificar un certificado.",
    keywords: ["aceite de argan ecologico por mayor", "ecocert aceite de argan", "usda organic aceite de argan", "cosmos aceite de argan"],
    sections: [
      {
        title: "Normas de ingrediente vs. normas cosméticas",
        paragraphs: [
          "La certificación ecológica del aceite se rige por los reglamentos de agricultura ecológica: el reglamento ecológico de la UE para Europa y el National Organic Program (NOP) del USDA para Estados Unidos. ECOCERT es uno de los organismos que inspecciona y certifica a los productores según estas normas.",
          "COSMOS (COSMetic Organic Standard) es distinto: certifica productos cosméticos terminados e ingredientes cosméticos. Para llevar el sello COSMOS en su sérum, la fórmula, el fabricante y las materias primas deben cumplir sus reglas.",
        ],
      },
      {
        title: "Qué certificado para qué mercado",
        paragraphs: [
          "Vender aceite puro o un producto de un solo ingrediente como ecológico en la UE requiere la certificación ecológica UE del aceite y, al importar, un certificado de inspección electrónico. Vender en EE. UU. con el sello USDA Organic exige que el aceite esté certificado según el NOP.",
          "Los minoristas de cosmética natural suelen pedir COSMOS o normas equivalentes para producto terminado. Decida pronto qué sellos quiere en el envase, porque eso define qué lote debe comprar.",
        ],
        quote: "Un certificado a nombre del proveedor no basta: producto, volumen y fechas de validez deben coincidir con su pedido.",
      },
      {
        title: "Cómo verificar el certificado de un proveedor",
        paragraphs: [
          "Pida el certificado vigente y compruebe: razón social, producto (aceite de argán cosmético o alimentario), norma (UE, NOP, COSMOS) y fechas de validez. La mayoría de certificadores tienen una base de datos en línea.",
          "En cada envío, el estado ecológico debe figurar también en la factura y en los documentos de transacción. Guárdelos: su certificador o cliente puede pedirlos en una auditoría.",
        ],
      },
    ],
    pointsTitle: "Lista de certificación",
    points: [
      { title: "Norma correcta", body: "Ecológico UE para Europa, USDA NOP para EE. UU., COSMOS para cosmética terminada." },
      { title: "Certificado vigente", body: "Verifique empresa, producto y fechas en línea." },
      { title: "Documentos del lote", body: "Estado ecológico en factura y certificado de transacción." },
      { title: "Solo si hace falta", body: "El aceite convencional sirve si no declara ecológico." },
    ],
    faqTitle: "Aceite de argán ecológico — Preguntas",
    faq: [
      { question: "¿ECOCERT significa ecológico?", answer: "ECOCERT es un organismo certificador. Certifica según normas como ecológico UE, USDA NOP o COSMOS. Compruebe siempre la norma del certificado." },
      { question: "¿El aceite ecológico es de mejor calidad?", answer: "Lo ecológico certifica el manejo y la trazabilidad de árboles y almendras. La calidad (acidez, ácidos grasos) la confirma el COA, sea ecológico o no." },
      { question: "¿Suministran aceite de argán ecológico certificado?", answer: "Sí, hay lotes ecológicos certificados bajo pedido con sus certificados y documentos de transacción." },
    ],
    ctaTitle: "¿Necesita aceite de argán ecológico certificado?",
    ctaDescription: "Indique qué norma exige su mercado. Confirmamos disponibilidad, documentos y precios de los lotes certificados.",
  },
  ar: {
    tag: "الشهادات",
    cardTitle: "شرح شهادات ECOCERT و USDA و COSMOS",
    cardSummary: "ماذا تعني كل شهادة عضوية لزيت الأركان، وأي سوق يتطلب أي شعار، وكيف تتحقق من شهادة المورد.",
    imageAlt: "أيادٍ تفرز لوز الأركان العضوي في سلة تقليدية بالمغرب",
    h1: "شهادات زيت الأركان العضوي: شرح ECOCERT و USDA Organic و COSMOS",
    lede: "كلمة «عضوي» على الملصق لا قيمة لها دون شهادة تدعمها. يشرح هذا الدليل أهم أنظمة الاعتماد، وأيها يناسب سوقك، وكيف تتحقق أن الشهادة تغطي فعلاً الزيت الذي تشتريه.",
    metaTitle: "شهادات زيت الأركان العضوي | دليل ECOCERT و USDA و COSMOS",
    metaDescription: "فهم شهادات زيت الأركان العضوي: العضوي الأوروبي، USDA Organic، ECOCERT و COSMOS. أي سوق يتطلب ماذا وكيف تتحقق من الشهادة.",
    keywords: ["زيت الأركان العضوي بالجملة", "زيت الأركان ECOCERT", "زيت الأركان USDA العضوي"],
    sections: [
      {
        title: "معايير المكونات مقابل معايير مستحضرات التجميل",
        paragraphs: [
          "تتم الشهادة العضوية للزيت نفسه وفق قوانين الزراعة العضوية: اللائحة العضوية الأوروبية للسوق الأوروبي وبرنامج USDA العضوي (NOP) للولايات المتحدة. ECOCERT هي إحدى الهيئات التي تفتش وتعتمد المنتجين وفق هذه المعايير.",
          "أما COSMOS فمختلف: يعتمد منتجات التجميل النهائية ومكوناتها. إذا أردت شعار COSMOS على السيروم الخاص بك، يجب أن تحترم التركيبة والمصنع والمواد الخام قواعده.",
        ],
      },
      {
        title: "أي شهادة لأي سوق",
        paragraphs: [
          "لبيع الزيت الخام أو منتج بمكون واحد بادعاء عضوي في أوروبا: تحتاج الشهادة العضوية الأوروبية للزيت، وعند الاستيراد شهادة تفتيش إلكترونية. للبيع في أمريكا بشعار USDA Organic: يجب أن يكون الزيت معتمداً وفق NOP.",
          "متاجر التجميل الطبيعي تطلب غالباً COSMOS أو معايير مماثلة للمنتجات النهائية. حدد مبكراً الشعارات التي تريدها لأنها تحدد الدفعة التي يجب شراؤها.",
        ],
        quote: "شهادة باسم المورد لا تكفي — يجب أن يطابق المنتج والكمية وتواريخ الصلاحية طلبيتك.",
      },
      {
        title: "كيف تتحقق من شهادة المورد",
        paragraphs: [
          "اطلب الشهادة السارية وتحقق من: اسم الشركة، المنتج (زيت أركان تجميلي أو غذائي)، المعيار (أوروبي، NOP، COSMOS) وتواريخ الصلاحية. أغلب جهات الاعتماد توفر قاعدة بيانات على الإنترنت.",
          "في كل شحنة، يجب أن تظهر الصفة العضوية على الفاتورة ووثائق المعاملة. احتفظ بها لأن جهة اعتمادك أو زبونك قد يطلبها أثناء التدقيق.",
        ],
      },
    ],
    pointsTitle: "قائمة التحقق من الشهادات",
    points: [
      { title: "المعيار الصحيح", body: "العضوي الأوروبي لأوروبا، USDA NOP لأمريكا، COSMOS لمستحضرات التجميل النهائية." },
      { title: "شهادة سارية", body: "تحقق من الشركة والمنتج والتواريخ على الإنترنت." },
      { title: "وثائق الدفعة", body: "الصفة العضوية على الفاتورة وشهادة المعاملة." },
      { title: "فقط عند الحاجة", body: "الزيت العادي كافٍ إذا لم يكن هناك ادعاء عضوي." },
    ],
    faqTitle: "زيت الأركان العضوي — أسئلة شائعة",
    faq: [
      { question: "هل ECOCERT تعني عضوي؟", answer: "ECOCERT هيئة اعتماد تمنح الشهادات وفق معايير مثل العضوي الأوروبي أو USDA NOP أو COSMOS. تحقق دائماً من المعيار المذكور." },
      { question: "هل الزيت العضوي أعلى جودة؟", answer: "العضوي يشهد على طريقة تسيير الأشجار وتتبع اللوز. معايير الجودة مثل الحموضة والأحماض الدهنية تؤكدها شهادة التحليل، عضوياً كان أم لا." },
      { question: "هل توفرون زيت أركان عضوي معتمد؟", answer: "نعم، الدفعات العضوية المعتمدة متوفرة عند الطلب مع شهاداتها ووثائق المعاملة." },
    ],
    ctaTitle: "تحتاج زيت أركان عضوي معتمد؟",
    ctaDescription: "أخبرنا بالمعيار الذي يتطلبه سوقك. نؤكد التوفر والوثائق والأسعار للدفعات المعتمدة.",
  },
};

/* -------------------------------------------------------------------------- */
/* 6. Argan vs other oils                                                      */
/* -------------------------------------------------------------------------- */
const comparison: ExtraBlogPost = {
  en: {
    slug: "argan-oil-vs-jojoba-rosehip-prickly-pear",
    category: "use",
    tag: "Formulation",
    cardTitle: "Argan vs Jojoba, Rosehip and Prickly Pear",
    cardSummary:
      "How argan oil compares with jojoba, rosehip and prickly pear seed oil on texture, stability, skin feel and cost — and when to blend them.",
    image: `${IMG}/argan-oil-dropper-bottles-bulk-batch.webp`,
    imageAlt: "Rows of amber dropper bottles filled with argan oil for face oil formulations",
    h1: "Argan Oil vs Jojoba, Rosehip and Prickly Pear Seed Oil: Which for Your Formula?",
    lede: "Brands rarely choose one oil in isolation. This comparison explains how argan oil differs from three popular facial oils — in composition, oxidative stability, skin feel and price — so you can pick the right hero oil or build a smart blend.",
    metaTitle: "Argan vs Jojoba vs Rosehip vs Prickly Pear Oil | Formulator Guide",
    metaDescription:
      "Compare argan oil with jojoba, rosehip and prickly pear seed oil: fatty acids, stability, texture, skin types and cost. Which oil to choose for face, hair and body products.",
    keywords: [
      "argan oil vs jojoba oil",
      "argan oil vs rosehip oil",
      "argan oil vs prickly pear seed oil",
      "best carrier oil for face",
      "argan oil formulation",
    ],
    sections: [
      {
        title: "Argan oil: the balanced all-rounder",
        paragraphs: [
          "Argan oil combines oleic and linoleic acids in roughly balanced amounts, with a high natural vitamin E content. That gives a medium, non-greasy texture and good oxidative stability for a natural oil, which is why it works in face, hair, beard and body products alike.",
          "For brands, argan also carries a strong origin story — Morocco, the argan forest, women's cooperatives — that customers recognise and value.",
        ],
      },
      {
        title: "How the other oils compare",
        paragraphs: [
          "Jojoba is technically a liquid wax (wax esters), not a triglyceride oil. It is very stable and light, and it is often used to extend shelf life or lighten a blend. It is less nourishing on very dry hair than argan.",
          "Rosehip seed oil is rich in polyunsaturated linoleic and alpha-linolenic acids. It is loved in “repair” and anti-mark serums, but it oxidises faster, so it needs antioxidants, dark packaging and careful storage.",
          "Prickly pear seed oil is very high in linoleic acid and rich in vitamin E. Its yield per kilo of fruit is extremely low, which makes it one of the most expensive cosmetic oils — usually positioned as a luxury anti-ageing ingredient or blended with argan.",
        ],
        quote: "Argan is the base that makes a blend stable and pleasant; rosehip and prickly pear add the premium story.",
      },
      {
        title: "Smart blends for brands",
        paragraphs: [
          "Face oil: argan as the base with a smaller share of prickly pear or rosehip for a premium positioning. Hair oil: argan with a little jojoba for a lighter finish. Beard oil: argan with jojoba for absorption and shine.",
          "Whatever the blend, keep the INCI list honest and order a stability test of the finished product. Our cosmetic argan oil is available in bulk and as a private label single-ingredient oil to anchor your range.",
        ],
      },
    ],
    pointsTitle: "Quick comparison",
    points: [
      { title: "Argan", body: "Balanced oleic/linoleic, vitamin E, medium texture, versatile." },
      { title: "Jojoba", body: "Liquid wax, very stable, light, good for blends." },
      { title: "Rosehip", body: "Rich in polyunsaturated acids, popular in serums, oxidises faster." },
      { title: "Prickly pear", body: "Very high linoleic, very low yield, luxury price." },
    ],
    faqTitle: "Choosing cosmetic oils — FAQs",
    faq: [
      { question: "Which oil is best for oily skin?", answer: "Lighter, linoleic-rich oils such as prickly pear or rosehip, or jojoba, are often chosen for oily skin. Argan suits most skin types in small doses." },
      { question: "Can I blend argan with prickly pear seed oil?", answer: "Yes. It is a classic premium blend: argan brings stability and skin feel, prickly pear adds a luxury positioning." },
      { question: "Do you supply blends?", answer: "We supply pure cosmetic argan oil in bulk and private label. Ask our team about blends and other Moroccan oils for your range." },
    ],
    ctaTitle: "Build your oil range on argan",
    ctaDescription: "Request a sample of cosmetic argan oil and a quote for bulk or private label bottles.",
  },
  fr: {
    tag: "Formulation",
    cardTitle: "Argan vs Jojoba, Rose Musquée et Figue de Barbarie",
    cardSummary: "Comparaison de l'huile d'argan avec le jojoba, la rose musquée et la figue de Barbarie : texture, stabilité, toucher, coût — et quand les mélanger.",
    imageAlt: "Rangées de flacons compte-gouttes ambrés remplis d'huile d'argan pour huiles visage",
    h1: "Huile d'Argan vs Jojoba, Rose Musquée et Figue de Barbarie : Laquelle pour Votre Formule ?",
    lede: "Les marques choisissent rarement une huile isolée. Cette comparaison explique ce qui distingue l'argan de trois huiles visage populaires — composition, stabilité à l'oxydation, toucher et prix — pour choisir l'huile phare ou construire un mélange intelligent.",
    metaTitle: "Argan vs Jojoba vs Rose Musquée vs Figue de Barbarie | Guide",
    metaDescription: "Comparez l'huile d'argan au jojoba, à la rose musquée et à la figue de Barbarie : acides gras, stabilité, texture, types de peau et coût.",
    keywords: ["huile argan vs jojoba", "huile argan vs rose musquee", "huile argan vs figue de barbarie", "meilleure huile visage"],
    sections: [
      {
        title: "L'huile d'argan : l'équilibre polyvalent",
        paragraphs: [
          "L'huile d'argan associe acides oléique et linoléique en proportions assez équilibrées, avec une forte teneur naturelle en vitamine E. Elle offre une texture moyenne, non grasse, et une bonne stabilité pour une huile naturelle, d'où son usage pour le visage, les cheveux, la barbe et le corps.",
          "Pour les marques, l'argan porte aussi une histoire d'origine forte — le Maroc, la forêt d'arganiers, les coopératives féminines — que les clients reconnaissent.",
        ],
      },
      {
        title: "Comparaison avec les autres huiles",
        paragraphs: [
          "Le jojoba est en réalité une cire liquide (esters de cire), pas une huile triglycéride. Très stable et légère, elle sert souvent à prolonger la conservation ou alléger un mélange. Elle nourrit moins les cheveux très secs que l'argan.",
          "L'huile de rose musquée est riche en acides polyinsaturés linoléique et alpha-linolénique. Appréciée dans les sérums « réparateurs », elle s'oxyde plus vite et demande antioxydants, emballage sombre et bon stockage.",
          "L'huile de pépins de figue de Barbarie est très riche en acide linoléique et en vitamine E. Son rendement par kilo de fruit est extrêmement faible, ce qui en fait l'une des huiles cosmétiques les plus chères — positionnée en anti-âge de luxe ou mélangée à l'argan.",
        ],
        quote: "L'argan est la base qui rend un mélange stable et agréable ; la rose musquée et la figue de Barbarie apportent l'histoire premium.",
      },
      {
        title: "Des mélanges intelligents pour les marques",
        paragraphs: [
          "Huile visage : argan en base avec une part de figue de Barbarie ou de rose musquée pour un positionnement premium. Huile cheveux : argan et un peu de jojoba pour un fini plus léger. Huile à barbe : argan et jojoba pour la pénétration et la brillance.",
          "Quel que soit le mélange, gardez une liste INCI honnête et faites tester la stabilité du produit fini. Notre huile d'argan cosmétique est disponible en vrac et en marque blanche mono-ingrédient pour ancrer votre gamme.",
        ],
      },
    ],
    pointsTitle: "Comparaison rapide",
    points: [
      { title: "Argan", body: "Oléique/linoléique équilibrés, vitamine E, texture moyenne, polyvalente." },
      { title: "Jojoba", body: "Cire liquide, très stable, légère, idéale en mélange." },
      { title: "Rose musquée", body: "Riche en acides polyinsaturés, prisée en sérum, s'oxyde plus vite." },
      { title: "Figue de Barbarie", body: "Très riche en linoléique, rendement très faible, prix de luxe." },
    ],
    faqTitle: "Choisir ses huiles cosmétiques — FAQ",
    faq: [
      { question: "Quelle huile pour peau grasse ?", answer: "Les huiles légères riches en linoléique (figue de Barbarie, rose musquée) ou le jojoba sont souvent choisis. L'argan convient à la plupart des peaux à petite dose." },
      { question: "Peut-on mélanger argan et figue de Barbarie ?", answer: "Oui, c'est un mélange premium classique : l'argan apporte stabilité et toucher, la figue de Barbarie le positionnement luxe." },
      { question: "Proposez-vous des mélanges ?", answer: "Nous fournissons de l'huile d'argan cosmétique pure en vrac et en marque blanche. Interrogez notre équipe sur les mélanges et autres huiles marocaines." },
    ],
    ctaTitle: "Construisez votre gamme autour de l'argan",
    ctaDescription: "Demandez un échantillon d'huile d'argan cosmétique et un devis en vrac ou en flacons marque blanche.",
  },
  es: {
    tag: "Formulación",
    cardTitle: "Argán vs Jojoba, Rosa Mosqueta e Higo Chumbo",
    cardSummary: "Cómo se compara el aceite de argán con jojoba, rosa mosqueta y semilla de higo chumbo en textura, estabilidad, tacto y coste, y cuándo mezclarlos.",
    imageAlt: "Filas de frascos cuentagotas ámbar con aceite de argán para aceites faciales",
    h1: "Aceite de Argán vs Jojoba, Rosa Mosqueta e Higo Chumbo: ¿Cuál para su Fórmula?",
    lede: "Las marcas rara vez eligen un aceite aislado. Esta comparación explica en qué se diferencia el argán de tres aceites faciales populares —composición, estabilidad oxidativa, tacto y precio— para elegir el aceite estrella o crear una mezcla inteligente.",
    metaTitle: "Argán vs Jojoba vs Rosa Mosqueta vs Higo Chumbo | Guía",
    metaDescription: "Compare el aceite de argán con jojoba, rosa mosqueta y semilla de higo chumbo: ácidos grasos, estabilidad, textura, tipos de piel y coste.",
    keywords: ["aceite de argan vs jojoba", "aceite de argan vs rosa mosqueta", "aceite de argan vs higo chumbo"],
    sections: [
      {
        title: "Aceite de argán: el equilibrado y versátil",
        paragraphs: [
          "El aceite de argán combina ácidos oleico y linoleico en proporciones bastante equilibradas, con alto contenido natural de vitamina E. Ofrece una textura media, no grasa, y buena estabilidad para un aceite natural, por eso funciona en rostro, cabello, barba y cuerpo.",
          "Para las marcas, el argán aporta además una historia de origen potente —Marruecos, el bosque de argán, las cooperativas de mujeres— que el cliente reconoce y valora.",
        ],
      },
      {
        title: "Cómo se comparan los demás aceites",
        paragraphs: [
          "El jojoba es técnicamente una cera líquida (ésteres de cera), no un aceite de triglicéridos. Es muy estable y ligero, y se usa para alargar la vida útil o aligerar mezclas. Nutre menos que el argán en cabello muy seco.",
          "El aceite de rosa mosqueta es rico en ácidos poliinsaturados linoleico y alfa-linolénico. Muy apreciado en sérums «reparadores», se oxida antes y requiere antioxidantes, envase oscuro y buen almacenamiento.",
          "El aceite de semilla de higo chumbo es muy rico en ácido linoleico y vitamina E. Su rendimiento por kilo de fruto es muy bajo, lo que lo convierte en uno de los aceites cosméticos más caros, posicionado como antiedad de lujo o mezclado con argán.",
        ],
        quote: "El argán es la base que hace una mezcla estable y agradable; la rosa mosqueta y el higo chumbo aportan la historia premium.",
      },
      {
        title: "Mezclas inteligentes para marcas",
        paragraphs: [
          "Aceite facial: argán como base con una parte de higo chumbo o rosa mosqueta para un posicionamiento premium. Aceite capilar: argán con algo de jojoba para un acabado más ligero. Aceite de barba: argán y jojoba para absorción y brillo.",
          "Sea cual sea la mezcla, mantenga una lista INCI honesta y haga pruebas de estabilidad del producto terminado. Nuestro aceite de argán cosmético está disponible a granel y en marca blanca para anclar su gama.",
        ],
      },
    ],
    pointsTitle: "Comparación rápida",
    points: [
      { title: "Argán", body: "Oleico/linoleico equilibrados, vitamina E, textura media, versátil." },
      { title: "Jojoba", body: "Cera líquida, muy estable, ligera, ideal para mezclas." },
      { title: "Rosa mosqueta", body: "Rica en poliinsaturados, popular en sérums, se oxida antes." },
      { title: "Higo chumbo", body: "Muy alto en linoleico, rendimiento muy bajo, precio de lujo." },
    ],
    faqTitle: "Elegir aceites cosméticos — Preguntas",
    faq: [
      { question: "¿Qué aceite es mejor para piel grasa?", answer: "Suelen elegirse aceites ligeros ricos en linoleico (higo chumbo, rosa mosqueta) o jojoba. El argán va bien a la mayoría de pieles en dosis pequeñas." },
      { question: "¿Puedo mezclar argán con higo chumbo?", answer: "Sí. Es una mezcla premium clásica: el argán aporta estabilidad y tacto, el higo chumbo el posicionamiento de lujo." },
      { question: "¿Suministran mezclas?", answer: "Suministramos aceite de argán cosmético puro a granel y en marca blanca. Consulte a nuestro equipo sobre mezclas y otros aceites marroquíes." },
    ],
    ctaTitle: "Construya su gama sobre el argán",
    ctaDescription: "Pida una muestra de aceite de argán cosmético y una cotización a granel o en frascos de marca blanca.",
  },
  ar: {
    tag: "التركيب",
    cardTitle: "الأركان مقابل الجوجوبا وثمر الورد والتين الشوكي",
    cardSummary: "مقارنة زيت الأركان بزيت الجوجوبا وثمر الورد وبذور التين الشوكي من حيث القوام والثبات والملمس والتكلفة، ومتى تخلطها.",
    imageAlt: "صفوف من قنينات القطارة الكهرمانية المعبأة بزيت الأركان لزيوت الوجه",
    h1: "زيت الأركان مقابل الجوجوبا وثمر الورد وبذور التين الشوكي: أيها لتركيبتك؟",
    lede: "نادراً ما تختار العلامات زيتاً واحداً بمعزل عن غيره. تشرح هذه المقارنة الفرق بين الأركان وثلاثة زيوت وجه شائعة — التركيب، الثبات ضد الأكسدة، الملمس والسعر — لتختار الزيت الرئيسي أو تبني خليطاً ذكياً.",
    metaTitle: "الأركان مقابل الجوجوبا وثمر الورد والتين الشوكي | دليل",
    metaDescription: "قارن زيت الأركان بالجوجوبا وثمر الورد وبذور التين الشوكي: الأحماض الدهنية، الثبات، القوام، أنواع البشرة والتكلفة.",
    keywords: ["زيت الأركان مقابل الجوجوبا", "زيت الأركان أو زيت التين الشوكي", "أفضل زيت للوجه"],
    sections: [
      {
        title: "زيت الأركان: المتوازن متعدد الاستعمالات",
        paragraphs: [
          "يجمع زيت الأركان بين حمضي الأوليك واللينوليك بنسب متوازنة تقريباً، مع نسبة طبيعية عالية من فيتامين E. يمنح ذلك قواماً متوسطاً غير دهني وثباتاً جيداً لزيت طبيعي، ولهذا يصلح للوجه والشعر واللحية والجسم.",
          "بالنسبة للعلامات، يحمل الأركان قصة منشأ قوية — المغرب، غابة الأركان، التعاونيات النسائية — يعرفها الزبائن ويقدرونها.",
        ],
      },
      {
        title: "كيف تقارن الزيوت الأخرى",
        paragraphs: [
          "الجوجوبا تقنياً شمع سائل (إسترات شمعية) وليس زيتاً ثلاثي الغليسريد. ثابت جداً وخفيف، ويُستعمل لإطالة الصلاحية أو تخفيف الخليط. يغذي الشعر الجاف جداً أقل من الأركان.",
          "زيت ثمر الورد غني بالأحماض المتعددة غير المشبعة اللينوليك وألفا لينولينيك. محبوب في سيرومات «الإصلاح»، لكنه يتأكسد أسرع ويحتاج مضادات أكسدة وتعبئة داكنة وتخزيناً جيداً.",
          "زيت بذور التين الشوكي غني جداً بحمض اللينوليك وفيتامين E. مردوده لكل كيلوغرام من الثمار ضعيف جداً، مما يجعله من أغلى الزيوت التجميلية — يُسوَّق كمكون فاخر لمكافحة الشيخوخة أو يُخلط مع الأركان.",
        ],
        quote: "الأركان هو القاعدة التي تجعل الخليط ثابتاً ولطيفاً؛ ثمر الورد والتين الشوكي يضيفان القصة الفاخرة.",
      },
      {
        title: "خلطات ذكية للعلامات",
        paragraphs: [
          "زيت الوجه: الأركان كقاعدة مع نسبة من التين الشوكي أو ثمر الورد لتموضع فاخر. زيت الشعر: الأركان مع قليل من الجوجوبا للمسة أخف. زيت اللحية: الأركان والجوجوبا للامتصاص واللمعان.",
          "مهما كان الخليط، حافظ على قائمة INCI صادقة واختبر ثبات المنتج النهائي. زيت الأركان التجميلي لدينا متوفر بالجملة وبالعلامة الخاصة كمكون واحد ليكون أساس تشكيلتك.",
        ],
      },
    ],
    pointsTitle: "مقارنة سريعة",
    points: [
      { title: "الأركان", body: "أوليك/لينوليك متوازن، فيتامين E، قوام متوسط، متعدد الاستعمال." },
      { title: "الجوجوبا", body: "شمع سائل، ثابت جداً، خفيف، مثالي للخلط." },
      { title: "ثمر الورد", body: "غني بالأحماض المتعددة غير المشبعة، شائع في السيروم، يتأكسد أسرع." },
      { title: "التين الشوكي", body: "لينوليك مرتفع جداً، مردود ضعيف جداً، سعر فاخر." },
    ],
    faqTitle: "اختيار الزيوت التجميلية — أسئلة شائعة",
    faq: [
      { question: "أي زيت أفضل للبشرة الدهنية؟", answer: "غالباً تُختار الزيوت الخفيفة الغنية باللينوليك (التين الشوكي، ثمر الورد) أو الجوجوبا. الأركان يناسب أغلب البشرات بكميات صغيرة." },
      { question: "هل يمكن خلط الأركان مع زيت التين الشوكي؟", answer: "نعم، إنه خليط فاخر كلاسيكي: الأركان يمنح الثبات والملمس، والتين الشوكي يضيف التموضع الفاخر." },
      { question: "هل توفرون خلطات؟", answer: "نوفر زيت الأركان التجميلي النقي بالجملة وبالعلامة الخاصة. اسأل فريقنا عن الخلطات والزيوت المغربية الأخرى." },
    ],
    ctaTitle: "ابنِ تشكيلتك على الأركان",
    ctaDescription: "اطلب عينة من زيت الأركان التجميلي وعرض سعر بالجملة أو بقنينات العلامة الخاصة.",
  },
};

export const EXTRA_BLOG_POSTS: ExtraBlogPost[] = [
  priceGuide,
  labTests,
  privateLabel,
  importGuide,
  organic,
  comparison,
];
