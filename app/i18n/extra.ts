import type { Locale } from "./config";

/**
 * Extra SEO / GEO content blocks (hero v2, factory gallery, packaging formats,
 * technical specifications, quick answers). Kept separate from the main
 * dictionaries so it can be maintained in one place for all locales.
 */

export type ExtraCopy = {
  hero: {
    eyebrow: string;
    h1Lead: string;
    h1Accent: string;
    lede: string;
    chips: string[];
    primaryCta: string;
    secondaryCta: string;
    whatsappCta: string;
    floatTop: { title: string; body: string };
    floatBottom: { title: string; body: string };
    stats: { value: string; label: string }[];
    imageAlts: [string, string, string];
  };
  gallery: {
    eyebrow: string;
    h2: string;
    lede: string;
    items: { title: string; body: string; alt: string }[];
  };
  packaging: {
    eyebrow: string;
    h2: string;
    lede: string;
    useLabel: string;
    items: { size: string; title: string; body: string; use: string; alt: string }[];
    note: string;
  };
  specs: {
    eyebrow: string;
    h2: string;
    lede: string;
    colParam: string;
    colValue: string;
    rows: [string, string][];
    note: string;
    compareH3: string;
    compareHeaders: [string, string, string];
    compareRows: [string, string, string][];
  };
  faq: {
    eyebrow: string;
    h2: string;
    lede: string;
    items: { q: string; a: string }[];
    moreCta: string;
  };
};

