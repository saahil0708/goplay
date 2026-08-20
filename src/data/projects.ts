export interface Project {
  id: string;
  title: string;
  client: string;
  category: "Synthetic Turf" | "Padel & Racquet" | "Athletics Tracks" | "Kids Playgrounds" | "Multi-Sport Arenas" | "Indoor Wooden";
  location: string;
  city: string;
  state: string;
  year: string;
  area: string;
  badge: string;
  accentColor: string;
  image: string;
  gallery?: string[];
  description: string;
  specs: {
    surface: string;
    subbase: string;
    certification: string;
    warranty: string;
    timeline: string;
  };
  features: string[];
}

export const PROJECTS_DATA: Project[] = [
  {
    id: "plaksha-fifa-turf",
    title: "Plaksha University FIFA Pro Arena",
    client: "Plaksha University Campus",
    category: "Synthetic Turf",
    location: "Mohali, Punjab",
    city: "Mohali",
    state: "Punjab",
    year: "2024",
    area: "42,000 Sq. Ft.",
    badge: "★ FIFA QUALITY PRO",
    accentColor: "#4285F4",
    image: "https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Full-scale 11v11 championship football field with 50mm diamond monofilament synthetic grass, cellular subbase drainage, and organic infill.",
    specs: {
      surface: "50mm Monofilament PE Turf",
      subbase: "Dynamic Aggregate Drainage",
      certification: "FIFA Quality Pro Standard",
      warranty: "8-Year All-Weather Guarantee",
      timeline: "38 Days"
    },
    features: [
      "Heavy-duty 12,000 Dtex spine fiber",
      "Internal sub-surface rapid trench drain",
      "500 Lux LED sports mast floodlighting",
      "Perimeter 6m high impact stop netting"
    ]
  },
  {
    id: "chitkara-padel-complex",
    title: "Chitkara University Padel & Racquet Park",
    client: "Chitkara University Sports Board",
    category: "Padel & Racquet",
    location: "Rajpura, Punjab",
    city: "Rajpura",
    state: "Punjab",
    year: "2024",
    area: "14,500 Sq. Ft.",
    badge: "★ FIP TOURNAMENT SPEC",
    accentColor: "#EA4335",
    image: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "State-of-the-art dual panoramic glass Padel court complex featuring 12mm tempered safety glass, textured monofilament turf, and anti-glare column lighting.",
    specs: {
      surface: "12mm Textured Polyethylene",
      subbase: "Reinforced Concrete M25 Slab",
      certification: "FIP International Grade",
      warranty: "7-Year Structural & Turf",
      timeline: "24 Days"
    },
    features: [
      "12mm panoramic laminated safety glass",
      "Laser-cut robotic electro-galvanized frame",
      "Zero-shadow 8-mast LED lighting array",
      "Integrated electronic scoreboard and dugout"
    ]
  },
  {
    id: "lpu-iaaf-running-track",
    title: "LPU Olympic Synthetic Athletic Track",
    client: "Lovely Professional University",
    category: "Athletics Tracks",
    location: "Phagwara, Punjab",
    city: "Phagwara",
    state: "Punjab",
    year: "2023",
    area: "8 Lanes • 400M Track",
    badge: "★ IAAF CLASS 1 CERTIFIED",
    accentColor: "#FBBC05",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "13mm Full PU sandwich polyurethane athletic track engineered for high-energy force reduction, spike resistance, and Olympic speed training.",
    specs: {
      surface: "13mm Full PU / EPDM Granules",
      subbase: "Porous Asphalt Subbase 100mm",
      certification: "IAAF Class 1 Certified Track",
      warranty: "10-Year UV & Spike Shield",
      timeline: "52 Days"
    },
    features: [
      "Pre-fabricated elastic basal layer",
      "Seamless spray coat with colored virgin EPDM",
      "Precision laser line markings with IAAF tolerances",
      "Integrated steeplechase water jump and long jump pit"
    ]
  },
  {
    id: "dalhousie-school-playground",
    title: "Dalhousie Public School Adventure Zone",
    client: "Dalhousie Public School",
    category: "Kids Playgrounds",
    location: "Dalhousie, Himachal Pradesh",
    city: "Dalhousie",
    state: "Himachal Pradesh",
    year: "2024",
    area: "8,500 Sq. Ft.",
    badge: "★ EN 1176 SAFETY RATED",
    accentColor: "#34A853",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Multilevel hill-slope adventure playground with poured-in-place dual-density EPDM safety flooring, HDPE climbing structures, and inclusive sensory play stations.",
    specs: {
      surface: "35mm Seamless EPDM Rubber",
      subbase: "Geotextile Reinforced Base",
      certification: "EN 1176 & ASTM F1487",
      warranty: "5-Year UV & Play Safe",
      timeline: "18 Days"
    },
    features: [
      "Critical Fall Height (CFH) up to 2.8 meters",
      "Rotomolded non-toxic food-grade LLDPE plastics",
      "Hot-dip galvanized anti-rust structural columns",
      "Custom sensory balance bridges and zip lines"
    ]
  },
  {
    id: "pathways-multisport-arena",
    title: "Pathways World School Cushioned Multi-Arena",
    client: "Pathways International School",
    category: "Multi-Sport Arenas",
    location: "Gurugram, NCR",
    city: "Gurugram",
    state: "Haryana",
    year: "2024",
    area: "22,000 Sq. Ft.",
    badge: "★ 8-LAYER CUSHION ACRYLIC",
    accentColor: "#4285F4",
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Versatile multi-court outdoor stadium supporting Basketball (FIBA specs), Tennis (ITF certified), Volleyball, and 6-a-side Futsal on cushioned acrylic.",
    specs: {
      surface: "8-Layer SBR Cushion Acrylic",
      subbase: "Post-Tensioned Concrete (PT Slab)",
      certification: "ITF Level 3 Medium-Fast",
      warranty: "6-Year Performance Warranty",
      timeline: "28 Days"
    },
    features: [
      "8 resilient rubber cushion binder coats",
      "Anti-skid textured top coat with 100% acrylic resin",
      "Multi-color line layout for 4 simultaneous sports",
      "Hydraulic height-adjustable glass basketball hoops"
    ]
  },
  {
    id: "chandigarh-club-wooden-badminton",
    title: "Chandigarh Sports Complex Indoor Maple Arena",
    client: "Chandigarh Club Sports Wing",
    category: "Indoor Wooden",
    location: "Sector 1, Chandigarh",
    city: "Chandigarh",
    state: "UT",
    year: "2023",
    area: "11,000 Sq. Ft. • 6 Courts",
    badge: "★ BWF GRADE 1 CERTIFIED",
    accentColor: "#EA4335",
    image: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Imported Teak & North American Maple wood sprung flooring with anti-humidity vapor barriers and high-rebound neoprene shock pads for national badminton tournaments.",
    specs: {
      surface: "21mm Hard Maple / Teak Planks",
      subbase: "Dual-Layer Pine Runners + Shockpads",
      certification: "BWF Grade 1 & DIN 18032-2",
      warranty: "10-Year Structural Integrity",
      timeline: "32 Days"
    },
    features: [
      "62% shock absorption to protect athlete knees & ankles",
      "Non-reflective matte polyurethane anti-scratch finish",
      "Moisture-seal polyurethane underlay barrier",
      "Flush-mounted court boundary posts with tensioners"
    ]
  },
  {
    id: "delhi-ncr-box-cricket",
    title: "Apex Arena Rooftop Box Cricket & Futsal",
    client: "Apex Sports Hub",
    category: "Synthetic Turf",
    location: "Noida Sector 62, NCR",
    city: "Noida",
    state: "Uttar Pradesh",
    year: "2024",
    area: "16,000 Sq. Ft.",
    badge: "★ HIGH-RESILIENCE TURF",
    accentColor: "#34A853",
    image: "https://images.unsplash.com/photo-1511886929837-354d827aae26?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1511886929837-354d827aae26?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "High-density 15mm curly turf box cricket pitch with full 360-degree high-tensile net enclosure and automated bowling machine integration.",
    specs: {
      surface: "15mm Curly Dense Polypropylene Turf",
      subbase: "Lightweight Rooftop Drainage Grid",
      certification: "GoPlay Commercial High-Traffic",
      warranty: "6-Year Heavy Wear Warranty",
      timeline: "15 Days"
    },
    features: [
      "High-density crimped yarn for true ball bounce & spin",
      "Full cage enclosure with 2.5mm nylon braided knotless net",
      "Overhead LED floodlight trusses with zero light spillage",
      "Acoustic perimeter padding with custom sponsor branding"
    ]
  },
  {
    id: "heritage-pickleball-hub",
    title: "The Heritage School Championship Pickleball Hub",
    client: "The Heritage Educational Society",
    category: "Padel & Racquet",
    location: "Dehradun, Uttarakhand",
    city: "Dehradun",
    state: "Uttarakhand",
    year: "2024",
    area: "9,600 Sq. Ft. • 4 Courts",
    badge: "★ USA PICKLEBALL SPEC",
    accentColor: "#FBBC05",
    image: "https://images.unsplash.com/photo-1563299796-17596ed6b017?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1563299796-17596ed6b017?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "4-court dedicated tournament Pickleball arena with dual-tone textured acrylic surface, non-glare surface sealers, and center court spectator amphitheater.",
    specs: {
      surface: "5-Layer Textured Acrylic Cushion",
      subbase: "Vapor-Proof Reinforced Asphalt",
      certification: "USA Pickleball Regulation Spec",
      warranty: "5-Year All-Weather Guarantee",
      timeline: "16 Days"
    },
    features: [
      "Two-tone court aesthetic (Pacific Blue & Olive Green)",
      "Heavy-duty 3.0mm steel permanent center posts",
      "Custom anti-glare LED perimeter court lighting",
      "Low impact force reduction system for all ages"
    ]
  }
];

export const PROJECT_CATEGORIES = [
  "All",
  "Synthetic Turf",
  "Padel & Racquet",
  "Athletics Tracks",
  "Kids Playgrounds",
  "Multi-Sport Arenas",
  "Indoor Wooden"
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];
