"use client";

import { useState } from "react";
import { FadeIn } from "@/components/animations/FadeIn";
import { Sparkles } from "lucide-react";

interface FanCard {
  id: string;
  year: string;
  title: string;
  phase: string;
  tagline: string;
  description: string;
  bgClass: string;
  textClass: string;
  yearColorClass: string;
  badgeBgClass: string;
  badgeTextClass: string;
  baseRotate: number;
  baseTranslateX: number;
  baseTranslateY: number;
  metric: string;
  deliverable: string;
}

const FAN_CARDS: FanCard[] = [
  {
    id: "2018",
    year: "2018",
    phase: "PHASE 01 // GENESIS",
    title: "The Genesis Vision",
    tagline: "Turf & Playground Safety",
    description:
      "GoPlay was founded in Mohali with a mission to eliminate unpaved gravel ground injuries across Indian schools by engineering monofilament synthetic turf.",
    bgClass: "bg-[#09090B]",
    textClass: "text-white",
    yearColorClass: "text-white/20",
    badgeBgClass: "bg-white/20",
    badgeTextClass: "text-white",
    baseRotate: -46,
    baseTranslateX: -270,
    baseTranslateY: 75,
    metric: "15 School Stadiums",
    deliverable: "50mm Monofilament PE Turf with dynamic subbase"
  },
  {
    id: "2020",
    year: "2020",
    phase: "PHASE 02 // FACTORY",
    title: "In-House Chemical Lab",
    tagline: "Mohali Plant Commissioning",
    description:
      "Constructed our chemical synthesis & tufting facility in Mohali. Began in-house compounding of 8-layer cushioned acrylic resin & virgin EPDM granules.",
    bgClass: "bg-[#FBBC05]",
    textClass: "text-[#09090B]",
    yearColorClass: "text-[#09090B]/20",
    badgeBgClass: "bg-[#09090B]",
    badgeTextClass: "text-white",
    baseRotate: -23,
    baseTranslateX: -135,
    baseTranslateY: 22,
    metric: "100% In-House Chemistry",
    deliverable: "Zero broker markups & ISO 9001 quality audits"
  },
  {
    id: "2022",
    year: "2022",
    phase: "PHASE 03 // OLYMPIC",
    title: "FIFA & IAAF Standards",
    tagline: "Olympic Speed & Shock Reduction",
    description:
      "Delivered 11v11 FIFA Quality Pro stadiums and 8-lane IAAF Class 1 full PU running tracks for top universities with certified 62% athletic force reduction.",
    bgClass: "bg-[#4285F4]",
    textClass: "text-white",
    yearColorClass: "text-white/25",
    badgeBgClass: "bg-[#09090B]",
    badgeTextClass: "text-white",
    baseRotate: 0,
    baseTranslateX: 0,
    baseTranslateY: 0,
    metric: "IAAF Class 1 & FIFA Pro",
    deliverable: "62% force reduction & 180mm/hr cellular drainage"
  },
  {
    id: "2024",
    year: "2024",
    phase: "PHASE 04 // PADEL",
    title: "Padel Arena Boom",
    tagline: "Panoramic Glass Engineering",
    description:
      "Pioneered turnkey panoramic glass Padel court complexes and tournament Pickleball venues, crossing the landmark milestone of 150+ completed facilities.",
    bgClass: "bg-[#34A853]",
    textClass: "text-white",
    yearColorClass: "text-white/25",
    badgeBgClass: "bg-[#09090B]",
    badgeTextClass: "text-white",
    baseRotate: 23,
    baseTranslateX: 135,
    baseTranslateY: 22,
    metric: "150+ Venues Across India",
    deliverable: "12mm tempered safety glass & M25 PT concrete base"
  },
  {
    id: "2025",
    year: "2025+",
    phase: "PHASE 05 // EXPANSION",
    title: "Pan-India Dominance",
    tagline: "15-Module Turnkey Authority",
    description:
      "Active operations spanning 12 Indian states and 45+ cities with complete single-window turnkey execution from raw earth excavation to LED floodlighting.",
    bgClass: "bg-[#EA4335]",
    textClass: "text-white",
    yearColorClass: "text-white/25",
    badgeBgClass: "bg-white",
    badgeTextClass: "text-[#09090B]",
    baseRotate: 46,
    baseTranslateX: 270,
    baseTranslateY: 75,
    metric: "1.2M+ Sq. Ft. Installed",
    deliverable: "8-Year comprehensive single-window SLA warranty"
  }
];