const en: ExtraCopy = {
  hero: {
    eyebrow: "Argan oil wholesale supplier • Agadir, Morocco",
    h1Lead: "Moroccan Argan Oil Wholesale",
    h1Accent: "Bulk & Private Label, Factory-Direct",
    lede: "100% pure, cold-pressed argan oil pressed in our own facility in the Souss-Massa region — the only place on earth where the argan tree grows. Cosmetic and culinary grades from 30 ml dropper bottles to 1,000 L IBC totes, with a COA on every batch and ECOCERT / USDA Organic lots on request.",
    chips: ["Cold-pressed & unrefined", "ECOCERT & USDA Organic", "COA + SDS every batch", "MOQ from 5 L", "Ships worldwide"],
    primaryCta: "Get a wholesale quote",
    secondaryCta: "See packaging formats",
    whatsappCta: "WhatsApp export desk",
    floatTop: { title: "Pressed in Agadir", body: "Own cold-press & filling line" },
    floatBottom: { title: "COA on every lot", body: "Acidity, peroxide, fatty acids" },
    stats: [
      { value: "30 ml → 1,000 L", label: "Packaging range" },
      { value: "5 L", label: "Minimum order" },
      { value: "100%", label: "Pure, no dilution" },
      { value: "EXW · FOB · CIF · DDP", label: "Incoterms" },
    ],
    imageAlts: [
      "Hundreds of amber dropper bottles filled with pure Moroccan argan oil ready for wholesale",
      "1000 liter IBC container of bulk argan oil on a pallet in our Agadir facility",
      "Hydraulic cold press used to extract argan oil in Morocco",
    ],
  },
  gallery: {
    eyebrow: "Inside our facility",
    h2: "From Argan Kernel to Export Container",
    lede: "Real photos from our production in Agadir. We control every step — kernel sorting, cold pressing, filtration, filling and export packing — so you get consistent, traceable argan oil with no middlemen.",
    items: [
      { title: "Hand-sorted kernels", body: "Argan kernels are cracked and sorted by hand by women's cooperatives in Souss-Massa.", alt: "Hands sorting argan kernels in a traditional basket" },
      { title: "Mechanical cold press", body: "Kernels are pressed mechanically below 40 °C — no heat, no solvents, no refining.", alt: "Hydraulic cold press for argan oil extraction" },
      { title: "Argan paste & filter discs", body: "The pressed paste is layered between filter discs to release the oil slowly.", alt: "Argan paste spread on cold press filter discs" },
      { title: "First drops of oil", body: "Golden oil drips from the press stack, then rests and is filtered for clarity.", alt: "Argan oil dripping from cold press filters" },
      { title: "Filling line", body: "Stainless-steel filling machine for bottles, jerrycans and private label orders.", alt: "Argan oil bottling and filling machine" },
      { title: "Private label bottling", body: "Glass bottles filled, capped and labelled with your brand on site.", alt: "Rows of glass argan oil bottles on the production line" },
      { title: "Export packing", body: "Orders are packed in double-wall cartons with batch numbers and COA.", alt: "Cartons of argan oil packed for export" },
      { title: "Worldwide shipping", body: "Palletised, stretch-wrapped and loaded for express, air or sea freight.", alt: "Pallets of argan oil loaded on a truck for export" },
    ],
  },
  packaging: {
    eyebrow: "Packaging formats",
    h2: "Argan Oil in Every Size: From Dropper Bottles to IBC Totes",
    lede: "Choose the format that fits your business — retail-ready private label bottles, bulk jerrycans for formulators, or drums and IBCs for manufacturers and distributors.",
    useLabel: "Best for",
    items: [
      { size: "30 – 100 ml", title: "Dropper & glass bottles", body: "Amber or clear glass with dropper, pump or cap — filled and labelled with your brand.", use: "Private label, e-commerce, salons", alt: "Amber dropper bottles of argan oil" },
      { size: "1 L", title: "Bottles", body: "PET or HDPE bottles for small batches, samples and refill programs.", use: "Startups, spas, testing", alt: "1 liter bottle of golden argan oil" },
      { size: "5 – 25 L", title: "Jerrycans", body: "Food-grade HDPE jerrycans with tamper-evident caps and batch labels.", use: "Formulators, cosmetic labs", alt: "5 liter jerrycans of bulk argan oil" },
      { size: "200 L", title: "Drums", body: "Lined steel or HDPE drums, palletised and stretch-wrapped for export.", use: "Manufacturers, distributors", alt: "Drums of argan oil wrapped on a pallet" },
      { size: "1,000 L", title: "IBC totes", body: "Intermediate bulk containers for the lowest cost per liter on large volumes.", use: "Industrial buyers, FCL shipments", alt: "1000 liter IBC tote of argan oil" },
    ],
    note: "Every format ships with batch number, COA and SDS. Organic-certified lots ship with ECOCERT / USDA Organic documentation.",
  },
  specs: {
    eyebrow: "Technical data",
    h2: "Argan Oil Specifications for Buyers & Formulators",
    lede: "Typical values for our virgin cold-pressed argan oil. Exact results are printed on the Certificate of Analysis (COA) of each batch.",
    colParam: "Parameter",
    colValue: "Typical value",
    rows: [
      ["INCI name", "Argania Spinosa Kernel Oil"],
      ["CAS number", "223747-87-3"],
      ["Origin", "Souss-Massa, Morocco"],
      ["Extraction", "Mechanical cold press, unrefined, solvent-free"],
      ["Appearance", "Clear, light golden liquid (cosmetic)"],
      ["Free acidity (as oleic acid)", "≤ 0.8 %"],
      ["Peroxide value", "≤ 15 meq O₂/kg"],
      ["Oleic acid (C18:1)", "43 – 49 %"],
      ["Linoleic acid (C18:2)", "29 – 36 %"],
      ["Palmitic acid (C16:0)", "11.5 – 15 %"],
      ["Stearic acid (C18:0)", "4.3 – 7.2 %"],
      ["Vitamin E (tocopherols)", "≈ 600 – 900 mg/kg"],
      ["Shelf life", "18 – 24 months, sealed, cool and dark"],
    ],
    note: "Fatty-acid profile is the most reliable test of authenticity: diluted or blended oils fall outside these ranges.",
    compareH3: "Cosmetic vs Culinary Argan Oil",
    compareHeaders: ["", "Cosmetic grade", "Culinary grade"],
    compareRows: [
      ["Kernels", "Raw (unroasted)", "Lightly roasted"],
      ["Colour", "Light golden", "Deep golden / amber"],
      ["Aroma", "Faint, almost neutral", "Toasted, nutty"],
      ["Main uses", "Skincare, haircare, serums, private label", "Dressings, finishing oil, amlou"],
      ["Packaging", "Dropper bottles, jerrycans, drums, IBC", "Food-grade bottles, jerrycans, drums"],
    ],
  },
  faq: {
    eyebrow: "Quick answers",
    h2: "Argan Oil Wholesale: Questions Buyers Ask",
    lede: "Short, clear answers for importers, brands and formulators.",
    items: [
      { q: "What is the minimum order quantity (MOQ) for wholesale argan oil?", a: "Our MOQ starts at 5 liters for bulk cosmetic or culinary argan oil. Private label orders are quoted by bottle size and quantity, and prices per liter decrease as volume increases (jerrycans, 200 L drums, 1,000 L IBC totes)." },
      { q: "Where does your argan oil come from?", a: "Our argan oil is produced in Agadir, in the Souss-Massa region of south-west Morocco — the only region where the argan tree (Argania spinosa) grows naturally, protected since 1998 as a UNESCO Biosphere Reserve. Kernels are sourced from local women's cooperatives." },
      { q: "Is your argan oil 100% pure?", a: "Yes. It is mechanically cold-pressed, unrefined and never diluted with other oils. Each batch is tested and shipped with a Certificate of Analysis showing acidity, peroxide value and fatty-acid profile, which confirms authenticity." },
      { q: "Which documents do you provide with each order?", a: "Certificate of Analysis (COA), Safety Data Sheet (SDS/MSDS), certificate of origin, commercial invoice and packing list. Certified organic lots include ECOCERT / USDA Organic documentation." },
      { q: "What packaging sizes are available?", a: "From 30–100 ml dropper bottles for private label, to 1 L bottles, 5–25 L jerrycans, 200 L drums and 1,000 L IBC totes." },
      { q: "Can I order samples before a bulk order?", a: "Yes. Samples of cosmetic or culinary argan oil are available so you can test quality before ordering. Contact our export desk on WhatsApp or by email with your destination country." },
      { q: "How do you ship and which Incoterms do you offer?", a: "Small orders and samples ship door-to-door by express couriers such as FedEx and DHL. Pallets ship by air or sea freight. We quote EXW, FOB Agadir, CIF and DDP." },
      { q: "What is the difference between cosmetic and culinary argan oil?", a: "Cosmetic argan oil is pressed from raw kernels and is light golden with almost no smell. Culinary argan oil is pressed from lightly roasted kernels, giving a deeper colour and nutty taste for food use." },
      { q: "How can I recognise authentic Moroccan argan oil?", a: "Ask for a batch COA: genuine argan oil has about 43–49 % oleic and 29–36 % linoleic acid. A price far below market, a strong chemical smell or missing documents are signs of diluted or fake oil." },
    ],
    moreCta: "See all FAQs",
  },
};

