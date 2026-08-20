"use client";

import { FadeIn } from "@/components/animations/FadeIn";
import { Sparkles } from "lucide-react";

interface PillarItem {
  id: string;
  number: string;
  code: string;
  title: string;
  tag: string;
  description: React.ReactNode;
  isFilled: boolean;
  color: string;
  bgClass: string;
  textClass: string;
  descClass: string;
  numberColorClass: string;
  borderColorClass: string;
  shadowClass: string;
}

const PILLARS_DATA: PillarItem[] = [
  {
    id: "01",
    number: "01",
    code: "PIL-01 // TURNKEY",
    tag: "ZERO FRICTION",
    title: "SINGLE-WINDOW TURNKEY ACCOUNTABILITY",
    color: "#4285F4",
    isFilled: false,
    bgClass: "bg-transparent",
    textClass: "text-[#09090B]",
    descClass: "text-gray-700",
    numberColorClass: "text-[#09090B]/12",
    borderColorClass: "border-transparent",
    shadowClass: "shadow-none",
    description: (
      <>
        No multi-vendor finger-pointing or coordination delays. One engineering partner manages{" "}
        <strong className="text-[#09090B] font-bold">laser site surveys</strong>,{" "}
        <strong className="text-[#4285F4] font-bold">dynamic subbase grading</strong>, synthetic turf, cushioned acrylic, fencing, and floodlights under a single{" "}
        <strong className="text-[#09090B] font-bold">8-year warranty backup</strong>.
      </>
    )
  },
  {
    id: "02",
    number: "02",
    code: "PIL-02 // GLOBAL-STD",
    tag: "GLOBAL GRADE",
    title: "INTERNATIONAL CERTIFIED STANDARDS",
    color: "#4285F4",
    isFilled: true,
    bgClass: "bg-[#4285F4]",
    textClass: "text-white",
    descClass: "text-white/90",
    numberColorClass: "text-white/20",
    borderColorClass: "border-4 border-[#09090B]",
    shadowClass: "shadow-[8px_8px_0px_#09090B]",
    description: (
      <>
        Every surface adheres strictly to{" "}
        <strong className="text-[#FBBC05] font-bold">FIFA Quality Pro</strong> shock-absorption,{" "}
        <strong className="text-white font-bold underline decoration-[#FBBC05] decoration-2 underline-offset-2">IAAF Class 1</strong> spike-resistance, BWF wooden elasticity, and{" "}
        <strong className="text-white font-bold">EN 1176 safety standards</strong> to protect student joints and athlete ligaments.
      </>
    )
  },
  {
    id: "03",
    number: "03",
    code: "PIL-03 // FACTORY",
    tag: "IN-HOUSE PLANT",
    title: "DIRECT CHEMICAL & TURF MANUFACTURING",
    color: "#EA4335",
    isFilled: false,
    bgClass: "bg-transparent",
    textClass: "text-[#09090B]",
    descClass: "text-gray-700",
    numberColorClass: "text-[#09090B]/12",
    borderColorClass: "border-transparent",
    shadowClass: "shadow-none",
    description: (
      <>
        Direct in-house formulation of{" "}
        <strong className="text-[#EA4335] font-bold">8-layer cushioned acrylic resin</strong>, virgin non-toxic EPDM granules, and{" "}
        <strong className="text-[#09090B] font-bold">12,000 Dtex spine monofilament turf</strong> in Mohali, Punjab with{" "}
        <strong className="text-[#09090B] font-bold">zero middleman markups</strong>.
      </>
    )
  },
  {
    id: "04",
    number: "04",
    code: "PIL-04 // VELOCITY",
    tag: "15-45 DAYS",
    title: "PRECISION ENGINEERING & RAPID BUILDS",
    color: "#34A853",
    isFilled: true,
    bgClass: "bg-[#34A853]",
    textClass: "text-white",
    descClass: "text-white/90",
    numberColorClass: "text-white/20",
    borderColorClass: "border-4 border-[#09090B]",
    shadowClass: "shadow-[8px_8px_0px_#09090B]",
    description: (
      <>
        Site-specific CAD layout modeling,{" "}
        <strong className="text-[#FBBC05] font-bold">internal cellular storm drainage</strong>, and synchronized civil crews delivering tournament-ready arenas in guaranteed{" "}
        <strong className="text-white font-bold underline decoration-[#FBBC05] decoration-2 underline-offset-2">15 to 45 day turnarounds</strong>.
      </>
    )
  }
];

