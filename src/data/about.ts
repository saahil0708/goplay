export interface Milestone {
  year: string;
  title: string;
  badge: string;
  color: string;
  description: string;
  metrics: string;
  image: string;
}

export interface ValuePillar {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  headline: string;
  color: string;
  badge: string;
  tagline: string;
  bullets: string[];
  metric: string;
  metricLabel: string;
}

export const ABOUT_MILESTONES: Milestone[] = [
  {
    year: "2018",
    title: "The Genesis: Tackling Field Quality",
    badge: "FOUNDING YEAR",
    color: "#4285F4",
    description:
      "GoPlay was founded with a single mission: to eliminate poor-quality, injury-prone school playgrounds by introducing certified synthetic turf and shock-absorbing subbases.",
    metrics: "First 15 School Arenas Delivered",
    image: "https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=800&q=80"
  },
  {
    year: "2020",
    title: "In-House PU & Acrylic Manufacturing",
    badge: "FACTORY EXPANSION",
    color: "#EA4335",
    description:
      "Commissioned our dedicated manufacturing plant in Industrial Area Phase 8B, Mohali, enabling complete in-house production of 8-layer cushioned acrylic coatings and virgin EPDM granules.",
    metrics: "100% In-House Material Formulation",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80"
  },
  {
    year: "2022",
    title: "FIFA & IAAF Olympic Certification",
    badge: "GLOBAL STANDARDS",
    color: "#FBBC05",
    description:
      "Delivered championship-grade 11v11 FIFA Quality Pro football fields and 8-lane IAAF Class 1 full PU synthetic running tracks for premier universities across North India.",
    metrics: "50+ Stadiums Across 20 Cities",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80"
  },
  {
    year: "2024",
    title: "Padel & Multi-Sport Arena Revolution",
    badge: "PAN-INDIA EXPANSION",
    color: "#34A853",
    description:
      "Pioneered turnkey panoramic glass Padel court engineering and tournament Pickleball venues while reaching the landmark milestone of 150+ completed sports venues.",
    metrics: "150+ Venues • 1.2M+ Sq. Ft. Installed",
    image: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=800&q=80"
  }
];

export const ABOUT_PILLARS: ValuePillar[] = [
  {
    id: "01",
    code: "TURNKEY",
    title: "Single-Window Accountability",
    subtitle: "Complete Turnkey Solutions",
    headline: "Zero Contractor Friction",
    color: "#4285F4",
    badge: "100% In-House",
    tagline: "One vision. One partner. Complete project execution from raw excavation to stadium-ready handover.",
    bullets: [
      "No multi-vendor coordination headaches or site delays",
      "Unified timeline & single-point 8-year warranty backup",
      "In-house product manufacturing for rigorous quality control",
      "Full laser 3D topographic site survey before civil grading"
    ],
    metric: "100%",
    metricLabel: "In-House Control"
  },
  {
    id: "02",
    code: "STANDARDS",
    title: "International Certifications",
    subtitle: "IAAF, FIFA, BWF & ITF Grade",
    headline: "Certified Performance",
    color: "#EA4335",
    badge: "FIFA · IAAF · ITF",
    tagline: "Bringing Olympic design specifications, non-toxic materials, and certified performance to campuses.",
    bullets: [
      "EN 14904 force-reduction & shock-absorption compliance",
      "UV-resistant & weather-impermeable polymer formulas",
      "Spike-resistant full PU running track spray coatings",
      "FIFA-certified monofilament artificial turf yarn standards"
    ],
    metric: "8-YR",
    metricLabel: "Warranty Backup"
  },
  {
    id: "03",
    code: "BESPOKE",
    title: "Precision Engineering",
    subtitle: "Site & Sport Specific",
    headline: "No Template Layouts",
    color: "#34A853",
    badge: "Bespoke CAD Design",
    tagline: "Every stadium, court, and play area is engineered specifically for your site dimensions and terrain.",
    bullets: [
      "Multi-sport line markings (Basketball + Pickleball + Futsal)",
      "Age-specific play zone elevation and safety turf fall ratings",
      "Custom court RAL colorway selections with anti-glare coatings",
      "Internal sub-surface cellular storm drainage grids"
    ],
    metric: "15+",
    metricLabel: "Sports Modules"
  },
  {
    id: "04",
    code: "SPEED",
    title: "Rapid Execution Velocity",
    subtitle: "Fast-Track Turnaround",
    headline: "On-Time Handover",
    color: "#FBBC05",
    badge: "15-45 Day Builds",
    tagline: "Prefabricated sub-assemblies and synchronized civil crews ensure rapid turnaround without compromising quality.",
    bullets: [
      "Pre-engineered structural framing for Padel & net cages",
      "Automated laser-guided asphalt and concrete grading",
      "Dedicated on-site civil project managers and safety officers",
      "Guaranteed handover milestones backed by SLA contracts"
    ],
    metric: "45+",
    metricLabel: "Cities Covered"
  }
];

export const CERTIFICATION_BADGES = [
  { name: "FIFA Quality Pro", standard: "Football Turf Certification", color: "#4285F4" },
  { name: "IAAF Class 1", standard: "Athletic Running Track", color: "#FBBC05" },
  { name: "BWF Approved", standard: "Indoor Badminton Flooring", color: "#EA4335" },
  { name: "ITF Level 3", standard: "Cushioned Tennis Courts", color: "#34A853" },
  { name: "EN 1176 / ASTM", standard: "Children Playground Safety", color: "#4285F4" },
  { name: "ISO 9001:2015", standard: "Quality Management Certified", color: "#34A853" }
];
