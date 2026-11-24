const KATIOPA_SERVICE_AREAS = [
  {
    id: "01",
    group: "START",
    title_en: "Business Assessment & Development",
    title_fr: "Diagnostic & Développement d'Entreprise",
    desc_en: "Structured needs assessment, organizational diagnosis, and prioritized growth roadmaps.",
    desc_fr: "Diagnostic structuré des besoins, gouvernance et priorités de développement."
  },
  {
    id: "02",
    group: "START",
    title_en: "Business Preparation",
    title_fr: "Préparation Commerciale & Technique",
    desc_en: "Bankable company profiles, technical product sheets, export documentation, and commercial presentation.",
    desc_fr: "Profils d'entreprise professionnels, fiches produits techniques et présentation commerciale."
  },
  {
    id: "03",
    group: "GROW",
    title_en: "Marketing & Digital Visibility",
    title_fr: "Marketing & Visibilité Numérique",
    desc_en: "Brand positioning, digital catalogue showcase, and international B2B promotion.",
    desc_fr: "Positionnement de marque, vitrine numérique et promotion B2B internationale."
  },
  {
    id: "04",
    group: "GROW",
    title_en: "Training & Advisory",
    title_fr: "Formation & Conseil Spécialisé",
    desc_en: "Executive coaching, practical trade readiness workshops, and sector-specific specialist advisory.",
    desc_fr: "Coaching dirigeant, ateliers pratiques et accompagnement sectoriel spécialisé."
  },
  {
    id: "05",
    group: "GET READY",
    title_en: "Finance & Investment Readiness",
    title_fr: "Préparation Financière & Investissement",
    desc_en: "Financial structuring, valuation readiness, and orientation toward institutional finance partners.",
    desc_fr: "Structuration financière et orientation vers les partenaires financiers et investisseurs."
  },
  {
    id: "06",
    group: "GET READY",
    title_en: "Certification, Labelling & Compliance",
    title_fr: "Certification, Étiquetage & Conformité",
    desc_en: "Quality standards, organic/fair-trade certification pathways, packaging norms, and export compliance.",
    desc_fr: "Normes qualité, parcours de certification, étiquetage et conformité réglementaire."
  },
  {
    id: "07",
    group: "CONNECT",
    title_en: "Market Readiness & Connections",
    title_fr: "Accès aux Marchés & Mise en Relation",
    desc_en: "Qualified B2B buyer introductions, trade missions, and moderated commercial enquiry routing.",
    desc_fr: "Mise en relation acheteurs B2B qualifiés, missions commerciales et suivi des opportunités."
  }
];