export default function AboutPillars() {
  return (
    <section id="pillars" className="w-full py-16 sm:py-24 bg-[#FFF8F2] relative font-flexa text-[#09090B] overflow-hidden">
      
      {/* Ambient Multi-Color Glows */}
      <div className="absolute top-1/2 left-[-8%] w-[500px] h-[500px] bg-[#4285F4]/10 rounded-full blur-[160px] pointer-events-none -translate-y-1/2" />
      <div className="absolute top-1/2 right-[-8%] w-[500px] h-[500px] bg-[#34A853]/10 rounded-full blur-[160px] pointer-events-none -translate-y-1/2" />

      <div className="w-full max-w-[1400px] mx-auto px-6 relative z-10">

        {/* Section Header */}
        <FadeIn direction="up" delay={0.1}>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl border-3 border-[#09090B] bg-[#34A853] text-white shadow-[3px_3px_0px_#09090B] mb-3 -rotate-1 font-bold">
                <Sparkles size={16} />
                <span className="font-bebas text-sm tracking-widest uppercase mt-0.5">
                  ★ THE 4 CORE FOUNDATIONS ★
                </span>
              </div>
              <h2 className="font-bebas text-4xl sm:text-6xl lg:text-7xl text-[#09090B] uppercase tracking-tight leading-none">
                4 PILLARS OF OUR CRAFT
              </h2>
            </div>
            
            {/* Enhanced Subheading */}
            <p className="text-gray-800 text-base sm:text-lg max-w-lg font-medium leading-relaxed">
              Architected for <span className="text-[#4285F4] font-bold">single-window turnkey accountability</span>, <span className="text-[#EA4335] font-bold">FIFA &amp; IAAF certifications</span>, and <span className="text-[#34A853] font-bold">in-house factory control</span> across 45+ cities nationwide.
            </p>
          </div>
        </FadeIn>

        {/* ── 4 TALL VERTICAL PILLARS (COL 1 & 3 TRANSPARENT, COL 2 & 4 WITH SOLID BLACK OFFSET SHAPE) ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 items-stretch">
          {PILLARS_DATA.map((pillar, index) => (
            <FadeIn key={pillar.id} direction="up" delay={0.08 * (index + 1)}>
              <div
                className={`relative rounded-[32px] p-7 sm:p-9 flex flex-col justify-between h-full min-h-[500px] sm:min-h-[540px] transition-all duration-300 group overflow-hidden ${
                  pillar.isFilled
                    ? `${pillar.borderColorClass} ${pillar.bgClass} ${pillar.shadowClass} hover:-translate-y-2`
                    : `bg-transparent hover:-translate-y-1`
                }`}
              >
                {/* ── MASSIVE WATERMARK NUMBER ── */}
                <div
                  className={`absolute -top-3 sm:-top-5 right-2 sm:right-3 font-bebas text-[160px] sm:text-[200px] lg:text-[220px] font-bold leading-none select-none pointer-events-none ${pillar.numberColorClass} transition-transform group-hover:scale-105 duration-300`}
                >
                  {pillar.number}
                </div>

                {/* Top Code Tag */}
                <div className="relative z-10 mb-10">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[11px] font-bold uppercase tracking-widest font-mono ${
                        pillar.isFilled ? "text-white/80" : "text-gray-500"
                      }`}
                    >
                      {pillar.code}
                    </span>
                    <span
                      className={`px-3 py-1 text-[10px] font-bold uppercase rounded-xl border-2 ${
                        pillar.isFilled
                          ? "bg-white/20 border-white/40 text-white backdrop-blur-sm"
                          : "bg-white border-[#09090B] text-[#09090B] shadow-[2px_2px_0px_#09090B]"
                      }`}
                    >
                      {pillar.tag}
                    </span>
                  </div>
                </div>

                {/* Main Content: Title & Description */}
                <div className="relative z-10 mt-auto space-y-4">
                  <h3
                    className={`font-bebas text-2xl sm:text-3xl lg:text-[32px] tracking-wide uppercase leading-tight ${pillar.textClass}`}
                  >
                    {pillar.title}
                  </h3>

                  <p
                    className={`text-xs sm:text-sm font-medium leading-relaxed ${pillar.descClass}`}
                  >
                    {pillar.description}
                  </p>
                </div>

              </div>
            </FadeIn>
          ))}
        </div>

      </div>

    </section>
  );
}