const fr: ExtraCopy = {
  hero: {
    eyebrow: "Fournisseur d'huile d'argan en gros • Agadir, Maroc",
    h1Lead: "Huile d'Argan du Maroc en Gros",
    h1Accent: "Vrac & Marque Blanche, Direct Usine",
    lede: "Huile d'argan 100 % pure, pressée à froid dans notre propre unité de la région Souss-Massa — le seul endroit au monde où pousse l'arganier. Qualités cosmétique et alimentaire, du flacon compte-gouttes de 30 ml à la cuve IBC de 1 000 L, avec un COA pour chaque lot et des lots ECOCERT / USDA Organic sur demande.",
    chips: ["Pressée à froid & non raffinée", "ECOCERT & USDA Organic", "COA + FDS par lot", "MOQ dès 5 L", "Expédition mondiale"],
    primaryCta: "Demander un devis",
    secondaryCta: "Voir les conditionnements",
    whatsappCta: "WhatsApp export",
    floatTop: { title: "Pressée à Agadir", body: "Notre propre ligne de pressage & remplissage" },
    floatBottom: { title: "COA pour chaque lot", body: "Acidité, peroxyde, acides gras" },
    stats: [
      { value: "30 ml → 1 000 L", label: "Conditionnements" },
      { value: "5 L", label: "Commande minimum" },
      { value: "100 %", label: "Pure, sans mélange" },
      { value: "EXW · FOB · CIF · DDP", label: "Incoterms" },
    ],
    imageAlts: [
      "Centaines de flacons compte-gouttes ambrés remplis d'huile d'argan pure du Maroc",
      "Cuve IBC de 1000 litres d'huile d'argan en vrac sur palette à Agadir",
      "Presse hydraulique à froid pour l'extraction de l'huile d'argan au Maroc",
    ],
  },
  gallery: {
    eyebrow: "Dans notre unité",
    h2: "De l'Amande d'Argan au Conteneur Export",
    lede: "Photos réelles de notre production à Agadir. Nous maîtrisons chaque étape — tri des amandes, pressage à froid, filtration, remplissage et emballage export — pour une huile constante, traçable et sans intermédiaires.",
    items: [
      { title: "Amandes triées à la main", body: "Les amandes d'argan sont concassées et triées à la main par des coopératives féminines du Souss-Massa.", alt: "Mains triant des amandes d'argan dans un panier traditionnel" },
      { title: "Pressage mécanique à froid", body: "Les amandes sont pressées mécaniquement sous 40 °C — sans chaleur, sans solvant, sans raffinage.", alt: "Presse hydraulique à froid pour huile d'argan" },
      { title: "Pâte d'argan & disques filtrants", body: "La pâte est étalée entre des disques filtrants pour libérer lentement l'huile.", alt: "Pâte d'argan sur disques filtrants de presse" },
      { title: "Premières gouttes", body: "L'huile dorée s'écoule de la presse, puis repose et est filtrée.", alt: "Huile d'argan s'écoulant des filtres de presse" },
      { title: "Ligne de remplissage", body: "Remplisseuse inox pour flacons, bidons et commandes en marque blanche.", alt: "Machine de remplissage d'huile d'argan" },
      { title: "Embouteillage marque blanche", body: "Flacons en verre remplis, bouchés et étiquetés à votre marque sur place.", alt: "Rangées de flacons d'huile d'argan en verre" },
      { title: "Emballage export", body: "Cartons double cannelure avec numéro de lot et COA.", alt: "Cartons d'huile d'argan prêts pour l'export" },
      { title: "Expédition mondiale", body: "Palettisé, filmé et chargé pour express, fret aérien ou maritime.", alt: "Palettes d'huile d'argan chargées dans un camion pour l'export" },
    ],
  },
  packaging: {
    eyebrow: "Conditionnements",
    h2: "L'Huile d'Argan dans Tous les Formats : du Compte-Gouttes à l'IBC",
    lede: "Choisissez le format adapté à votre activité — flacons prêts à vendre en marque blanche, bidons pour formulateurs, fûts et IBC pour industriels et distributeurs.",
    useLabel: "Idéal pour",
    items: [
      { size: "30 – 100 ml", title: "Flacons compte-gouttes & verre", body: "Verre ambré ou transparent avec pipette, pompe ou bouchon — remplis et étiquetés à votre marque.", use: "Marque blanche, e-commerce, salons", alt: "Flacons compte-gouttes d'huile d'argan" },
      { size: "1 L", title: "Bouteilles", body: "Bouteilles PET ou PEHD pour petits lots, échantillons et recharges.", use: "Start-ups, spas, tests", alt: "Bouteille d'un litre d'huile d'argan dorée" },
      { size: "5 – 25 L", title: "Bidons", body: "Bidons PEHD alimentaires avec bouchon inviolable et étiquette de lot.", use: "Formulateurs, laboratoires", alt: "Bidons de 5 litres d'huile d'argan en vrac" },
      { size: "200 L", title: "Fûts", body: "Fûts acier revêtu ou PEHD, palettisés et filmés pour l'export.", use: "Fabricants, distributeurs", alt: "Fûts d'huile d'argan filmés sur palette" },
      { size: "1 000 L", title: "Cuves IBC", body: "Grands récipients vrac pour le meilleur prix au litre sur gros volumes.", use: "Industriels, conteneurs complets", alt: "Cuve IBC de 1000 litres d'huile d'argan" },
    ],
    note: "Chaque format est livré avec numéro de lot, COA et FDS. Les lots bio sont accompagnés des documents ECOCERT / USDA Organic.",
  },
  specs: {
    eyebrow: "Données techniques",
    h2: "Spécifications de l'Huile d'Argan pour Acheteurs & Formulateurs",
    lede: "Valeurs typiques de notre huile d'argan vierge pressée à froid. Les résultats exacts figurent sur le certificat d'analyse (COA) de chaque lot.",
    colParam: "Paramètre",
    colValue: "Valeur typique",
    rows: [
      ["Nom INCI", "Argania Spinosa Kernel Oil"],
      ["Numéro CAS", "223747-87-3"],
      ["Origine", "Souss-Massa, Maroc"],
      ["Extraction", "Pression mécanique à froid, non raffinée, sans solvant"],
      ["Aspect", "Liquide limpide, doré clair (cosmétique)"],
      ["Acidité libre (en acide oléique)", "≤ 0,8 %"],
      ["Indice de peroxyde", "≤ 15 méq O₂/kg"],
      ["Acide oléique (C18:1)", "43 – 49 %"],
      ["Acide linoléique (C18:2)", "29 – 36 %"],
      ["Acide palmitique (C16:0)", "11,5 – 15 %"],
      ["Acide stéarique (C18:0)", "4,3 – 7,2 %"],
      ["Vitamine E (tocophérols)", "≈ 600 – 900 mg/kg"],
      ["Durée de conservation", "18 – 24 mois, fermée, au frais et à l'abri de la lumière"],
    ],
    note: "Le profil en acides gras est le test d'authenticité le plus fiable : les huiles diluées ou mélangées sortent de ces plages.",
    compareH3: "Huile d'Argan Cosmétique vs Alimentaire",
    compareHeaders: ["", "Qualité cosmétique", "Qualité alimentaire"],
    compareRows: [
      ["Amandes", "Crues (non torréfiées)", "Légèrement torréfiées"],
      ["Couleur", "Doré clair", "Doré foncé / ambré"],
      ["Odeur", "Légère, presque neutre", "Grillée, noisette"],
      ["Usages", "Soins peau & cheveux, sérums, marque blanche", "Assaisonnement, huile de finition, amlou"],
      ["Conditionnement", "Compte-gouttes, bidons, fûts, IBC", "Bouteilles alimentaires, bidons, fûts"],
    ],
  },
  faq: {
    eyebrow: "Réponses rapides",
    h2: "Huile d'Argan en Gros : les Questions des Acheteurs",
    lede: "Des réponses courtes et claires pour importateurs, marques et formulateurs.",
    items: [
      { q: "Quelle est la quantité minimum de commande (MOQ) ?", a: "Notre MOQ commence à 5 litres pour l'huile d'argan cosmétique ou alimentaire en vrac. Les commandes en marque blanche sont chiffrées selon la taille et la quantité de flacons, et le prix au litre baisse avec le volume (bidons, fûts de 200 L, IBC de 1 000 L)." },
      { q: "D'où vient votre huile d'argan ?", a: "Notre huile est produite à Agadir, dans la région Souss-Massa au sud-ouest du Maroc — la seule région où l'arganier (Argania spinosa) pousse naturellement, protégée depuis 1998 comme Réserve de biosphère de l'UNESCO. Les amandes proviennent de coopératives féminines locales." },
      { q: "Votre huile d'argan est-elle 100 % pure ?", a: "Oui. Elle est pressée mécaniquement à froid, non raffinée et jamais mélangée à d'autres huiles. Chaque lot est analysé et livré avec un certificat d'analyse (acidité, peroxyde, profil en acides gras) qui confirme son authenticité." },
      { q: "Quels documents fournissez-vous ?", a: "Certificat d'analyse (COA), fiche de données de sécurité (FDS/MSDS), certificat d'origine, facture commerciale et liste de colisage. Les lots bio incluent les documents ECOCERT / USDA Organic." },
      { q: "Quels conditionnements sont disponibles ?", a: "Des flacons compte-gouttes de 30–100 ml pour la marque blanche aux bouteilles de 1 L, bidons de 5–25 L, fûts de 200 L et cuves IBC de 1 000 L." },
      { q: "Puis-je commander des échantillons ?", a: "Oui. Des échantillons d'huile cosmétique ou alimentaire sont disponibles pour tester la qualité avant commande. Contactez notre service export sur WhatsApp ou par e-mail en précisant votre pays." },
      { q: "Comment expédiez-vous et quels Incoterms proposez-vous ?", a: "Les petites commandes et échantillons partent en express porte-à-porte (FedEx, DHL). Les palettes partent par fret aérien ou maritime. Nous proposons EXW, FOB Agadir, CIF et DDP." },
      { q: "Quelle différence entre huile d'argan cosmétique et alimentaire ?", a: "L'huile cosmétique est pressée à partir d'amandes crues : doré clair, presque sans odeur. L'huile alimentaire provient d'amandes légèrement torréfiées : couleur plus foncée et goût de noisette." },
      { q: "Comment reconnaître une huile d'argan authentique ?", a: "Demandez le COA du lot : une vraie huile d'argan contient environ 43–49 % d'acide oléique et 29–36 % d'acide linoléique. Un prix très bas, une odeur chimique ou l'absence de documents sont des signes de fraude." },
    ],
    moreCta: "Toutes les FAQ",
  },
};

