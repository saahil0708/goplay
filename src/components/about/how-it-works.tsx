"use client";

import { FadeIn } from "@/components/animations/FadeIn";
import {
  Compass,
  Layers,
  Wrench,
  Trophy,
  Factory,
  HardHat
} from "lucide-react";

export default function AboutHowItWorks() {
  return (
    <section id="turnkey-process" className="w-full py-16 sm:py-24 bg-[#FFF8F2] relative font-flexa text-[#09090B] overflow-hidden">
      
      {/* Ambient Multi-Color Glows */}
      <div className="absolute top-1/2 left-[-8%] w-[550px] h-[550px] bg-[#4285F4]/10 rounded-full blur-[160px] pointer-events-none -translate-y-1/2" />
      <div className="absolute top-1/2 right-[-8%] w-[550px] h-[550px] bg-[#34A853]/10 rounded-full blur-[160px] pointer-events-none -translate-y-1/2" />

      <div className="w-full max-w-[1400px] mx-auto px-6 relative z-10">

        {/* Section Header */}
        <FadeIn direction="up" delay={0.1}>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12 select-none">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl border-3 border-[#09090B] bg-[#34A853] text-white shadow-[3px_3px_0px_#09090B] mb-3 -rotate-1 font-bold">
                <HardHat size={16} className="text-white" />
                <span className="font-bebas text-sm tracking-widest uppercase mt-0.5">
                  ★ 6-STEP TURNKEY EXECUTION ★
                </span>
              </div>
              <h2 className="font-bebas text-4xl sm:text-6xl lg:text-7xl text-[#09090B] uppercase tracking-tight leading-none">
                HOW WE ENGINEER ARENAS
              </h2>
            </div>
            
            <p className="text-gray-800 text-base sm:text-lg max-w-lg font-medium leading-relaxed">
              From raw topography surveys to Olympic certified handovers in <span className="text-[#4285F4] font-bold">15 to 45 days</span> with single-window accountability.
            </p>
          </div>
        </FadeIn>

        {/* ── 6-CARD ASYMMETRIC BENTO GRID (PERFECTLY BALANCED & SYMMETRIC) ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2 gap-6 items-stretch">
          
          {/* CARD 01 (Row 1, Col 1) */}
          <div className="lg:col-span-1 lg:row-span-1 h-full">
            <FadeIn direction="up" delay={0.1} className="h-full">
              <div className="relative rounded-[32px] p-7 sm:p-8 bg-[#09090B] text-white border-4 border-[#09090B] shadow-[6px_6px_0px_#09090B] h-full flex flex-col justify-between overflow-hidden group hover:-translate-y-1 transition-all">
                {/* Giant Watermark 01 */}
                <div className="absolute top-2 right-4 font-bebas text-[115px] font-bold text-white/10 select-none pointer-events-none leading-none">
                  01
                </div>

                <div className="relative z-10">
                  <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center text-white mb-6 border border-white/20">
                    <Compass size={22} className="text-[#4285F4]" />
                  </div>
                  <h3 className="font-bebas text-2xl sm:text-3xl uppercase tracking-wide leading-tight mb-2">
                    TOPOGRAPHY &amp; LASER SURVEY
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-gray-300 leading-relaxed">
                    Total-station laser mapping, soil percolation tests, and cellular drainage gradient calculations.
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* CARD 02 (Row 1, Col 2) */}
          <div className="lg:col-span-1 lg:row-span-1 h-full">
            <FadeIn direction="up" delay={0.15} className="h-full">
              <div className="relative rounded-[32px] p-7 sm:p-8 bg-[#112240] text-white border-4 border-[#09090B] shadow-[6px_6px_0px_#09090B] h-full flex flex-col justify-between overflow-hidden group hover:-translate-y-1 transition-all">
                {/* Giant Watermark 02 */}
                <div className="absolute top-2 right-4 font-bebas text-[115px] font-bold text-white/10 select-none pointer-events-none leading-none">
                  02
                </div>

                <div className="relative z-10">
                  <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center text-white mb-6 border border-white/20">
                    <Layers size={22} className="text-[#FBBC05]" />
                  </div>
                  <h3 className="font-bebas text-2xl sm:text-3xl uppercase tracking-wide leading-tight mb-2 text-[#4285F4]">
                    CAD BLUEPRINTS &amp; DRAINAGE
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-gray-300 leading-relaxed">
                    Site-specific CAD layout, internal storm drainage matrix, and foundation blueprints locked in before digging.
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* CARD 03 (TALL 2-ROW CAPSULE in Col 3) */}
          <div className="lg:col-span-1 lg:row-span-2 lg:col-start-3 h-full">
            <FadeIn direction="up" delay={0.2} className="h-full">
              <div className="relative rounded-[36px] p-8 sm:p-10 bg-[#4285F4] text-white border-4 border-[#09090B] shadow-[8px_8px_0px_#09090B] h-full flex flex-col justify-between overflow-hidden group hover:-translate-y-1.5 transition-all text-center">
                {/* Giant Watermark 03 */}
                <div className="absolute -top-4 right-4 font-bebas text-[140px] font-bold text-white/20 select-none pointer-events-none leading-none">
                  03
                </div>

                {/* Centered Avatar Sticker / Icon */}
                <div className="relative z-10 pt-2 flex flex-col items-center">
                  <div className="w-22 h-22 sm:w-24 sm:h-24 rounded-full bg-[#FBBC05] border-4 border-[#09090B] shadow-[4px_4px_0px_#09090B] flex items-center justify-center mb-5">
                    <Factory size={40} className="text-[#09090B]" />
                  </div>
                  <span className="px-3.5 py-1 rounded-full bg-white/20 text-xs font-mono font-bold uppercase tracking-wider text-white">
                    IN-HOUSE MOHALI PLANT
                  </span>
                </div>

                {/* Main Content */}
                <div className="relative z-10 my-auto py-6">
                  <h3 className="font-bebas text-3xl sm:text-4xl lg:text-5xl uppercase tracking-wide leading-none mb-4 text-white">
                    IN-HOUSE CHEMICAL SYNTHESIS
                  </h3>
                  <p className="text-sm sm:text-base font-medium text-white/90 leading-relaxed">
                    Direct formulation of 8-layer cushioned acrylic resin, virgin non-toxic EPDM granules, and 12,000 Dtex spine turf with zero middleman markups.
                  </p>
                </div>

                {/* Bottom Trust Tag */}
                <div className="relative z-10 pt-4 border-t border-white/25">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#FBBC05]">
                    ★ 100% QUALITY CONTROL ASSURED
                  </span>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* CARD 04 (Row 1, Col 4) */}
          <div className="lg:col-span-1 lg:row-span-1 h-full">
            <FadeIn direction="up" delay={0.25} className="h-full">
              <div className="relative rounded-[32px] p-7 sm:p-8 bg-[#09090B] text-white border-4 border-[#09090B] shadow-[6px_6px_0px_#09090B] h-full flex flex-col justify-between overflow-hidden group hover:-translate-y-1 transition-all">
                {/* Giant Watermark 04 */}
                <div className="absolute top-2 right-4 font-bebas text-[115px] font-bold text-white/10 select-none pointer-events-none leading-none">
                  04
                </div>

                <div className="relative z-10">
                  <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center text-white mb-6 border border-white/20">
                    <Wrench size={22} className="text-[#EA4335]" />
                  </div>
                  <h3 className="font-bebas text-2xl sm:text-3xl uppercase tracking-wide leading-tight mb-2">
                    LASER-GUIDED CIVIL SUBBASE
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-gray-300 leading-relaxed">
                    Dynamic WMM rock layering, asphalt/M25 PT concrete pouring, and laser compaction grading.
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* CARD 05 (WIDE 2-COL SPAN in Bottom Left: Row 2, Col 1-2) */}
          <div className="lg:col-span-2 lg:row-span-1 h-full">
            <FadeIn direction="up" delay={0.3} className="h-full">
              <div className="relative rounded-[36px] p-8 sm:p-9 bg-[#FBBC05] text-[#09090B] border-4 border-[#09090B] shadow-[8px_8px_0px_#09090B] h-full flex flex-col justify-between overflow-hidden group hover:-translate-y-1 transition-all">
                {/* Giant Watermark 05 */}
                <div className="absolute -top-4 right-6 font-bebas text-[140px] font-bold text-[#09090B]/15 select-none pointer-events-none leading-none">
                  05
                </div>

                <div className="relative z-10">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-xl bg-[#09090B] text-white text-xs font-bold uppercase mb-4 shadow-[2px_2px_0px_#09090B]">
                    <span>PHASE 05 // SURFACE COATING</span>
                  </div>
                  
                  <h3 className="font-bebas text-3xl sm:text-5xl uppercase tracking-wide leading-none mb-3">
                    PRECISION SURFACING &amp; CUSHIONING
                  </h3>
                  
                  <p className="text-sm sm:text-base font-medium text-gray-900 leading-relaxed max-w-xl">
                    Application of 8-layer shock-absorbing acrylic coating, robotic turf tufting with calibrated silica sand/EPDM infill, and panoramic tempered glass installation.
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* CARD 06 (Bottom Right: Row 2, Col 4) */}
          <div className="lg:col-span-1 lg:row-span-1 h-full">
            <FadeIn direction="up" delay={0.35} className="h-full">
              <div className="relative rounded-[32px] p-7 sm:p-8 bg-[#34A853] text-white border-4 border-[#09090B] shadow-[6px_6px_0px_#09090B] h-full flex flex-col justify-between overflow-hidden group hover:-translate-y-1 transition-all">
                {/* Giant Watermark 06 */}
                <div className="absolute top-2 right-4 font-bebas text-[115px] font-bold text-white/15 select-none pointer-events-none leading-none">
                  06
                </div>

                <div className="relative z-10">
                  <div className="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center text-white mb-6 border border-white/30">
                    <Trophy size={22} className="text-[#FBBC05]" />
                  </div>
                  <h3 className="font-bebas text-2xl sm:text-3xl uppercase tracking-wide leading-tight mb-2">
                    LINE MARKING &amp; 8-YR HANDOVER
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-white/90 leading-relaxed">
                    Laser line markings with 1mm tolerance, floodlight lux testing, and warranty certificate delivery.
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>

        </div>

      </div>

    </section>
  );
}
