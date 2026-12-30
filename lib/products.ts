export type ProductCategory =
  | "Luxury Watches"
  | "Leather Goods"
  | "High Jewelry"
  | "Perfumes"
  | "Outerwear"
  | "Dresses"
  | "Knitwear"
  | "Trousers"
  | "Accessories";

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: ProductCategory;
  image: string;
  hoverImage: string;
  gallery: string[];
  description: string;
  longDescription: string;
  materials: string;
  care: string;
  sizes: string[];
  colors: ProductColor[];
  details: string[];
  madeIn: string;
  badge?: "SIGNATURE" | "NEW ARRIVAL" | "LIMITED";
  brand?: string;
  featured?: boolean;
  isNew?: boolean;
}

export const CATEGORIES: ProductCategory[] = [
  "Luxury Watches",
  "High Jewelry",
  "Leather Goods",
  "Perfumes",
  "Outerwear",
  "Dresses",
  "Knitwear",
  "Trousers",
  "Accessories",
];

/**
 * Single source of truth for Zevora (36 creations across all 9 categories).
 * Every image & hoverImage is a verified local JPEG matching the exact product.
 * Run `node scripts/audit-images.mjs` to enforce uniqueness and existence.
 */
export const products: Product[] = [
  // ── Original 16 Zevora Vault Pieces (localized & paired with own macros) ─
  {
    id: "wtch-001",
    name: "Chronos Flying Tourbillon 18K Rose Gold",
    price: 34500,
    category: "Luxury Watches",
    image: "/assets/images/watches/wtch-001.jpg",
    hoverImage: "/images/wtch-001-detail.jpg",
    gallery: ["/assets/images/watches/wtch-001.jpg", "/images/wtch-001-detail.jpg"],
    description:
      "Architectural flying tourbillon in 18K rose gold with openworked skeleton dial and hand-stitched alligator strap.",
    longDescription:
      "Hand-assembled in our Geneva studio, Calibre ZV-88 showcases a 60-second flying tourbillon suspended beneath openworked bridges with 72 hours of manual power reserve.",
    materials: "18K Rose Gold, Sapphire Crystal, Alligator Leather",
    care: "Service every 5 years at an authorized Zevora atelier.",
    sizes: ["41mm"],
    colors: [
      { name: "18K Rose Gold / Obsidian", hex: "#C89572" },
      { name: "Brushed Obsidian", hex: "#1B1B1D" },
    ],
    details: [
      "Calibre ZV-88 Manual Flying Tourbillon (21,600 vph)",
      "41mm 18K Rose Gold case with brushed obsidian bezel",
      "72-hour power reserve · 50m water resistance",
    ],
    madeIn: "Geneva, Switzerland",
    badge: "LIMITED",
    brand: "Zevora Genève",
    featured: true,
  },
  {
    id: "wtch-002",
    name: "Obsidian Eclipse Monopusher Chronograph",
    price: 22800,
    category: "Luxury Watches",
    image: "/images/wtch-002.jpg",
    hoverImage: "/images/wtch-002-detail.jpg",
    gallery: ["/images/wtch-002.jpg", "/images/wtch-002-detail.jpg"],
    description:
      "Single-pusher integrated column-wheel chronograph crafted in DLC titanium and satin-brushed steel.",
    longDescription:
      "Built around our integrated Calibre ZV-Chrono 500, delivering tactile column-wheel precision wrapped in sunray obsidian contrast.",
    materials: "DLC Titanium, Brushed Steel, Alligator Hybrid Strap",
    care: "Rinse lightly with fresh water after saltwater exposure.",
    sizes: ["42mm"],
    colors: [{ name: "Obsidian / Brushed Steel", hex: "#1E1E21" }],
    details: [
      "Calibre ZV-Chrono 500 Automatic",
      "42mm DLC Titanium case",
      "60-hour power reserve · 100m water resistance",
    ],
    madeIn: "Le Locle, Switzerland",
    badge: "SIGNATURE",
    brand: "Zevora Le Locle",
  },
  {
    id: "wtch-003",
    name: "Aethelgard Minimalist Obsidian Ultra-Slim",
    price: 16200,
    category: "Luxury Watches",
    image: "/images/wtch-003.jpg",
    hoverImage: "/images/wtch-003-detail.jpg",
    gallery: ["/images/wtch-003.jpg", "/images/wtch-003-detail.jpg"],
    description:
      "Dress timepiece pairing warm ivory dial legibility with hand-sewn cognac alligator leather.",
    longDescription:
      "Powered by the ultra-thin Calibre ZV-21, gliding discreetly under tailored evening cuffs.",
    materials: "18K Satin Gold, Sapphire Crystal, Alligator Strap",
    care: "Store in the Zevora suede pouch away from impact.",
    sizes: ["38.5mm"],
    colors: [{ name: "Ivory / Cognac Alligator", hex: "#B98A5D" }],
    details: [
      "Calibre ZV-21 Hand-Wound (2.1mm)",
      "38.5mm ultra-slim polished case",
      "48-hour power reserve · 30m water resistance",
    ],
    madeIn: "Vallée de Joux, Switzerland",
    brand: "Zevora Vallée de Joux",
  },
  {
    id: "wtch-004",
    name: "Sovereign Bi-Axial Gyrotourbillon Platinum",
    price: 68000,
    category: "Luxury Watches",
    image: "/images/wtch-004.jpg",
    hoverImage: "/images/wtch-004-detail.jpg",
    gallery: ["/images/wtch-004.jpg", "/images/wtch-004-detail.jpg"],
    description:
      "Solid brushed steel and platinum-toned horology engineered for multi-plane chronometric poise.",
    longDescription:
      "Twin co-axial barrels deliver 90 hours of reserve behind dark satin-finished dial architecture.",
    materials: "950 Platinum, Sapphire Crystal, Brushed Link Bracelet",
    care: "Annual gasket check through Zevora Private Concierge.",
    sizes: ["43mm"],
    colors: [{ name: "Platinum / Anthracite", hex: "#9B9FA6" }],
    details: [
      "Calibre ZV-GT99 Bi-Axial Automatic",
      "43mm solid brushed case",
      "90-hour power reserve · 30m water resistance",
    ],
    madeIn: "Geneva, Switzerland",
    badge: "LIMITED",
    brand: "Zevora Genève",
  },
  {
    id: "wtch-005",
    name: "Vanguard Flyback Chronograph Forged Gold",
    price: 26500,
    category: "Luxury Watches",
    image: "/images/wtch-005.jpg",
    hoverImage: "/images/wtch-005-detail.jpg",
    gallery: ["/images/wtch-005.jpg", "/images/wtch-005-detail.jpg"],
    description:
      "Precision flyback chronograph featuring tri-compax subdials, crisp tachymeter bezel, and saddle calfskin strap.",
    longDescription:
      "Calibre ZV-901 resets and restarts timing in a single tactile press beneath domed anti-reflective sapphire.",
    materials: "Brushed Steel, Tachymeter Bezel, Saddle Leather Strap",
    care: "Wipe case gently with a dry microfiber cloth.",
    sizes: ["42.5mm"],
    colors: [{ name: "Ivory Dial / Saddle Brown", hex: "#6B4530" }],
    details: [
      "Calibre ZV-901 Flyback Automatic",
      "42.5mm brushed case · Tachymeter scale",
      "65-hour power reserve · 100m water resistance",
    ],
    madeIn: "Nyon, Switzerland",
    brand: "Zevora Nyon",
  },
  {
    id: "wtch-006",
    name: "Nocturne Perpetual Calendar Moonphase",
    price: 48900,
    category: "Luxury Watches",
    image: "/images/wtch-006.jpg",
    hoverImage: "/images/wtch-006-detail.jpg",
    gallery: ["/images/wtch-006.jpg", "/images/wtch-006-detail.jpg"],
    description:
      "Restrained perpetual timepiece finished with deep obsidian dial depth and hand-buffed leather strap.",
    longDescription:
      "Tracks calendar complications with mechanical precision crafted in our Glashütte atelier.",
    materials: "Polished Steel, Obsidian Dial, Cordovan Leather",
    care: "Avoid setting calendar pushers between 9 PM and 3 AM.",
    sizes: ["40mm"],
    colors: [{ name: "Slate / Obsidian", hex: "#2A2D34" }],
    details: [
      "Calibre ZV-QP26 Automatic Perpetual",
      "40mm step-profile case",
      "70-hour power reserve · 50m water resistance",
    ],
    madeIn: "Glashütte, Germany",
    brand: "Zevora Glashütte",
  },
  {
    id: "wtch-007",
    name: "Zenith Noir Skeletonized Chronograph",
    price: 39000,
    category: "Luxury Watches",
    image: "/images/wtch-007.jpg",
    hoverImage: "/images/wtch-007-detail.jpg",
    gallery: ["/images/wtch-007.jpg", "/images/wtch-007-detail.jpg"],
    description:
      "Dark galvanic multi-register chronograph framed by ceramic obsidian bezel and precision indices.",
    longDescription:
      "Engineered to Poinçon de Genève standards with luminous baton markers and tactile pushers.",
    materials: "Ceramic Obsidian, Brushed Titanium, FKM Strap",
    care: "Store on a soft cushion away from moisture.",
    sizes: ["41.5mm"],
    colors: [{ name: "Ceramic Noir / Bronze", hex: "#1B1918" }],
    details: [
      "Calibre ZV-SK01 Automatic Chronograph",
      "41.5mm ceramic obsidian bezel",
      "80-hour power reserve · 50m water resistance",
    ],
    madeIn: "Geneva, Switzerland",
    badge: "SIGNATURE",
    brand: "Zevora Genève",
  },
  {
    id: "wtch-008",
    name: "Astral Aventurine Ultra-Thin Gold Watch",
    price: 14800,
    category: "Luxury Watches",
    image: "/images/wtch-008.jpg",
    hoverImage: "/images/wtch-008-detail.jpg",
    gallery: ["/images/wtch-008.jpg", "/images/wtch-008-detail.jpg"],
    description:
      "Midnight blue-black sparkling aventurine dial framed in an 18K yellow gold case with black suede strap.",
    longDescription:
      "An ode to quiet horology with slim gold baton hands, mirror-polished lugs, and manual wind movement.",
    materials: "18K Yellow Gold, Natural Aventurine Glass, Black Suede",
    care: "Buff gold case gently with an untreated jeweler's cloth.",
    sizes: ["39mm"],
    colors: [{ name: "18K Yellow Gold / Midnight", hex: "#D4AF37" }],
    details: [
      "Calibre ZV-Thin Manual Wind (3.2mm)",
      "39mm 18K Yellow Gold case",
      "52-hour power reserve · 30m water resistance",
    ],
    madeIn: "La Chaux-de-Fonds, Switzerland",
    badge: "SIGNATURE",
    brand: "Zevora La Chaux-de-Fonds",
    featured: true,
  },
  {
    id: "wtch-009",
    name: "Imperium Monolith Minimalist Watch",
    price: 12400,
    category: "Luxury Watches",
    image: "/images/wtch-009.jpg",
    hoverImage: "/images/wtch-009-detail.jpg",
    gallery: ["/images/wtch-009.jpg", "/images/wtch-009-detail.jpg"],
    description:
      "Sculptural chalk-white minimalist timepiece paired with a matte obsidian sapphire dial.",
    longDescription:
      "Stripped to pure geometric form with recessed crown and seamless silicone-lined strap.",
    materials: "Ceramic Composite, Matte Sapphire Crystal",
    care: "Wipe with a soft damp cloth after wear.",
    sizes: ["40mm"],
    colors: [{ name: "Chalk White / Obsidian", hex: "#EAE8E3" }],
    details: [
      "In-house Automatic Minimal Calibre",
      "40mm matte ceramic composite case",
      "55-hour power reserve · 50m water resistance",
    ],
    madeIn: "Geneva, Switzerland",
    brand: "Zevora Genève",
  },
  {
    id: "wtch-010",
    name: "Celeste 18K Gold Split-Seconds Chronograph",
    price: 94000,
    category: "Luxury Watches",
    image: "/images/wtch-010.jpg",
    hoverImage: "/images/wtch-010-detail.jpg",
    gallery: ["/images/wtch-010.jpg", "/images/wtch-010-detail.jpg"],
    description:
      "Solid yellow-gold tachymeter chronograph with luminous midnight sub-registers and integrated link bracelet.",
    longDescription:
      "Our pinnacle gold sport-dress complication regulated across five positions in Vallée de Joux.",
    materials: "18K Yellow Gold, Anti-Reflective Sapphire Crystal",
    care: "Inspect seals annually at Zevora Geneva.",
    sizes: ["41mm"],
    colors: [{ name: "18K Gold / Obsidian", hex: "#C8A458" }],
    details: [
      "Calibre ZV-MR10 Split-Seconds Automatic",
      "41mm solid 18K gold case & bracelet",
      "65-hour power reserve · 50m water resistance",
    ],
    madeIn: "Vallée de Joux, Switzerland",
    badge: "LIMITED",
    brand: "Zevora Vallée de Joux",
  },
  {
    id: "zev-002",
    name: "Obsidian Quilted Matelassé Handbag",
    price: 6400,
    category: "Leather Goods",
    image: "/images/zev-002.jpg",
    hoverImage: "/images/zev-002-detail.jpg",
    gallery: ["/images/zev-002.jpg", "/images/zev-002-detail.jpg"],
    description:
      "Midnight black diamond-quilted calfskin flap bag with brushed antique gold chain strap and clasp.",
    longDescription:
      "Handmade in Florence and lined in supple burgundy nappa leather for structured day-to-evening poise.",
    materials: "Full-Grain Calfskin, Brushed Gold-Plated Brass",
    care: "Store upright inside the cotton dust bag.",
    sizes: ["One Size"],
    colors: [{ name: "Midnight Black / Gold", hex: "#161616" }],
    details: [
      "Dimensions: 26 × 16 × 7 cm",
      "24K brushed gold-plated brass clasp",
      "Burgundy nappa interior with zip pocket",
    ],
    madeIn: "Florence, Italy",
    badge: "SIGNATURE",
    featured: true,
  },
  {
    id: "zev-003",
    name: "Aura 18K Gold Layered Pendant Suite",
    price: 14200,
    category: "High Jewelry",
    image: "/images/jewelry-detail.jpg",
    hoverImage: "/images/zev-003-detail.jpg",
    gallery: ["/images/jewelry-detail.jpg", "/images/zev-003-detail.jpg"],
    description:
      "Fine 18K yellow gold articulated chains accented by a geometric gemstone drop and pavé crescent charm.",
    longDescription:
      "Accompanied by individual gemological certification and hand-finished mirror links.",
    materials: "18K Recycled Yellow Gold, Certified Gemstones & Diamonds",
    care: "Clean gently in warm water with a soft brush.",
    sizes: ["42cm", "45cm"],
    colors: [{ name: "18K Yellow Gold", hex: "#D4AF37" }],
    details: [
      "Solid 18K yellow gold chain links",
      "Hand-set pavé diamond crescent detail",
      "Certified conflict-free stones",
    ],
    madeIn: "Paris, France",
    badge: "SIGNATURE",
    featured: true,
  },
  {
    id: "zev-004",
    name: "Nocturne Royal Amber Extrait de Parfum",
    price: 1450,
    category: "Perfumes",
    image: "/images/zev-004.jpg",
    hoverImage: "/images/zev-004-detail.jpg",
    gallery: ["/images/zev-004.jpg", "/images/zev-004-detail.jpg"],
    description:
      "Opulent blend of aged Cambodian oud, Moroccan black rose, Madagascar smoked vanilla, and golden amber.",
    longDescription:
      "Bottled at 35% pure parfum extrait concentration inside a heavy architectural glass flacon.",
    materials: "Extrait de Parfum (35% Oil); Heavy Glass Flacon",
    care: "Store cool and upright out of direct sunlight.",
    sizes: ["50ml", "100ml"],
    colors: [{ name: "Amber Glass Flacon", hex: "#C89B6E" }],
    details: [
      "Top: Saffron, Bergamot, Pink Peppercorn",
      "Heart: Taif Rose, Royal Amber, Myrrh",
      "Base: Smoked Oud, Bourbon Vanilla, Benzoin",
    ],
    madeIn: "Grasse, France",
    badge: "SIGNATURE",
    featured: true,
  },
  {
    id: "zev-006",
    name: "Solstice 18K Diamond Halo Ring",
    price: 18900,
    category: "High Jewelry",
    image: "/images/zev-006.jpg",
    hoverImage: "/images/zev-006-detail.jpg",
    gallery: ["/images/zev-006.jpg", "/images/zev-006-detail.jpg"],
    description:
      "Brilliant solitaire framed in a rose-gold diamond halo set atop a split pavé platinum band.",
    longDescription:
      "Certified by Swiss gemologists for exceptional fire, symmetry, and crisp gallery light return.",
    materials: "18K Rose Gold, 950 Platinum, VVS1 Brilliant Diamonds",
    care: "Store individually inside the velvet box.",
    sizes: ["50", "52", "54", "56"],
    colors: [{ name: "Rose Gold / Platinum", hex: "#D6A891" }],
    details: [
      "Center brilliant diamond with pavé halo",
      "Split-shank micro-pavé shoulders",
      "Individual certification included",
    ],
    madeIn: "Geneva, Switzerland",
    badge: "LIMITED",
  },
  {
    id: "zev-007",
    name: "Étoile Emerald Crocodile Structured Tote",
    price: 11500,
    category: "Leather Goods",
    image: "/images/zev-007.jpg",
    hoverImage: "/images/zev-007-detail.jpg",
    gallery: ["/images/zev-007.jpg", "/images/zev-007-detail.jpg"],
    description:
      "Deep emerald glossy crocodile-embossed structured top-handle tote with 24K gold turnlock clasp.",
    longDescription:
      "Finished in Milan with protective brass feet, key clochette, and twin structured interior compartments.",
    materials: "Glossy Embossed Crocodile Calfskin, 24K Gold Hardware",
    care: "Keep dry; store stuffed in silk-lined dust bag.",
    sizes: ["One Size"],
    colors: [{ name: "Emerald Gloss / Gold", hex: "#1E4638" }],
    details: [
      "Dimensions: 30 × 22 × 12 cm",
      "Polished 24K gold-tone turnlock & feet",
      "Matching leather clochette",
    ],
    madeIn: "Milan, Italy",
    badge: "LIMITED",
  },
  {
    id: "zev-008",
    name: "Solaris Imperial Saffron & Iris Elixir",
    price: 1200,
    category: "Perfumes",
    image: "/images/zev-008.jpg",
    hoverImage: "/images/zev-008-detail.jpg",
    gallery: ["/images/zev-008.jpg", "/images/zev-008-detail.jpg"],
    description:
      "Florentine orris butter and Persian saffron stamens softened with cashmere woods and white ambergris.",
    longDescription:
      "Small-batch 2026 harvest elixir bottled at 30% pure perfume concentration.",
    materials: "Pure Perfume Extract (30%); Sculpted Glass Flacon",
    care: "Keep sealed in a cool, dark cabinet.",
    sizes: ["50ml", "100ml"],
    colors: [{ name: "Warm Gold Flacon", hex: "#C69F4E" }],
    details: [
      "Top: Persian Saffron, Pink Pepper, Cardamom",
      "Heart: Florentine Orris, Violet Leaf, Incense",
      "Base: White Ambergris, Cedarwood, Silk Musk",
    ],
    madeIn: "Grasse, France",
    badge: "NEW ARRIVAL",
    isNew: true,
  },

  // ── 10 Studio Atelier Pieces ──────────────────────────────────────────────
  {
    id: "zev-out-001",
    name: "Imperial Double-Faced Cashmere Overcoat",
    price: 3850,
    category: "Outerwear",
    image: "/images/atelier-coat-1.jpg",
    hoverImage: "/images/atelier-coat-2.jpg",
    gallery: ["/images/atelier-coat-1.jpg", "/images/atelier-coat-2.jpg"],
    description:
      "Architectural unlined overcoat hand-finished in Milan from brushed charcoal double-faced wool and cashmere.",
    longDescription:
      "Over fourteen hours of invisible hand-stitching remove lining bulk while preserving commanding lapel poise.",
    materials: "90% Virgin Wool, 10% Cashmere · Horn Buttons",
    care: "Specialist dry clean only. Store on a wide cedar hanger.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Charcoal", hex: "#2F3033" },
      { name: "Obsidian", hex: "#141416" },
    ],
    details: [
      "Hand-split double-faced wool-cashmere",
      "Natural dark horn buttons & welt pockets",
      "Unlined fluid drape",
    ],
    madeIn: "Milan, Italy",
    badge: "SIGNATURE",
    featured: true,
  },
  {
    id: "zev-out-002",
    name: "Belted Gabardine Trench Coat",
    price: 2150,
    category: "Outerwear",
    image: "/images/belted-trench-1.jpg",
    hoverImage: "/images/belted-trench-2.jpg",
    gallery: ["/images/belted-trench-1.jpg", "/images/belted-trench-2.jpg"],
    description:
      "Elongated two-ply cotton gabardine trench featuring storm flaps, raglan sleeves, and leather-buckled waist tie.",
    longDescription:
      "Tightly woven for natural water resistance without synthetic coatings across transitional city weather.",
    materials: "100% Two-Ply Organic Cotton Gabardine",
    care: "Dry clean only; re-proof lightly every two seasons.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Sandstone", hex: "#B7A48A" },
      { name: "Obsidian", hex: "#161616" },
    ],
    details: [
      "Water-repellent two-ply cotton twill",
      "Leather-wrapped waist buckle",
      "Deep back walking vent",
    ],
    madeIn: "London, England",
    badge: "NEW ARRIVAL",
    isNew: true,
  },
  {
    id: "zev-drs-001",
    name: "Bias-Cut Champagne Silk Slip Dress",
    price: 1680,
    category: "Dresses",
    image: "/images/silk-slip-dress-1.jpg",
    hoverImage: "/images/silk-slip-dress-2.jpg",
    gallery: ["/images/silk-slip-dress-1.jpg", "/images/silk-slip-dress-2.jpg"],
    description:
      "Cut on a true 45-degree bias from luminous 22-momme mulberry silk charmeuse for liquid movement.",
    longDescription:
      "Finished with internal French seams and whisper-thin rouleau straps for effortless evening dressing.",
    materials: "100% 22-Momme Mulberry Silk Charmeuse",
    care: "Specialist silk dry clean only. Steam lightly from reverse.",
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Champagne", hex: "#C7B296" },
      { name: "Obsidian", hex: "#161616" },
    ],
    details: [
      "True 45-degree bias cut",
      "Internal French seams throughout",
      "Ankle-length fluid hem",
    ],
    madeIn: "Paris, France",
    badge: "NEW ARRIVAL",
    featured: true,
    isNew: true,
  },
  {
    id: "zev-drs-002",
    name: "Noir Wool Crêpe Column Dress",
    price: 1920,
    category: "Dresses",
    image: "/images/wool-column-dress-1.jpg",
    hoverImage: "/images/wool-column-dress-2.jpg",
    gallery: ["/images/wool-column-dress-1.jpg", "/images/wool-column-dress-2.jpg"],
    description:
      "Architectural sleeveless column dress tailored in crease-resistant Italian virgin wool crêpe.",
    longDescription:
      "Minimal darting sculpts clean vertical proportions, fully lined in breathable silk-blend habotai.",
    materials: "100% Virgin Wool Crêpe · Silk-Blend Lining",
    care: "Specialist dry clean only.",
    sizes: ["XS", "S", "M", "L"],
    colors: [{ name: "Noir", hex: "#232220" }],
    details: [
      "Crease-resistant matte virgin wool crêpe",
      "Concealed center-back zipper",
      "Fully silk-blend lined",
    ],
    madeIn: "Paris, France",
    badge: "SIGNATURE",
  },
  {
    id: "zev-knt-001",
    name: "Hawick Four-Ply Cashmere Crewneck",
    price: 980,
    category: "Knitwear",
    image: "/images/cashmere-knit-1.jpg",
    hoverImage: "/images/cashmere-knit-2.jpg",
    gallery: ["/images/cashmere-knit-1.jpg", "/images/cashmere-knit-2.jpg"],
    description:
      "Clean ivory four-ply combed cashmere crewneck knitted for dense loft and cloud-soft warmth.",
    longDescription:
      "Washed in soft Scottish spring water to bloom the yarn naturally while resisting pilling.",
    materials: "100% Four-Ply Grade-A Scottish Cashmere",
    care: "Hand wash cold with wool soap; dry flat.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Ivory", hex: "#F2EFEA" },
      { name: "Obsidian", hex: "#141416" },
    ],
    details: [
      "Four-ply combed Scottish cashmere",
      "Dense rib-knit collar and cuffs",
      "Relaxed tailored fit",
    ],
    madeIn: "Hawick, Scotland",
    badge: "SIGNATURE",
    featured: true,
  },
  {
    id: "zev-knt-002",
    name: "Ribbed Six-Ply Cashmere Cardigan",
    price: 1180,
    category: "Knitwear",
    image: "/images/cashmere-cardigan-1.jpg",
    hoverImage: "/images/cashmere-cardigan-2.jpg",
    gallery: [
      "/images/cashmere-cardigan-1.jpg",
      "/images/cashmere-cardigan-2.jpg",
    ],
    description:
      "Weighty sage-stone fisherman-rib cashmere cardigan detailed with matte corozo nut buttons.",
    longDescription:
      "Substantial enough to double as light autumn outerwear, hand-linked along the placket.",
    materials: "100% Six-Ply Scottish Cashmere · Corozo Buttons",
    care: "Hand wash cold and reshape flat to dry.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Sage Stone", hex: "#6B6E67" },
      { name: "Charcoal", hex: "#2A2A2C" },
    ],
    details: [
      "Six-ply Scottish fisherman rib",
      "Matte tonal corozo buttons",
      "Deep hip patch pockets",
    ],
    madeIn: "Hawick, Scotland",
    badge: "NEW ARRIVAL",
    isNew: true,
  },
  {
    id: "zev-trs-001",
    name: "Double-Pleated Super 130s Wool Trousers",
    price: 790,
    category: "Trousers",
    image: "/images/pleated-trousers-1.jpg",
    hoverImage: "/images/pleated-trousers-2.jpg",
    gallery: [
      "/images/pleated-trousers-1.jpg",
      "/images/pleated-trousers-2.jpg",
    ],
    description:
      "High-waisted checked charcoal wool trousers tailored with crisp pressed creases and tapered ankle.",
    longDescription:
      "Woven in Biella from four-season Super 130s virgin wool flannel and half-lined to the knee.",
    materials: "100% Super 130s Virgin Wool Flannel",
    care: "Dry clean only. Steam lightly along the crease.",
    sizes: ["34", "36", "38", "40", "42", "44"],
    colors: [{ name: "Charcoal Glen Check", hex: "#3A3B3D" }],
    details: [
      "Super 130s four-season Biella flannel",
      "Crisp tailored leg crease",
      "Cupro knee lining",
    ],
    madeIn: "Biella, Italy",
    badge: "SIGNATURE",
  },
  {
    id: "zev-trs-002",
    name: "Tapered Prince of Wales Wool Trousers",
    price: 680,
    category: "Trousers",
    image: "/images/linen-trousers-1.jpg",
    hoverImage: "/images/linen-trousers-2.jpg",
    gallery: ["/images/linen-trousers-1.jpg", "/images/linen-trousers-2.jpg"],
    description:
      "Lightweight fine-check tailored wool-linen blend trousers crafted for breathable travel comfort.",
    longDescription:
      "Clean cuffed hems pair naturally with loafers or minimalist leather boots year-round.",
    materials: "60% Virgin Wool, 40% Belgian Flax Linen",
    care: "Dry clean only or cool gentle steam.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [{ name: "Graphite Check", hex: "#434345" }],
    details: [
      "Breathable wool-linen fine check",
      "Clean rolled cuff finish",
      "Slanted front slash pockets",
    ],
    madeIn: "Milan, Italy",
    badge: "NEW ARRIVAL",
    isNew: true,
  },
  {
    id: "zev-acc-001",
    name: "Oak-Bark Bridle Leather Belt",
    price: 520,
    category: "Accessories",
    image: "/images/leather-belt-1.jpg",
    hoverImage: "/images/leather-belt-2.jpg",
    gallery: ["/images/leather-belt-1.jpg", "/images/leather-belt-2.jpg"],
    description:
      "Full-grain oak-bark tanned saddle-brown bridle leather belt with solid brushed antique brass buckle.",
    longDescription:
      "Pit-tanned for twelve months in Walsall and hand-burnished with beeswax for a lifelong patina.",
    materials: "Oak-Bark Bridle Leather · Solid Brushed Brass",
    care: "Hang vertically by the buckle; buff gently with horsehair brush.",
    sizes: ["80", "85", "90", "95", "100"],
    colors: [
      { name: "Saddle Brown", hex: "#7A482A" },
      { name: "Obsidian Black", hex: "#161615" },
    ],
    details: [
      "3.2cm wide full-grain bridle leather",
      "Solid brushed antique brass buckle",
      "Waxed-thread hand-stitched keeper",
    ],
    madeIn: "Walsall, England",
    badge: "SIGNATURE",
    featured: true,
  },
  {
    id: "zev-acc-002",
    name: "Sculpted Obsidian Acetate Sunglasses",
    price: 640,
    category: "Accessories",
    image: "/images/acetate-sunglasses-1.jpg",
    hoverImage: "/images/acetate-sunglasses-2.jpg",
    gallery: [
      "/images/acetate-sunglasses-1.jpg",
      "/images/acetate-sunglasses-2.jpg",
    ],
    description:
      "Hand-carved 8mm Japanese cellulose acetate sunglasses with smoked mineral glass lenses and gold hinges.",
    longDescription:
      "Tumbled 72 hours in beechwood chips before hand polishing, anchored by reinforced five-barrel hinges.",
    materials: "8mm Japanese Acetate · Mineral Glass · Brass Core",
    care: "Rinse lenses in lukewarm water and dry with microfiber cloth.",
    sizes: ["One Size"],
    colors: [
      { name: "Obsidian Smoke", hex: "#181715" },
      { name: "Dark Tortoise", hex: "#4D3322" },
    ],
    details: [
      "Hand-sculpted 8mm Japanese acetate",
      "100% UVA/UVB smoked mineral glass lenses",
      "Five-barrel antique-gold hinges",
    ],
    madeIn: "Sabae, Japan",
    badge: "NEW ARRIVAL",
    isNew: true,
  },

  // ── 10 Newly Added Balanced Multi-Category Creations ──────────────────────
  {
    id: "zev-out-003",
    name: "Camel Belted Wrap Cashmere Coat",
    price: 3650,
    category: "Outerwear",
    image: "/images/zev-out-003.jpg",
    hoverImage: "/images/zev-out-003-detail.jpg",
    gallery: ["/images/zev-out-003.jpg", "/images/zev-out-003-detail.jpg"],
    description:
      "Sculptural camel-hair and cashmere wrap coat defined by wide pick-stitched lapels and tonal sash belt.",
    longDescription:
      "Cut with generous wrap movement over fine turtlenecks or structured tailoring through crisp winter months.",
    materials: "70% Baby Camel Hair, 30% Cashmere",
    care: "Specialist dry clean only.",
    sizes: ["XS", "S", "M", "L"],
    colors: [{ name: "Warm Camel", hex: "#A87E4E" }],
    details: [
      "Hand pick-stitched lapel borders",
      "Detachable matching waist sash",
      "Deep angled welt pockets",
    ],
    madeIn: "Milan, Italy",
    badge: "NEW ARRIVAL",
    isNew: true,
  },
  {
    id: "zev-drs-003",
    name: "Crimson Silk Taffeta Evening Gown",
    price: 4200,
    category: "Dresses",
    image: "/images/zev-drs-003.jpg",
    hoverImage: "/images/zev-drs-003-detail.jpg",
    gallery: ["/images/zev-drs-003.jpg", "/images/zev-drs-003-detail.jpg"],
    description:
      "Full-length evening gown sculpted from luminous crimson silk taffeta with crisp pleated skirt volume.",
    longDescription:
      "Engineered in our Parisian salon with balanced bodice structure and sweeping architectural motion.",
    materials: "100% Italian Silk Taffeta · Organza Understructure",
    care: "Specialist couture dry clean only.",
    sizes: ["XS", "S", "M", "L"],
    colors: [{ name: "Crimson Velvet", hex: "#B01A1D" }],
    details: [
      "Sleeveless tailored halter bodice",
      "Full box-pleated floor-length skirt",
      "Concealed silk back zip",
    ],
    madeIn: "Paris, France",
    badge: "LIMITED",
    isNew: true,
  },
  {
    id: "zev-prf-003",
    name: "Oud Noir Obsidian Extrait de Parfum",
    price: 1580,
    category: "Perfumes",
    image: "/images/zev-prf-003.jpg",
    hoverImage: "/images/zev-prf-003-detail.jpg",
    gallery: ["/images/zev-prf-003.jpg", "/images/zev-prf-003-detail.jpg"],
    description:
      "Woody nocturnal extrait uniting dark smoked oud, black patchouli, rose absolute, and roasted tonka.",
    longDescription:
      "Macerated six months in Grasse for velvety projection inside a glossed obsidian glass bottle.",
    materials: "Extrait de Parfum (35% Oil) · Obsidian Flacon",
    care: "Store cool and upright out of direct light.",
    sizes: ["50ml", "100ml"],
    colors: [{ name: "Noir Flacon", hex: "#141414" }],
    details: [
      "Top: Pink Pepper, Calabrian Bergamot",
      "Heart: Damask Rose, Geranium, Incense",
      "Base: Smoked Oud, Patchouli, Sandalwood",
    ],
    madeIn: "Grasse, France",
    badge: "NEW ARRIVAL",
    isNew: true,
  },
  {
    id: "zev-prf-004",
    name: "Lumière Neroli & White Wood Parfum",
    price: 1320,
    category: "Perfumes",
    image: "/images/zev-prf-004.jpg",
    hoverImage: "/images/zev-prf-004-detail.jpg",
    gallery: ["/images/zev-prf-004.jpg", "/images/zev-prf-004-detail.jpg"],
    description:
      "Luminous woody-floral parfum layering Tunisian neroli, golden ylang, and crisp creamy cedarwood.",
    longDescription:
      "Bottled inside a faceted clear crystal flacon showcasing the sunlit golden essence.",
    materials: "Eau de Parfum Intense (28% Oil) · Crystal Flacon",
    care: "Keep sealed in a cool, dry place.",
    sizes: ["50ml", "100ml"],
    colors: [{ name: "Golden Crystal", hex: "#D6BA7A" }],
    details: [
      "Top: Mandarin Zest, Petitgrain",
      "Heart: Tunisian Neroli, White Jasmine",
      "Base: Creamy Cedar, Soft Musk, Sandalwood",
    ],
    madeIn: "Grasse, France",
    badge: "NEW ARRIVAL",
    isNew: true,
  },
  {
    id: "zev-bag-003",
    name: "Sienna Woven Leather Top-Handle Bag",
    price: 5400,
    category: "Leather Goods",
    image: "/images/zev-bag-003.jpg",
    hoverImage: "/images/zev-bag-003-detail.jpg",
    gallery: ["/images/zev-bag-003.jpg", "/images/zev-bag-003-detail.jpg"],
    description:
      "Hand-woven terracotta lambskin basketry capped by a smooth structured leather flap and tonal clasp.",
    longDescription:
      "Crafted in Florence using narrow intrecciato leather strips that soften gracefully with use.",
    materials: "Hand-Woven Lambskin · Smooth Calfskin Flap",
    care: "Store stuffed in dust bag away from direct heat.",
    sizes: ["One Size"],
    colors: [{ name: "Sienna Terracotta", hex: "#C86238" }],
    details: [
      "Dimensions: 27 × 21 × 11 cm",
      "Hand-woven artisanal lambskin body",
      "Structured rolled top handle",
    ],
    madeIn: "Florence, Italy",
    badge: "NEW ARRIVAL",
    isNew: true,
  },
  {
    id: "zev-bag-004",
    name: "Rose Quartz Chevron Chain Clutch",
    price: 3900,
    category: "Leather Goods",
    image: "/images/zev-bag-004.jpg",
    hoverImage: "/images/zev-bag-004-detail.jpg",
    gallery: ["/images/zev-bag-004.jpg", "/images/zev-bag-004-detail.jpg"],
    description:
      "Crisp blush calfskin evening clutch accented with tonal chevron marquetry and fine silver chain.",
    longDescription:
      "Sized to hold evening essentials cleanly with concealed magnetic closure and suede interior.",
    materials: "Smooth Italian Calfskin · Palladium Chain Strap",
    care: "Wipe with a soft dry lint-free cloth.",
    sizes: ["One Size"],
    colors: [{ name: "Blush / Cream", hex: "#E4B7C0" }],
    details: [
      "Dimensions: 22 × 13 × 5 cm",
      "Detachable fine silver-tone chain",
      "Hand-applied leather marquetry",
    ],
    madeIn: "Milan, Italy",
    badge: "NEW ARRIVAL",
    isNew: true,
  },
  {
    id: "zev-bag-005",
    name: "Cognac Croc-Embossed Crossbody Bag",
    price: 4250,
    category: "Leather Goods",
    image: "/images/zev-bag-005.jpg",
    hoverImage: "/images/zev-bag-005-detail.jpg",
    gallery: ["/images/zev-bag-005.jpg", "/images/zev-bag-005-detail.jpg"],
    description:
      "Rich cognac crocodile-embossed saddle crossbody with brushed gunmetal clasp and detachable strap.",
    longDescription:
      "Built over a softly rounded structured gusset with a dual-function top handle for effortless city wear.",
    materials: "Croc-Embossed Full-Grain Calfskin · Gunmetal Clasp",
    care: "Condition sparingly with neutral leather balm.",
    sizes: ["One Size"],
    colors: [{ name: "Cognac Brown", hex: "#7A4528" }],
    details: [
      "Dimensions: 24 × 17 × 9 cm",
      "Adjustable crossbody strap & top handle",
      "Front envelope pocket under flap",
    ],
    madeIn: "Florence, Italy",
    badge: "SIGNATURE",
  },
  {
    id: "zev-jwl-003",
    name: "Paisley Pavé Diamond Gold Bangle",
    price: 22400,
    category: "High Jewelry",
    image: "/images/zev-jwl-003.jpg",
    hoverImage: "/images/zev-jwl-003-detail.jpg",
    gallery: ["/images/zev-jwl-003.jpg", "/images/zev-jwl-003-detail.jpg"],
    description:
      "Continuous openwork 18K rose-gold bangle encrusted with micro-pavé brilliant white diamonds.",
    longDescription:
      "Each sculpted paisley motif is hand-set under magnification for uninterrupted sparkle around the wrist.",
    materials: "18K Rose Gold · Pavé White Diamonds",
    care: "Store separately in the velvet jewelry roll.",
    sizes: ["S (16cm)", "M (17.5cm)", "L (19cm)"],
    colors: [{ name: "18K Rose Gold", hex: "#D6A891" }],
    details: [
      "Openwork hand-engraved filigree",
      "Concealed double-safety box clasp",
      "Certified VVS diamonds",
    ],
    madeIn: "Paris, France",
    badge: "LIMITED",
    isNew: true,
  },
  {
    id: "zev-jwl-004",
    name: "Sovereign 18K Heavy Link Bracelet",
    price: 9800,
    category: "High Jewelry",
    image: "/images/zev-jwl-004.jpg",
    hoverImage: "/images/zev-jwl-004-detail.jpg",
    gallery: ["/images/zev-jwl-004.jpg", "/images/zev-jwl-004-detail.jpg"],
    description:
      "Bold oval-link statement bracelet cast in solid 18K yellow gold with hand-polished mirror bevels.",
    longDescription:
      "Balanced with satisfying wrist weight and a precision integrated clasp invisible when fastened.",
    materials: "Solid 18K Yellow Gold",
    care: "Buff with a soft untreated jeweler's cloth.",
    sizes: ["17cm", "18.5cm", "20cm"],
    colors: [{ name: "18K Yellow Gold", hex: "#D4AF37" }],
    details: [
      "Solid hand-soldered oval links",
      "Hidden spring-tongue clasp",
      "Hallmarked in Paris",
    ],
    madeIn: "Paris, France",
    badge: "SIGNATURE",
  },
  {
    id: "zev-wtc-011",
    name: "Geneva Rose Gold Dress Chronograph",
    price: 29400,
    category: "Luxury Watches",
    image: "/images/zev-wtc-011.jpg",
    hoverImage: "/images/zev-wtc-011-detail.jpg",
    gallery: ["/images/zev-wtc-011.jpg", "/images/zev-wtc-011-detail.jpg"],
    description:
      "Refined 18K rose gold dress chronograph with silvered opaline dial and stitched chocolate alligator strap.",
    longDescription:
      "Engineered for formal versatility with recessed subdials, crisp dauphine hands, and date aperture.",
    materials: "18K Rose Gold, Sapphire Crystal, Alligator Strap",
    care: "Service every 5 years with Zevora Private Concierge.",
    sizes: ["40mm"],
    colors: [{ name: "Rose Gold / Opaline", hex: "#C89572" }],
    details: [
      "Automatic dress chronograph calibre",
      "40mm polished 18K rose gold case",
      "60-hour power reserve · 50m water resistance",
    ],
    madeIn: "Geneva, Switzerland",
    badge: "NEW ARRIVAL",
    brand: "Zevora Genève",
    isNew: true,
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductsByCategory(category?: string | null): Product[] {
  if (!category || category.toLowerCase() === "all") return products;
  const normalized = category.trim().toLowerCase();
  return products.filter((p) => p.category.toLowerCase() === normalized);
}

export function getRelatedProducts(
  currentProduct: Product,
  limit = 4
): Product[] {
  const sameCategory = products.filter(
    (p) => p.id !== currentProduct.id && p.category === currentProduct.category
  );
  const others = products.filter(
    (p) => p.id !== currentProduct.id && p.category !== currentProduct.category
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function searchProducts(query: string, limit = 6): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return products
    .filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.materials.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    )
    .slice(0, limit);
}
