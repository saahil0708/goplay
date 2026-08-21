"use client";

import { useState, useRef, useCallback } from "react";
import Image from "next/image";
import { FadeIn } from "@/components/animations/FadeIn";
import { Sparkles, Trophy, MoveHorizontal, CheckCircle2, ArrowRight, Layers, Clock } from "lucide-react";
import Link from "next/link";

interface TransformationCase {
  id: string;
  title: string;
  category: string;
  location: string;
  timeline: string;
  beforeImage: string;
  afterImage: string;
  beforeLabel: string;
  afterLabel: string;
  accentColor: string;
  stats: {
    area: string;
    subbaseWork: string;
    finalSurface: string;
    warranty: string;
  };
  highlights: string[];
}

const TRANSFORMATION_CASES: TransformationCase[] = [
  {
    id: "padel-complex",
    title: "Chitkara University Padel Arena Transformation",
    category: "Padel Courts",
    location: "Rajpura, Punjab",
    timeline: "24 Days",
    accentColor: "#EA4335",
    beforeImage: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80", // Raw construction site / earthwork
    afterImage: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=1200&q=80", // Finished panoramic court
    beforeLabel: "BEFORE: Barren Rocky Soil Ground",
    afterLabel: "AFTER: Dual Panoramic Glass Padel Arena",
    stats: {
      area: "14,500 Sq. Ft.",
      subbaseWork: "M25 Reinforced Concrete Slab + Drainage",
      finalSurface: "12mm Textured Monofilament Turf",
      warranty: "7-Year Full Warranty"
    },
    highlights: [
      "Excavated and leveled 1.5m uneven terrain",
      "Poured high-load vibration-damped concrete foundation",
      "Installed 12mm panoramic laminated tempered glass",
      "Integrated 8-column zero-shadow LED floodlights"
    ]
  },
  {
    id: "fifa-stadium",
    title: "Plaksha University FIFA 11v11 Stadium",
    category: "Synthetic Turf",
    location: "Mohali, Punjab",
    timeline: "38 Days",
    accentColor: "#4285F4",
    beforeImage: "https://images.unsplash.com/photo-1590486803833-1c5dc8ddd4c8?auto=format&fit=crop&w=1200&q=80", // Raw excavation / dirt ground
    afterImage: "https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=1200&q=80", // Green stadium turf
    beforeLabel: "BEFORE: Uneven Red Muddy Field",
    afterLabel: "AFTER: FIFA Quality Pro Championship Ground",
    stats: {
      area: "42,000 Sq. Ft.",
      subbaseWork: "Laser-Graded Crushed Aggregate Subbase",
      finalSurface: "50mm Spine Monofilament PE Turf",
      warranty: "8-Year All-Weather Guarantee"
    },
    highlights: [
      "Sub-surface herringbone perforated drainage pipe system",
      "3-tier graded dynamic aggregate base with geotextile",
      "12,000 Dtex UV-resistant monofilament fibers with silica infill",
      "Heavy-duty 6m perimeter ball-stop netting"
    ]
  },
  {
    id: "school-playground",
    title: "Dalhousie Public School Mountain Playground",
    category: "Kids Playgrounds",
    location: "Dalhousie, HP",
    timeline: "18 Days",
    accentColor: "#34A853",
    beforeImage: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=1200&q=80", // Sloped mountain ground
    afterImage: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80", // Colorful EPDM safety playground
    beforeLabel: "BEFORE: Dangerous Rocky Hill Slope",
    afterLabel: "AFTER: EN 1176 Certified EPDM Safety Zone",
    stats: {
      area: "8,500 Sq. Ft.",
      subbaseWork: "Terraced Retaining Walls & Anti-Erosion Base",
      finalSurface: "35mm Seamless Dual-Density EPDM Rubber",
      warranty: "5-Year UV & Safety Shield"
    },
    highlights: [
      "Civil retaining structures to prevent Himalayan mud erosion",
      "Dual-layer shockpad providing Critical Fall Height up to 2.8m",
      "Virgin non-toxic rotomolded play modules with anti-rust columns",
      "Multi-sensory color-mapped puzzle floor layouts"
    ]
  }
];