export default function AboutTimeline() {
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);
  const [activeCardId, setActiveCardId] = useState<string>("2022");

  return (
    <section id="chronology-fan" className="w-full pt-12 sm:pt-16 pb-28 sm:pb-36 lg:pb-44 bg-[#FFF8F2] relative font-flexa text-[#09090B] overflow-hidden">
      
      {/* Subtle Ambient Multi-Color Glows */}
      <div className="absolute top-1/2 left-[-8%] w-[550px] h-[550px] bg-[#4285F4]/12 rounded-full blur-[160px] pointer-events-none -translate-y-1/2" />
      <div className="absolute top-1/2 right-[-8%] w-[550px] h-[550px] bg-[#34A853]/12 rounded-full blur-[160px] pointer-events-none -translate-y-1/2" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[450px] h-[450px] bg-[#FBBC05]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full max-w-[1360px] mx-auto px-6 relative z-10 text-center">

        {/* ── COMPACT HEADER & SUBHEADING ── */}
        <FadeIn direction="up" delay={0.1}>
          <div className="max-w-3xl mx-auto mb-6 sm:mb-8 select-none">
            
            {/* Section Badge */}
            <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-xl border-3 border-[#09090B] bg-[#FBBC05] text-[#09090B] shadow-[4px_4px_0px_#09090B] mb-3 -rotate-1 font-bold hover:rotate-0 transition-transform">
              <Sparkles size={18} className="text-[#09090B]" />
              <span className="font-bebas text-sm sm:text-base tracking-widest uppercase mt-0.5">
                ★ SECTION 03 • CHRONOLOGY OF INNOVATION ★
              </span>
            </div>

            {/* Enhanced Bold Headline */}
            <h2 className="font-bebas text-4xl sm:text-6xl lg:text-7xl text-[#09090B] uppercase tracking-tight leading-none mb-3">
              CHRONOLOGY OF{" "}
              <span className="relative inline-block text-[#4285F4]">
                INNOVATION &amp; EXPANSION
                <svg className="absolute -bottom-2 sm:-bottom-3 left-0 w-full h-3 sm:h-4 fill-none text-[#4285F4]" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M1,7c16-1.5,33-3.2,49-3.3c15,0,30,1.4,45,3.3" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
                </svg>
              </span>
            </h2>

            {/* Rich Enhanced Subheading */}
            <p className="text-gray-800 text-base sm:text-lg font-medium leading-relaxed max-w-2xl mx-auto">
              Explore our 7-year engineering evolution across <span className="text-[#4285F4] font-bold">150+ stadium builds</span>, <span className="text-[#EA4335] font-bold">in-house chemical synthesis</span>, and <span className="text-[#34A853] font-bold">Olympic-grade sports certifications</span> nationwide.
            </p>
          </div>
        </FadeIn>

        {/* ── CHINESE FAN DECK (PROMINENT EPICENTRE PIVOT ON TOP) ── */}
        <div className="relative w-full max-w-[1240px] mx-auto h-[480px] sm:h-[540px] md:h-[580px] flex items-center justify-center select-none pt-2">
          
          {/* 5 Fanned Radial Milestone Blades */}
          <div className="relative w-full h-full flex items-center justify-center">
            {FAN_CARDS.map((card, index) => {
              const isHovered = hoveredCardId === card.id;
              const isActive = activeCardId === card.id && !hoveredCardId;

              // Calculate wide fan rotation & translation for responsiveness
              const rotation = isHovered ? card.baseRotate * 0.2 : card.baseRotate;
              const translateY = isHovered ? card.baseTranslateY - 65 : card.baseTranslateY;
              const scale = isHovered ? 1.1 : isActive ? 1.03 : 1;
              const zIndex = isHovered ? 60 : isActive ? 45 : 10 + index;

              return (
                <div
                  key={card.id}
                  onMouseEnter={() => setHoveredCardId(card.id)}
                  onMouseLeave={() => setHoveredCardId(null)}
                  onClick={() => setActiveCardId(card.id)}
                  className={`absolute w-[215px] sm:w-[250px] md:w-[275px] h-[330px] sm:h-[390px] md:h-[420px] rounded-[32px] p-6 sm:p-7 border-4 border-[#09090B] cursor-pointer transition-all duration-300 ease-out origin-bottom flex flex-col justify-between ${card.bgClass} ${card.textClass}`}
                  style={{
                    transform: `translateX(${card.baseTranslateX}px) translateY(${translateY}px) rotate(${rotation}deg) scale(${scale})`,
                    zIndex: zIndex,
                    boxShadow: isHovered
                      ? "14px 14px 0px #09090B, 0 25px 40px rgba(0,0,0,0.2)"
                      : "6px 6px 0px #09090B"
                  }}
                >
                  {/* Top: Year Pill & Phase Badge */}
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className={`px-2.5 py-0.5 rounded-lg text-[10px] font-bold uppercase font-mono border border-[#09090B] ${card.badgeBgClass} ${card.badgeTextClass}`}>
                        {card.year}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-wider opacity-70 font-mono">
                        {card.phase.split("//")[0]}
                      </span>
                    </div>

                    <div className={`font-bebas text-5xl sm:text-6xl md:text-7xl font-bold leading-none select-none ${card.yearColorClass}`}>
                      {card.year}
                    </div>
                  </div>

                  {/* Body: Title & Description */}
                  <div className="space-y-2 relative z-10 text-left">
                    <h3 className="font-bebas text-2xl sm:text-3xl leading-tight uppercase tracking-wide">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-medium leading-relaxed line-clamp-4 opacity-95">
                      {card.description}
                    </p>
                  </div>

                  {/* Bottom: Metric Tag */}
                  <div className="pt-3 border-t border-current/20 flex items-center justify-between text-left">
                    <span className="text-[11px] font-bold tracking-tight uppercase truncate">
                      ★ {card.metric}
                    </span>
                  </div>

                </div>
              );
            })}
          </div>

          {/* ── EPICENTRE OF THE FAN (PROMINENTLY ON TOP OF ALL CARDS) ── */}
          <div className="absolute bottom-2 sm:bottom-4 left-1/2 -translate-x-1/2 z-[70] flex flex-col items-center pointer-events-none">
            <div className="w-11 h-11 rounded-full bg-[#FBBC05] border-4 border-[#09090B] shadow-[4px_4px_0px_#09090B] flex items-center justify-center">
              <div className="w-4 h-4 rounded-full bg-[#09090B] shadow-inner" />
            </div>
            <span className="font-mono text-[11px] font-bold text-[#09090B] uppercase tracking-widest mt-1.5 bg-white px-2.5 py-0.5 rounded-md border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B]">
              EST. 2018 PIVOT
            </span>
          </div>

        </div>

      </div>

    </section>
  );
}