const es: ExtraCopy = {
  hero: {
    eyebrow: "Proveedor de aceite de argán al por mayor • Agadir, Marruecos",
    h1Lead: "Aceite de Argán Marroquí al por Mayor",
    h1Accent: "Granel y Marca Blanca, Directo de Fábrica",
    lede: "Aceite de argán 100 % puro, prensado en frío en nuestra propia planta de la región Souss-Massa — el único lugar del mundo donde crece el árbol de argán. Grado cosmético y alimentario, desde frascos cuentagotas de 30 ml hasta contenedores IBC de 1.000 L, con COA en cada lote y lotes ECOCERT / USDA Organic bajo pedido.",
    chips: ["Prensado en frío y sin refinar", "ECOCERT y USDA Organic", "COA + FDS por lote", "Pedido mínimo 5 L", "Envíos a todo el mundo"],
    primaryCta: "Solicitar cotización",
    secondaryCta: "Ver formatos de envase",
    whatsappCta: "WhatsApp exportación",
    floatTop: { title: "Prensado en Agadir", body: "Línea propia de prensado y llenado" },
    floatBottom: { title: "COA en cada lote", body: "Acidez, peróxidos, ácidos grasos" },
    stats: [
      { value: "30 ml → 1.000 L", label: "Formatos" },
      { value: "5 L", label: "Pedido mínimo" },
      { value: "100 %", label: "Puro, sin mezclas" },
      { value: "EXW · FOB · CIF · DDP", label: "Incoterms" },
    ],
    imageAlts: [
      "Cientos de frascos cuentagotas ámbar con aceite de argán puro de Marruecos",
      "Contenedor IBC de 1000 litros de aceite de argán a granel en Agadir",
      "Prensa hidráulica en frío para extraer aceite de argán en Marruecos",
    ],
  },
  gallery: {
    eyebrow: "Dentro de nuestra planta",
    h2: "De la Almendra de Argán al Contenedor de Exportación",
    lede: "Fotos reales de nuestra producción en Agadir. Controlamos cada etapa — selección, prensado en frío, filtrado, llenado y embalaje — para un aceite constante, trazable y sin intermediarios.",
    items: [
      { title: "Almendras seleccionadas a mano", body: "Las almendras se parten y seleccionan a mano en cooperativas de mujeres del Souss-Massa.", alt: "Manos seleccionando almendras de argán en una cesta tradicional" },
      { title: "Prensado mecánico en frío", body: "Prensado mecánico por debajo de 40 °C — sin calor, sin disolventes, sin refinar.", alt: "Prensa hidráulica en frío para aceite de argán" },
      { title: "Pasta y discos filtrantes", body: "La pasta se coloca entre discos filtrantes para liberar el aceite lentamente.", alt: "Pasta de argán sobre discos filtrantes de prensa" },
      { title: "Primeras gotas", body: "El aceite dorado gotea de la prensa, reposa y se filtra.", alt: "Aceite de argán goteando de los filtros de la prensa" },
      { title: "Línea de llenado", body: "Llenadora de acero inoxidable para frascos, garrafas y marca blanca.", alt: "Máquina de llenado de aceite de argán" },
      { title: "Envasado de marca blanca", body: "Frascos de vidrio llenados, tapados y etiquetados con su marca.", alt: "Filas de frascos de vidrio de aceite de argán" },
      { title: "Embalaje de exportación", body: "Cajas de doble pared con número de lote y COA.", alt: "Cajas de aceite de argán listas para exportar" },
      { title: "Envíos internacionales", body: "Paletizado, filmado y cargado para envío exprés, aéreo o marítimo.", alt: "Palés de aceite de argán cargados en un camión" },
    ],
  },
  packaging: {
    eyebrow: "Formatos de envase",
    h2: "Aceite de Argán en Todos los Tamaños: del Cuentagotas al IBC",
    lede: "Elija el formato adecuado — frascos listos para la venta en marca blanca, garrafas para formuladores o bidones e IBC para fabricantes y distribuidores.",
    useLabel: "Ideal para",
    items: [
      { size: "30 – 100 ml", title: "Cuentagotas y frascos de vidrio", body: "Vidrio ámbar o transparente con gotero, bomba o tapón — llenados y etiquetados con su marca.", use: "Marca blanca, e-commerce, salones", alt: "Frascos cuentagotas de aceite de argán" },
      { size: "1 L", title: "Botellas", body: "Botellas de PET o HDPE para lotes pequeños, muestras y recargas.", use: "Startups, spas, pruebas", alt: "Botella de 1 litro de aceite de argán dorado" },
      { size: "5 – 25 L", title: "Garrafas", body: "Garrafas de HDPE alimentario con tapón precintado y etiqueta de lote.", use: "Formuladores, laboratorios", alt: "Garrafas de 5 litros de aceite de argán a granel" },
      { size: "200 L", title: "Bidones", body: "Bidones de acero recubierto o HDPE, paletizados y filmados.", use: "Fabricantes, distribuidores", alt: "Bidones de aceite de argán en palé" },
      { size: "1.000 L", title: "Contenedores IBC", body: "El menor coste por litro para grandes volúmenes.", use: "Industria, contenedores completos", alt: "Contenedor IBC de 1000 litros de aceite de argán" },
    ],
    note: "Cada formato incluye número de lote, COA y FDS. Los lotes ecológicos incluyen documentación ECOCERT / USDA Organic.",
  },
  specs: {
    eyebrow: "Datos técnicos",
    h2: "Especificaciones del Aceite de Argán para Compradores y Formuladores",
    lede: "Valores típicos de nuestro aceite de argán virgen prensado en frío. Los resultados exactos figuran en el certificado de análisis (COA) de cada lote.",
    colParam: "Parámetro",
    colValue: "Valor típico",
    rows: [
      ["Nombre INCI", "Argania Spinosa Kernel Oil"],
      ["Número CAS", "223747-87-3"],
      ["Origen", "Souss-Massa, Marruecos"],
      ["Extracción", "Prensado mecánico en frío, sin refinar, sin disolventes"],
      ["Aspecto", "Líquido transparente, dorado claro (cosmético)"],
      ["Acidez libre (como ácido oleico)", "≤ 0,8 %"],
      ["Índice de peróxidos", "≤ 15 meq O₂/kg"],
      ["Ácido oleico (C18:1)", "43 – 49 %"],
      ["Ácido linoleico (C18:2)", "29 – 36 %"],
      ["Ácido palmítico (C16:0)", "11,5 – 15 %"],
      ["Ácido esteárico (C18:0)", "4,3 – 7,2 %"],
      ["Vitamina E (tocoferoles)", "≈ 600 – 900 mg/kg"],
      ["Vida útil", "18 – 24 meses, cerrado, en lugar fresco y oscuro"],
    ],
    note: "El perfil de ácidos grasos es la prueba de autenticidad más fiable: los aceites diluidos o mezclados quedan fuera de estos rangos.",
    compareH3: "Aceite de Argán Cosmético vs Alimentario",
    compareHeaders: ["", "Grado cosmético", "Grado alimentario"],
    compareRows: [
      ["Almendras", "Crudas (sin tostar)", "Ligeramente tostadas"],
      ["Color", "Dorado claro", "Dorado intenso / ámbar"],
      ["Aroma", "Suave, casi neutro", "Tostado, a nuez"],
      ["Usos", "Cuidado de piel y cabello, sérums, marca blanca", "Aliños, aceite de acabado, amlou"],
      ["Envase", "Cuentagotas, garrafas, bidones, IBC", "Botellas alimentarias, garrafas, bidones"],
    ],
  },
  faq: {
    eyebrow: "Respuestas rápidas",
    h2: "Aceite de Argán al por Mayor: Preguntas de los Compradores",
    lede: "Respuestas breves y claras para importadores, marcas y formuladores.",
    items: [
      { q: "¿Cuál es el pedido mínimo (MOQ) de aceite de argán al por mayor?", a: "Nuestro pedido mínimo es de 5 litros para aceite de argán cosmético o alimentario a granel. Los pedidos de marca blanca se cotizan según tamaño y cantidad de frascos, y el precio por litro baja con el volumen (garrafas, bidones de 200 L, IBC de 1.000 L)." },
      { q: "¿De dónde procede su aceite de argán?", a: "Se produce en Agadir, en la región Souss-Massa del suroeste de Marruecos — la única región donde el argán (Argania spinosa) crece de forma natural, protegida desde 1998 como Reserva de la Biosfera de la UNESCO. Las almendras proceden de cooperativas de mujeres locales." },
      { q: "¿Es su aceite de argán 100 % puro?", a: "Sí. Se prensa mecánicamente en frío, sin refinar y nunca se mezcla con otros aceites. Cada lote se analiza y se envía con un certificado de análisis (acidez, peróxidos, perfil de ácidos grasos) que confirma su autenticidad." },
      { q: "¿Qué documentos entregan con cada pedido?", a: "Certificado de análisis (COA), ficha de datos de seguridad (FDS/MSDS), certificado de origen, factura comercial y lista de empaque. Los lotes ecológicos incluyen documentación ECOCERT / USDA Organic." },
      { q: "¿Qué tamaños de envase hay disponibles?", a: "Desde frascos cuentagotas de 30–100 ml para marca blanca hasta botellas de 1 L, garrafas de 5–25 L, bidones de 200 L y contenedores IBC de 1.000 L." },
      { q: "¿Puedo pedir muestras antes de un pedido grande?", a: "Sí. Disponemos de muestras de aceite cosmético o alimentario para comprobar la calidad. Contacte con nuestro departamento de exportación por WhatsApp o email indicando su país." },
      { q: "¿Cómo envían y qué Incoterms ofrecen?", a: "Los pedidos pequeños y muestras van puerta a puerta por mensajería exprés (FedEx, DHL). Los palés van por flete aéreo o marítimo. Cotizamos EXW, FOB Agadir, CIF y DDP." },
      { q: "¿Qué diferencia hay entre aceite de argán cosmético y alimentario?", a: "El cosmético se prensa con almendras crudas: dorado claro y casi sin olor. El alimentario se prensa con almendras ligeramente tostadas: color más intenso y sabor a nuez." },
      { q: "¿Cómo reconocer un aceite de argán auténtico?", a: "Pida el COA del lote: el argán auténtico tiene aprox. 43–49 % de ácido oleico y 29–36 % de linoleico. Un precio muy bajo, olor químico o falta de documentos indican aceite adulterado." },
    ],
    moreCta: "Ver todas las preguntas",
  },
};