export default function TransformationShowcase() {
  const [activeCaseIndex, setActiveCaseIndex] = useState<number>(0);
  const [sliderPosition, setSliderPosition] = useState<number>(50); // percentage 0 - 100
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const activeCase = TRANSFORMATION_CASES[activeCaseIndex];

  const handleMove = useCallback(
    (clientX: number) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      const percent = Math.max(0, Math.min(100, (x / rect.width) * 100));
      setSliderPosition(percent);
    },
    []
  );

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isDragging) {
      handleMove(e.clientX);
    }
  };

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    handleMove(e.clientX);
  };

  return (
    <section className="w-full py-16 sm:py-24 bg-[#FFF8F2] relative font-flexa text-[#09090B] overflow-hidden">
      
      {/* Ambient Blobs */}
      <div className="absolute top-1/3 right-[-10%] w-[500px] h-[500px] bg-[#34A853]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-[-10%] w-[500px] h-[500px] bg-[#4285F4]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full max-w-[1400px] mx-auto px-6 relative z-10">

        {/* Section Header */}
        <FadeIn direction="up" delay={0.1}>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl border-3 border-[#09090B] bg-[#EA4335] text-white shadow-[3px_3px_0px_#09090B] mb-3 -rotate-1 font-bold">
                <Trophy size={16} className="text-white" />
                <span className="font-bebas text-sm tracking-widest uppercase mt-0.5">
                  ★ TURNKEY SITE TRANSFORMATIONS ★
                </span>
              </div>
              <h2 className="font-bebas text-4xl sm:text-6xl lg:text-7xl text-[#09090B] uppercase tracking-tight leading-none">
                FROM RAW GROUND TO{" "}
                <span className="relative inline-block text-[#34A853]">
                  CHAMPIONSHIP ARENA.
                  <svg className="absolute -bottom-2 left-0 w-full h-3 fill-none text-[#34A853]" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M1,7c16-1.5,33-3.2,49-3.3c15,0,30,1.4,45,3.3" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                </span>
              </h2>
            </div>
            <p className="text-gray-800 text-base sm:text-lg max-w-lg font-medium leading-relaxed">
              Drag the interactive slider below to inspect how GoPlay civil engineers transform <span className="font-bold text-[#EA4335]">unpaved raw earth</span> into <span className="font-bold text-[#34A853]">certified tournament venues</span> in under 40 days.
            </p>
          </div>

          {/* Project Switcher Tabs */}
          <div className="flex items-center gap-3 overflow-x-auto pb-4 pt-1 no-scrollbar mb-8">
            {TRANSFORMATION_CASES.map((item, idx) => {
              const isActive = activeCaseIndex === idx;
              return (
                <button
                  key={item.id}
                  type="button"
                  suppressHydrationWarning
                  onClick={() => {
                    setActiveCaseIndex(idx);
                    setSliderPosition(50); // Reset slider to center
                  }}
                  className={`shrink-0 inline-flex items-center gap-2.5 px-6 py-3 rounded-2xl border-3 font-bebas text-base sm:text-xl tracking-wider uppercase transition-all duration-200 ${
                    isActive
                      ? "bg-white text-[#09090B] border-[#09090B] shadow-[5px_5px_0px_#09090B] -translate-y-1 font-bold"
                      : "bg-white/60 text-gray-700 border-[#09090B]/60 shadow-[2px_2px_0px_#09090B] hover:bg-white hover:text-[#09090B] hover:border-[#09090B]"
                  }`}
                >
                  <span
                    className="w-3 h-3 rounded-full border border-[#09090B]"
                    style={{ backgroundColor: item.accentColor }}
                  />
                  <span>{item.category}: {item.location}</span>
                </button>
              );
            })}
          </div>
        </FadeIn>

        {/* ── INTERACTIVE BEFORE/AFTER SLIDER BOX ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Visual Drag Comparison (7 cols) */}
          <div className="lg:col-span-7 flex flex-col">
            <div
              ref={containerRef}
              onClick={handleClick}
              onMouseDown={() => setIsDragging(true)}
              onMouseUp={() => setIsDragging(false)}
              onMouseLeave={() => setIsDragging(false)}
              onMouseMove={handleMouseMove}
              onTouchMove={handleTouchMove}
              className="relative w-full h-[360px] sm:h-[480px] rounded-3xl border-4 border-[#09090B] shadow-[8px_8px_0px_#09090B] overflow-hidden select-none cursor-ew-resize bg-black"
            >
              {/* AFTER Image (Full background) */}
              <Image
                src={activeCase.afterImage}
                alt={activeCase.afterLabel}
                fill
                sizes="(max-width: 1024px) 100vw, 700px"
                className="object-cover pointer-events-none"
              />

              {/* Top Right AFTER Badge */}
              <div className="absolute top-4 right-4 z-20 pointer-events-none">
                <span className="px-3.5 py-1.5 rounded-xl border-2 border-[#09090B] bg-[#34A853] text-white font-bebas text-sm sm:text-base tracking-wider uppercase font-bold shadow-[3px_3px_0px_#09090B]">
                  ★ AFTER: COMPLETED ARENA
                </span>
              </div>

              {/* BEFORE Image (Clipped overlay) */}
              <div
                className="absolute inset-y-0 left-0 overflow-hidden pointer-events-none"
                style={{ width: `${sliderPosition}%` }}
              >
                <img
                  src={activeCase.beforeImage}
                  alt={activeCase.beforeLabel}
                  className="absolute inset-y-0 left-0 h-full object-cover pointer-events-none"
                  style={{
                    width: containerRef.current ? `${containerRef.current.clientWidth}px` : "100%",
                    maxWidth: "none"
                  }}
                />
                
                {/* Top Left BEFORE Badge */}
                <div className="absolute top-4 left-4 z-20">
                  <span className="px-3.5 py-1.5 rounded-xl border-2 border-[#09090B] bg-[#09090B] text-white font-bebas text-sm sm:text-base tracking-wider uppercase font-bold shadow-[3px_3px_0px_#4285F4]">
                    BEFORE: RAW SITE
                  </span>
                </div>
              </div>

              {/* Vertical Divider Line & Handle */}
              <div
                className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)] z-30 pointer-events-none"
                style={{ left: `${sliderPosition}%` }}
              >
                {/* Center Circular Drag Handle */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#FBBC05] border-3 border-[#09090B] shadow-[3px_3px_0px_#09090B] flex items-center justify-center text-[#09090B] font-bold">
                  <MoveHorizontal size={22} />
                </div>
              </div>

              {/* Bottom Drag Instruction Hint */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 pointer-events-none bg-[#09090B]/80 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/20 text-white text-xs font-bold flex items-center gap-2">
                <MoveHorizontal size={14} className="text-[#FBBC05]" />
                <span>Drag left / right to compare</span>
              </div>
            </div>

            {/* Sub-bar Labels */}
            <div className="flex items-center justify-between px-2 pt-3 text-xs font-bold text-gray-600">
              <span>◄ {activeCase.beforeLabel}</span>
              <span>{activeCase.afterLabel} ►</span>
            </div>
          </div>

          {/* Transformation Technical Data Card (5 cols) */}
          <div className="lg:col-span-5 bg-white border-4 border-[#09090B] rounded-3xl shadow-[8px_8px_0px_#09090B] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              {/* Header Badge */}
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">
                  LOCATION: {activeCase.location}
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-xl bg-[#4285F4] text-white border-2 border-[#09090B] font-bebas text-xs tracking-wider shadow-[2px_2px_0px_#09090B]">
                  <Clock size={12} />
                  {activeCase.timeline} TURNAROUND
                </span>
              </div>

              <h3 className="font-bebas text-3xl sm:text-4xl text-[#09090B] tracking-wide leading-tight">
                {activeCase.title}
              </h3>

              {/* 4-Block Engineering Summary */}
              <div className="grid grid-cols-2 gap-3 mt-6">
                <div className="p-3.5 rounded-2xl bg-[#FFF8F2] border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B]">
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Scope Area</span>
                  <span className="font-bebas text-lg text-[#09090B] font-bold block mt-0.5">{activeCase.stats.area}</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#FFF8F2] border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B]">
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Warranty</span>
                  <span className="font-bebas text-lg text-[#34A853] font-bold block mt-0.5">{activeCase.stats.warranty}</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#FFF8F2] border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B] col-span-2">
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Civil &amp; Subbase Work</span>
                  <span className="font-flexa text-xs font-bold text-[#09090B] block mt-0.5">{activeCase.stats.subbaseWork}</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#FFF8F2] border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B] col-span-2">
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Installed Surface</span>
                  <span className="font-flexa text-xs font-bold text-[#4285F4] block mt-0.5">{activeCase.stats.finalSurface}</span>
                </div>
              </div>

              {/* Execution Steps */}
              <div className="mt-6 space-y-2">
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider block">
                  Key Engineering Milestones:
                </span>
                {activeCase.highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs font-semibold text-gray-800">
                    <CheckCircle2 size={16} className="text-[#34A853] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Button */}
            <div className="pt-6 mt-6 border-t-2 border-[#09090B]/20">
              <Link
                href="#contact"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#34A853] text-white border-3 border-[#09090B] shadow-[4px_4px_0px_#09090B] font-bebas text-xl tracking-wider hover:bg-[#4285F4] hover:shadow-[2px_2px_0px_#09090B] hover:translate-x-0.5 hover:translate-y-0.5 transition-all font-bold"
              >
                <span>TRANSFORM YOUR SITE</span>
                <ArrowRight size={18} />
              </Link>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
