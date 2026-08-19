"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeIn } from "@/components/animations/FadeIn";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function FlooringSection() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const systems = [
    {
      code: "HPU-500",
      name: "HPU-500 Sports",
      tagline: "Outdoor 8-layer cushion flooring with hybrid water-based PU top layers, in 12 court colourways.",
      color: "#FF5722",
      category: "Tennis Courts",
      image: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=1600&q=80",
      sports: ["Tennis Courts", "Anti-slip", "UV Resistant", "Eco Friendly"],
      specs: [
        { label: "System Type", value: "Hybrid Water-Based PU" },
        { label: "Layers", value: "8-Layer Cushion System" },
        { label: "Colour Options", value: "12 Court Colourways" },
        { label: "Surface", value: "Outdoor Use" },
        { label: "Profile", value: "Anti-slip, UV Resistant" },
        { label: "Eco", value: "Eco Friendly Formula" },
      ],
      highlight: "Anti-slip · UV Resistant",
    },
    {
      code: "FLEXLIFE",
      name: "Flexlife Floor",
      tagline: "XPU sheet cushion safety flooring rated for critical fall heights of 1’–3’, in 20 colours.",
      color: "#22D3EE",
      category: "Playgrounds & Water Parks",
      image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1600&q=80",
      sports: ["Playgrounds", "Water Parks", "Fall-height Safe", "Water Impermeable"],
      specs: [
        { label: "System Type", value: "XPU Sheet Cushion" },
        { label: "Fall Rating", value: "Critical Fall Ht 1’–3’" },
        { label: "Colour Options", value: "20 Colours" },
        { label: "Water", value: "Water Impermeable" },
        { label: "Safety", value: "Fall-height Certified" },
        { label: "Surface", value: "Anti-slip" },
      ],
      highlight: "Fall-height Safe",
    },
    {
      code: "ECCOFAST",
      name: "Eccofast Track",
      tagline: "EPDM base with hybrid water-borne PU spray coat for jogging, running and practice tracks.",
      color: "#A3E635",
      category: "Running & Jogging Tracks",
      image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1600&q=80",
      sports: ["Running Tracks", "Jogging Tracks", "Practice Tracks", "Eco Friendly"],
      specs: [
        { label: "System Type", value: "EPDM + Water-Borne PU" },
        { label: "Application", value: "Spray-Coat Finish" },
        { label: "Use", value: "Jogging, Running, Practice" },
        { label: "Eco", value: "Eco Friendly" },
        { label: "Weather", value: "UV Resistant" },
        { label: "Maintenance", value: "Easy Clean" },
      ],
      highlight: "Eco Friendly",
    },
    {
      code: "PRO-FLEX",
      name: "Pro-Flex Sports",
      tagline: "Outdoor-indoor ultra-cushion XPU sheet flooring with a unique system to soften high-jump impact.",
      color: "#FACC15",
      category: "Volleyball · Basketball · Badminton",
      image: "https://images.unsplash.com/photo-1505666287802-931dc83948e9?auto=format&fit=crop&w=1600&q=80",
      sports: ["Volleyball", "Basketball", "Badminton", "Multi-sport"],
      specs: [
        { label: "System Type", value: "Ultra-Cushion XPU Sheet" },
        { label: "Sports", value: "Volleyball · Basketball · Badminton" },
        { label: "Environment", value: "Outdoor & Indoor" },
        { label: "Impact", value: "High-Jump Softening System" },
        { label: "Safety", value: "Anti-slip" },
        { label: "Eco", value: "Eco Friendly" },
      ],
      highlight: "Multi-sport",
    },
    {
      code: "CYTRO",
      name: "Cytro Tracks",
      tagline: "Acrylic polymer flooring built to take the load of skate wheels and bicycle tyres, lane after lane.",
      color: "#FF5722",
      category: "Bicycle & Roller Skating Lanes",
      image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1600&q=80",
      sports: ["Bicycle Lanes", "Roller Skating", "Weather Resistant", "Stable Colours"],
      specs: [
        { label: "System Type", value: "Acrylic Polymer" },
        { label: "Load Rating", value: "Skate Wheels & Bike Tyres" },
        { label: "Durability", value: "Weather Resistant" },
        { label: "Colour", value: "Stable, Fade-proof" },
        { label: "Maintenance", value: "Easy Clean" },
        { label: "Use", value: "Lanes, Tracks, Paths" },
      ],
      highlight: "Weather Resistant",
    },
  ];

  return (
    <section className="w-full py-24 bg-[#F9F9FB] relative overflow-hidden font-flexa">

      {/* Ambient blobs */}
      <div className="absolute top-0 right-[-10%] w-[500px] h-[500px] bg-[#22D3EE]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-[-10%] w-[500px] h-[500px] bg-[#A3E635]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-[1400px] mx-auto px-6 relative z-10">

        {/* Section Header */}
        <div className="mb-16">
          <FadeIn direction="up" delay={0.1}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl border-2 border-[#09090B]/10 bg-white shadow-sm mb-4">
              <span className="text-[#09090B] font-bebas text-sm tracking-widest uppercase">GoPlay Flooring Systems</span>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
              <div>
                <p className="font-bebas text-lg tracking-widest text-[#FF5722] uppercase mb-1">Cushioned surfaces for every game</p>
                <h2 className="font-bebas text-6xl sm:text-7xl text-[#09090B] uppercase tracking-tight leading-none">
                  Sports &amp;{" "}
                  <span className="relative inline-block text-[#FF5722]">
                    Safety Flooring
                    <svg className="absolute -bottom-3 left-0 w-full h-4 text-[#FF5722] fill-none" viewBox="0 0 100 10" preserveAspectRatio="none">
                      <path d="M1,7.2c16.5-1.5,33-3.2,49.5-3.3c15.1,0,30.3,1.4,45.3,3.3" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                    </svg>
                  </span>
                </h2>
              </div>
              <p className="text-gray-500 text-base max-w-md font-medium leading-relaxed lg:text-right">
                Multi-layer,{" "}
                <span className="font-bebas text-[#FF5722] tracking-wide">water-based PU</span>{" "}and{" "}
                <span className="font-bebas text-[#16A34A] tracking-wide">EPDM</span>{" "}systems —{" "}
                <span className="font-bebas text-[#0891B2] tracking-wide">anti-slip</span>,{" "}
                <span className="font-bebas text-[#D97706] tracking-wide">UV resistant</span>,{" "}
                eco-friendly and easy to clean.
              </p>
            </div>
          </FadeIn>
        </div>

        {/* Spec Strip Rows */}
        <div className="flex flex-col gap-0 border-t-4 border-[#09090B]">
          {systems.map((system, idx) => {
            const isOpen = expandedIndex === idx;
            // Alternate rows: odd indexes get a soft tint of that system's own color
            const isAltRow = idx % 2 !== 0;
            const collapsedBg = isAltRow ? `${system.color}0D` : "transparent";
            return (
              <FadeIn key={system.code} direction="up" delay={0.1 + idx * 0.08}>
                <div
                  className="border-b-2 transition-all duration-500 relative overflow-hidden"
                  style={{
                    borderColor: `${system.color}15`,
                    backgroundColor: isOpen ? "#09090B" : collapsedBg,
                  }}
                >
                  {/* Expanded Background Material Image Overlay */}
                  {isOpen && (
                    <div className="absolute inset-0 z-0 pointer-events-none">
                      <img
                        src={system.image}
                        alt={system.name}
                        className="w-full h-full object-cover opacity-50 scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-[#09090B]/85 via-[#09090B]/65 to-[#09090B]/35" />
                    </div>
                  )}

                  {/* Collapsed Header Row — always visible */}
                  <button
                    className="w-full text-left flex items-center gap-0 group py-0 relative z-10"
                    onClick={() => setExpandedIndex(isOpen ? null : idx)}
                  >
                    {/* Left Color Accent Strip */}
                    <div className="w-2 self-stretch shrink-0 transition-all duration-300" style={{ backgroundColor: isOpen ? system.color : "transparent", borderRight: isOpen ? "none" : `2px solid ${system.color}35` }} />

                    {/* Index Number */}
                    <div className="w-16 sm:w-24 text-center py-8 shrink-0">
                      <span className={`font-bebas text-5xl sm:text-6xl leading-none ${isOpen ? "text-white/20" : "text-[#09090B]/15"} transition-colors duration-300`}>
                        0{idx + 1}
                      </span>
                    </div>

                    {/* System Code */}
                    <div className="w-32 sm:w-44 shrink-0 py-8 border-current/10">
                      <span className={`font-bebas text-2xl sm:text-3xl tracking-widest ${isOpen ? "text-white" : "text-[#09090B]"} block`}>
                        {system.code}
                      </span>
                      <span className={`text-xs font-bold uppercase tracking-wider ${isOpen ? "text-white/40" : "text-gray-400"}`}>
                        System Code
                      </span>
                    </div>

                    {/* System Name + Tagline */}
                    <div className="flex-1 py-8 px-4 sm:px-8">
                      <h3 className={`font-bebas text-2xl sm:text-3xl lg:text-4xl uppercase tracking-wide ${isOpen ? "text-white" : "text-[#09090B]"} transition-colors`}>
                        {system.name}
                      </h3>
                      <p className={`text-sm font-medium mt-1 ${isOpen ? "text-white/50" : "text-gray-500"} hidden sm:block`}>
                        {system.tagline}
                      </p>
                    </div>

                    {/* Right: Highlight Badge + Toggle */}
                    <div className="flex items-center gap-4 pr-6 py-8 shrink-0">
                      <span
                        className="hidden md:block font-bebas text-xs sm:text-sm uppercase tracking-wider px-3 py-1.5 rounded-lg border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B] text-[#09090B] font-bold transition-all"
                        style={{ backgroundColor: system.color }}
                      >
                        {system.highlight}
                      </span>
                      <div className={`w-9 h-9 rounded-xl border-2 flex items-center justify-center transition-all ${isOpen ? "border-white/30 text-white" : "border-[#09090B]/20 text-[#09090B] group-hover:border-[#09090B]"
                        }`}>
                        {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </div>
                    </div>
                  </button>

                  {/* Smooth Framer Motion Expanded Detail Panel */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.25, 0.25, 0.25, 0.75] }}
                        className="overflow-hidden relative z-10"
                      >
                        <div className="px-4 sm:px-16 pb-10 pt-2">
                          {/* Accent rule */}
                          <div className="h-[3px] w-full mb-10 rounded-full" style={{ background: `linear-gradient(to right, ${system.color}, transparent)` }} />

                          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

                            {/* Left: Sports Tags + Specs */}
                            <div className="lg:col-span-7">
                              <span className="font-bebas text-lg text-white/40 tracking-widest uppercase block mb-4">Suitable For</span>
                              <div className="flex flex-wrap gap-3 mb-10">
                                {system.sports.map((sport) => (
                                  <span key={sport} className="font-bebas text-base uppercase tracking-wider px-4 py-2 rounded-xl border-2 border-white/10 bg-white/5 text-white">
                                    {sport}
                                  </span>
                                ))}
                              </div>

                              <span className="font-bebas text-lg text-white/40 tracking-widest uppercase block mb-4">Technical Specifications</span>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-5 gap-x-10">
                                {system.specs.map((spec) => (
                                  <div key={spec.label} className="flex flex-col border-b border-white/10 pb-3">
                                    <span className="text-xs font-bold uppercase tracking-widest text-white/30 mb-1">{spec.label}</span>
                                    <span className="text-base font-semibold text-white">{spec.value}</span>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Right: Large System Code Watermark + CTA */}
                            <div className="lg:col-span-5 flex flex-col justify-between items-start lg:items-end">
                              <div className="font-bebas text-[90px] sm:text-[120px] leading-none text-white/[0.04] select-none pointer-events-none text-right">
                                {system.code}
                              </div>
                              <button className="flex items-center gap-2 font-bebas text-lg uppercase tracking-wider px-7 py-3.5 rounded-xl border-2 border-white/20 text-white hover:border-current transition-all duration-200 self-start lg:self-end" style={{ "--hover-color": system.color } as React.CSSProperties}>
                                Request Specification Sheet
                                <ChevronDown className="w-4 h-4 -rotate-90" />
                              </button>
                            </div>

                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </FadeIn>
            );
          })}
        </div>

        {/* Bottom border */}
        <div className="w-full h-1 bg-[#09090B]" />

      </div>
    </section>
  );
}