const ar: ExtraCopy = {
  hero: {
    eyebrow: "مورد زيت الأركان بالجملة • أكادير، المغرب",
    h1Lead: "زيت الأركان المغربي بالجملة",
    h1Accent: "بالكميات الكبيرة وبعلامتك الخاصة، مباشرة من المصنع",
    lede: "زيت أركان نقي 100٪ معصور على البارد في وحدتنا الخاصة بجهة سوس ماسة — المكان الوحيد في العالم الذي تنمو فيه شجرة الأركان. درجة تجميلية وغذائية، من قنينات القطارة 30 مل إلى حاويات IBC سعة 1000 لتر، مع شهادة تحليل COA لكل دفعة ودفعات عضوية ECOCERT / USDA عند الطلب.",
    chips: ["معصور على البارد وغير مكرر", "ECOCERT و USDA عضوي", "COA و SDS لكل دفعة", "الحد الأدنى 5 لترات", "شحن لجميع الدول"],
    primaryCta: "اطلب عرض سعر",
    secondaryCta: "أحجام التعبئة",
    whatsappCta: "واتساب قسم التصدير",
    floatTop: { title: "معصور في أكادير", body: "خط عصر وتعبئة خاص بنا" },
    floatBottom: { title: "شهادة تحليل لكل دفعة", body: "الحموضة، البيروكسيد، الأحماض الدهنية" },
    stats: [
      { value: "30 مل ← 1000 لتر", label: "أحجام التعبئة" },
      { value: "5 لترات", label: "الحد الأدنى للطلب" },
      { value: "100٪", label: "نقي دون خلط" },
      { value: "EXW · FOB · CIF · DDP", label: "شروط الشحن" },
    ],
    imageAlts: [
      "مئات قنينات القطارة الكهرمانية المعبأة بزيت الأركان المغربي النقي",
      "حاوية IBC سعة 1000 لتر من زيت الأركان بالجملة في أكادير",
      "مكبس هيدروليكي على البارد لاستخراج زيت الأركان في المغرب",
    ],
  },
  gallery: {
    eyebrow: "داخل وحدتنا",
    h2: "من لوز الأركان إلى حاوية التصدير",
    lede: "صور حقيقية من إنتاجنا في أكادير. نتحكم في كل مرحلة — فرز اللوز، العصر على البارد، الترشيح، التعبئة وتغليف التصدير — لتحصل على زيت ثابت الجودة وقابل للتتبع دون وسطاء.",
    items: [
      { title: "لوز مفروز يدوياً", body: "تُكسَّر حبات الأركان وتُفرز يدوياً من طرف تعاونيات نسائية في سوس ماسة.", alt: "أيادٍ تفرز لوز الأركان في سلة تقليدية" },
      { title: "عصر ميكانيكي على البارد", body: "يُعصر اللوز ميكانيكياً تحت 40 درجة — دون حرارة أو مذيبات أو تكرير.", alt: "مكبس هيدروليكي على البارد لزيت الأركان" },
      { title: "عجينة الأركان وأقراص الترشيح", body: "توضع العجينة بين أقراص الترشيح لاستخلاص الزيت ببطء.", alt: "عجينة الأركان على أقراص ترشيح المكبس" },
      { title: "أولى قطرات الزيت", body: "يتقطر الزيت الذهبي من المكبس ثم يُترك ليرتاح ويُرشَّح.", alt: "زيت الأركان يتقطر من مرشحات المكبس" },
      { title: "خط التعبئة", body: "آلة تعبئة من الفولاذ المقاوم للصدأ للقنينات والجراكن والعلامات الخاصة.", alt: "آلة تعبئة زيت الأركان" },
      { title: "تعبئة بعلامتك الخاصة", body: "قنينات زجاجية تُملأ وتُغلق وتُلصق عليها علامتك في عين المكان.", alt: "صفوف من قنينات زيت الأركان الزجاجية" },
      { title: "تغليف التصدير", body: "كراتين مزدوجة الجدار مع رقم الدفعة وشهادة التحليل.", alt: "كراتين زيت الأركان جاهزة للتصدير" },
      { title: "شحن عالمي", body: "منصات مغلفة ومحملة للشحن السريع أو الجوي أو البحري.", alt: "منصات زيت الأركان محملة في شاحنة للتصدير" },
    ],
  },
  packaging: {
    eyebrow: "أحجام التعبئة",
    h2: "زيت الأركان بكل الأحجام: من قنينات القطارة إلى حاويات IBC",
    lede: "اختر الحجم المناسب لنشاطك — قنينات جاهزة للبيع بعلامتك، جراكن للمصنّعين، أو براميل و IBC للمصانع والموزعين.",
    useLabel: "مناسب لـ",
    items: [
      { size: "30 – 100 مل", title: "قنينات قطارة وزجاج", body: "زجاج كهرماني أو شفاف بقطارة أو مضخة أو غطاء — معبأة وملصقة بعلامتك.", use: "العلامات الخاصة، التجارة الإلكترونية، الصالونات", alt: "قنينات قطارة لزيت الأركان" },
      { size: "1 لتر", title: "قنينات", body: "قنينات PET أو HDPE للدفعات الصغيرة والعينات وإعادة التعبئة.", use: "المشاريع الناشئة، السبا، التجارب", alt: "قنينة لتر من زيت الأركان الذهبي" },
      { size: "5 – 25 لتر", title: "جراكن", body: "جراكن HDPE غذائية بغطاء محكم وملصق الدفعة.", use: "المصنّعون، مختبرات التجميل", alt: "جراكن 5 لترات من زيت الأركان بالجملة" },
      { size: "200 لتر", title: "براميل", body: "براميل فولاذية مبطنة أو HDPE، على منصات ومغلفة للتصدير.", use: "المصانع، الموزعون", alt: "براميل زيت الأركان مغلفة على منصة" },
      { size: "1000 لتر", title: "حاويات IBC", body: "أقل تكلفة للتر في الكميات الكبيرة.", use: "المشترون الصناعيون، الحاويات الكاملة", alt: "حاوية IBC سعة 1000 لتر من زيت الأركان" },
    ],
    note: "كل حجم يُشحن مع رقم الدفعة وشهادة التحليل وورقة السلامة. الدفعات العضوية تُرفق بوثائق ECOCERT / USDA.",
  },
  specs: {
    eyebrow: "البيانات التقنية",
    h2: "مواصفات زيت الأركان للمشترين والمصنّعين",
    lede: "قيم نموذجية لزيت الأركان البكر المعصور على البارد. النتائج الدقيقة مدونة في شهادة التحليل (COA) لكل دفعة.",
    colParam: "المعيار",
    colValue: "القيمة النموذجية",
    rows: [
      ["الاسم INCI", "Argania Spinosa Kernel Oil"],
      ["رقم CAS", "223747-87-3"],
      ["المنشأ", "سوس ماسة، المغرب"],
      ["الاستخراج", "عصر ميكانيكي على البارد، غير مكرر، دون مذيبات"],
      ["المظهر", "سائل صافٍ بلون ذهبي فاتح (تجميلي)"],
      ["الحموضة الحرة (حمض الأوليك)", "≤ 0.8٪"],
      ["مؤشر البيروكسيد", "≤ 15 ميلي مكافئ O₂/كغ"],
      ["حمض الأوليك (C18:1)", "43 – 49٪"],
      ["حمض اللينوليك (C18:2)", "29 – 36٪"],
      ["حمض البالمتيك (C16:0)", "11.5 – 15٪"],
      ["حمض الستياريك (C18:0)", "4.3 – 7.2٪"],
      ["فيتامين E (توكوفيرول)", "≈ 600 – 900 ملغ/كغ"],
      ["مدة الصلاحية", "18 – 24 شهراً، مغلق وفي مكان بارد ومظلم"],
    ],
    note: "تركيبة الأحماض الدهنية هي أدق اختبار للأصالة: الزيوت المخففة أو المخلوطة تخرج عن هذه النطاقات.",
    compareH3: "زيت الأركان التجميلي مقابل الغذائي",
    compareHeaders: ["", "الدرجة التجميلية", "الدرجة الغذائية"],
    compareRows: [
      ["اللوز", "نيء (غير محمص)", "محمص قليلاً"],
      ["اللون", "ذهبي فاتح", "ذهبي غامق / كهرماني"],
      ["الرائحة", "خفيفة، شبه محايدة", "محمصة، بنكهة المكسرات"],
      ["الاستعمالات", "العناية بالبشرة والشعر، السيروم، العلامات الخاصة", "التتبيل، زيت التقديم، أملو"],
      ["التعبئة", "قطارات، جراكن، براميل، IBC", "قنينات غذائية، جراكن، براميل"],
    ],
  },
  faq: {
    eyebrow: "أجوبة سريعة",
    h2: "زيت الأركان بالجملة: أسئلة المشترين",
    lede: "أجوبة قصيرة وواضحة للمستوردين والعلامات التجارية والمصنّعين.",
    items: [
      { q: "ما هو الحد الأدنى للطلب (MOQ) لزيت الأركان بالجملة؟", a: "يبدأ الحد الأدنى من 5 لترات لزيت الأركان التجميلي أو الغذائي بالجملة. طلبات العلامة الخاصة تُسعَّر حسب حجم القنينة والكمية، وينخفض سعر اللتر كلما زادت الكمية (جراكن، براميل 200 لتر، حاويات IBC سعة 1000 لتر)." },
      { q: "من أين يأتي زيت الأركان الخاص بكم؟", a: "يُنتج زيتنا في أكادير بجهة سوس ماسة جنوب غرب المغرب — المنطقة الوحيدة التي تنمو فيها شجرة الأركان طبيعياً، والمحمية منذ 1998 كمحمية للمحيط الحيوي من طرف اليونسكو. اللوز مصدره تعاونيات نسائية محلية." },
      { q: "هل زيت الأركان لديكم نقي 100٪؟", a: "نعم. يُعصر ميكانيكياً على البارد، غير مكرر ولا يُخلط بأي زيت آخر. كل دفعة تُحلَّل وتُشحن مع شهادة تحليل (الحموضة، البيروكسيد، الأحماض الدهنية) تؤكد أصالته." },
      { q: "ما هي الوثائق المرفقة مع كل طلب؟", a: "شهادة التحليل (COA)، ورقة بيانات السلامة (SDS/MSDS)، شهادة المنشأ، الفاتورة التجارية وقائمة التعبئة. الدفعات العضوية تُرفق بوثائق ECOCERT / USDA." },
      { q: "ما هي أحجام التعبئة المتوفرة؟", a: "من قنينات القطارة 30–100 مل للعلامات الخاصة، إلى قنينات 1 لتر، جراكن 5–25 لتر، براميل 200 لتر وحاويات IBC سعة 1000 لتر." },
      { q: "هل يمكنني طلب عينات قبل الطلبية الكبيرة؟", a: "نعم. العينات متوفرة لزيت الأركان التجميلي أو الغذائي لاختبار الجودة قبل الطلب. تواصل مع قسم التصدير عبر واتساب أو البريد مع ذكر بلدك." },
      { q: "كيف تشحنون وما هي شروط Incoterms المتاحة؟", a: "الطلبات الصغيرة والعينات تُشحن من الباب إلى الباب عبر شركات سريعة مثل FedEx و DHL. المنصات تُشحن جواً أو بحراً. نقدم أسعار EXW و FOB أكادير و CIF و DDP." },
      { q: "ما الفرق بين زيت الأركان التجميلي والغذائي؟", a: "التجميلي يُعصر من لوز نيء، لونه ذهبي فاتح وتكاد لا تكون له رائحة. الغذائي يُعصر من لوز محمص قليلاً، لونه أغمق ونكهته تشبه المكسرات." },
      { q: "كيف أعرف زيت الأركان المغربي الأصلي؟", a: "اطلب شهادة تحليل الدفعة: زيت الأركان الأصلي يحتوي تقريباً على 43–49٪ حمض الأوليك و 29–36٪ حمض اللينوليك. السعر المنخفض جداً، الرائحة الكيميائية أو غياب الوثائق علامات على الغش." },
    ],
    moreCta: "كل الأسئلة الشائعة",
  },
};

const EXTRA: Record<Locale, ExtraCopy> = { en, fr, es, ar };

export function getExtra(locale: Locale): ExtraCopy {
  return EXTRA[locale] ?? en;
}