const KATIOPA_SEED_COMPANIES = [
  {
    id: 1,
    slug: "faso-bio-karite",
    name: "Faso Bio Karité SARL",
    country: "Burkina Faso",
    city: "Bobo-Dioulasso",
    sector: "Cosmetics & Shea Processing",
    overview_en: "Women-led organic shea butter and cold-pressed botanical oil processor supplying European and regional cosmetic formulators with full traceability.",
    overview_fr: "Unité de transformation de beurre de karité biologique et d'huiles végétales pressées à froid avec traçabilité complète.",
    capacity: "180 Metric Tons / Year",
    certifications: "ECOCERT Organic • Fair for Life • ISO 22716",
    contact_email: "export@fasobiokarite.bf",
    logo: "assets/img/trade/1.png",
    status: "published",
    products: [
      {
        id: 101,
        title_en: "Unrefined Grade-A Organic Shea Butter",
        title_fr: "Beurre de Karité Biologique Brut Grade A",
        category: "Cosmetics & Natural Ingredients",
        specs_en: "FFA < 1.2%, Moisture < 0.05%, Peroxide Value < 3.5 meq/kg. Packaged in 25kg food-grade lined cartons.",
        specs_fr: "Acidité libre < 1,2%, Humidité < 0,05%. Conditionné en cartons de 25 kg.",
        packaging: "25 kg Export Carton / 200 kg Drum",
        image: "assets/img/trade/1.png",
        status: "published"
      }
    ]
  },
  {
    id: 2,
    slug: "kadiogo-agro-exports",
    name: "Kadiogo Agro-Transformation SA",
    country: "Burkina Faso",
    city: "Ouagadougou",
    sector: "Agro-Processing & Dried Fruits",
    overview_en: "Solar-hybrid dehydration facility producing export-grade Amélie and Brooks dried mango slices, hibiscus calyces, and roasted cashew kernels.",
    overview_fr: "Unité moderne de déshydratation produisant des tranches de mangue séchée, fleurs d'hibiscus et noix de cajou torréfiées.",
    capacity: "240 Metric Tons / Year",
    certifications: "HACCP • GlobalG.A.P • Organic EU",
    contact_email: "sales@kadiogoagro.bf",
    logo: "assets/img/trade/2.png",
    status: "published",
    products: [
      {
        id: 102,
        title_en: "Organic Dried Mango Slices (Amélie Variety)",
        title_fr: "Tranches de Mangue Séchée Biologique (Variété Amélie)",
        category: "Food & Beverage",
        specs_en: "100% natural, no added sugar or sulfites. Moisture 11–13%. Shelf life 18 months.",
        specs_fr: "100% naturel, sans sucre ajouté ni sulfites. Humidité 11–13%. Conservation 18 mois.",
        packaging: "5 kg Vacuum Pouches (4x5kg Master Box)",
        image: "assets/img/trade/2.png",
        status: "published"
      }
    ]
  },
  {
    id: 3,
    slug: "sahel-solaire-ingenierie",
    name: "Sahel Solaire & Ingénierie",
    country: "Burkina Faso",
    city: "Ouagadougou",
    sector: "Clean Energy & Infrastructure",
    overview_en: "Engineering, procurement, and installation of commercial solar micro-grids and solar-powered cold storage hubs for agro-industrial zones.",
    overview_fr: "Ingénierie et installation de mini-réseaux solaires et chambres froides solaires pour les zones agro-industrielles.",
    capacity: "12 MW Annual Deployment Capacity",
    certifications: "IEC 62446 • ANEREE Accredited",
    contact_email: "projects@sahelsolaire.bf",
    logo: "assets/img/trade/3.png",
    status: "published",
    products: [
      {
        id: 103,
        title_en: "Modular Solar Cold-Room Unit (20 MT)",
        title_fr: "Chambre Froide Solaire Modulaire (20 Tonnes)",
        category: "Industrial Machinery & Energy",
        specs_en: "Off-grid lithium battery bank, 0°C to +12°C remote telemetry, built for agricultural cooperatives.",
        specs_fr: "Autonomie solaire complète avec batteries lithium, télémétrie 0°C à +12°C.",
        packaging: "Turnkey Containerized Kit",
        image: "assets/img/trade/3.png",
        status: "published"
      }
    ]
  },
  {
    id: 4,
    slug: "faso-danfani-couture",
    name: "Atelier Faso Danfani Prestige",
    country: "Burkina Faso",
    city: "Koudougou",
    sector: "Textiles & Ethical Fashion",
    overview_en: "Handwoven organic cotton Faso Danfani textiles and contemporary structured apparel certified under Burkina Faso's Protected Geographical Indication.",
    overview_fr: "Tissage artisanal de coton biologique Faso Danfani certifié Indication Géographique Protégée (IGP).",
    capacity: "35,000 Linear Meters / Year",
    certifications: "Label Faso Danfani IGP • Fair Trade",
    contact_email: "commercial@fasodanfaniprestige.bf",
    logo: "assets/img/trade/4.png",
    status: "published",
    products: [
      {
        id: 104,
        title_en: "Handwoven Organic Cotton Faso Danfani Rolls",
        title_fr: "Rouleaux de Coton Bio Tissé Main Faso Danfani",
        category: "Textiles & Fashion",
        specs_en: "100% locally spun organic cotton, natural plant-dyed indigo and ochre palettes, 240 GSM.",
        specs_fr: "100% coton biologique filé localement, teintures naturelles indigo et ocre, 240 g/m².",
        packaging: "30m Export Textile Bolts",
        image: "assets/img/trade/4.png",
        status: "published"
      }
    ]
  },
  {
    id: 5,
    slug: "sesame-or-burkina",
    name: "Sésame d'Or Export SARL",
    country: "Burkina Faso",
    city: "Dédougou",
    sector: "Grains, Oilseeds & Agri-Commodities",
    overview_en: "Optical-sorted hulled and natural white sesame seeds, raw cashew nuts, and baobab fruit powder for global food manufacturers.",
    overview_fr: "Graines de sésame blanc triées optiquement, noix de cajou brutes et poudre de pulpe de baobab.",
    capacity: "1,500 Metric Tons / Year",
    certifications: "ISO 22000 • Organic NOP / EU",
    contact_email: "trade@sesamedor.bf",
    logo: "assets/img/trade/5.png",
    status: "published",
    products: [
      {
        id: 105,
        title_en: "99.95% Purity Hulled White Sesame Seeds",
        title_fr: "Graines de Sésame Blanc Décortiquées Pureté 99,95%",
        category: "Food & Beverage",
        specs_en: "Color-sorted, oil content > 52%, Salmonella-free batch lab certificate included.",
        specs_fr: "Tri optique, teneur en huile > 52%, certificat d'analyse laboratoire inclus.",
        packaging: "25 kg / 50 kg Multi-wall Kraft Bags",
        image: "assets/img/trade/5.png",
        status: "published"
      }
    ]
  },
  {
    id: 6,
    slug: "katiopa-tech-afrique",
    name: "Katiopa Digital & FinTech Labs",
    country: "Côte d'Ivoire",
    city: "Abidjan",
    sector: "ICT & Digital Services",
    overview_en: "Enterprise ERP, supply-chain traceability software, and B2B trade documentation tools engineered for West African SMEs.",
    overview_fr: "Solutions ERP, traçabilité de chaîne d'approvisionnement et outils numériques pour PME ouest-africaines.",
    capacity: "50+ Enterprise Deployments",
    certifications: "ISO 27001 Aligned",
    contact_email: "solutions@katiopatech.ci",
    logo: "assets/img/trade/6.png",
    status: "published",
    products: [
      {
        id: 106,
        title_en: "AgriTrace Cooperative Ledger Suite",
        title_fr: "Suite Logicielle de Traçabilité Coopérative AgriTrace",
        category: "ICT & Software",
        specs_en: "Offline-first mobile collection, QR lot provenance, EUDR compliance export reports.",
        specs_fr: "Collecte mobile hors-ligne, traçabilité QR par lot, rapports de conformité export.",
        packaging: "SaaS Cloud / On-Premise License",
        image: "assets/img/trade/6.png",
        status: "published"
      }
    ]
  }
];