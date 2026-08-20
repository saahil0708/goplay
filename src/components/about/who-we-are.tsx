"use client";

import { FadeIn } from "@/components/animations/FadeIn";
import { Users, Sparkles, MapPin, ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function WhoWeAre() {
  return (
    <section id="who-we-are" className="w-full py-16 sm:py-24 bg-[#FFF8F2] relative font-flexa text-[#09090B] overflow-hidden">
      
      {/* Background Subtle Sport Blueprint Grid Texture */}
      <div 
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#09090B 1.5px, transparent 1.5px), linear-gradient(90deg, #09090B 1.5px, transparent 1.5px)`,
          backgroundSize: "40px 40px"
        }}
      />

      {/* Ambient Multi-Color Glows */}
      <div className="absolute top-1/2 left-[-8%] w-[550px] h-[550px] bg-[#4285F4]/12 rounded-full blur-[160px] pointer-events-none -translate-y-1/2" />
      <div className="absolute top-1/2 right-[-8%] w-[550px] h-[550px] bg-[#34A853]/12 rounded-full blur-[160px] pointer-events-none -translate-y-1/2" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-[#FBBC05]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full max-w-[1200px] mx-auto px-6 relative z-10 text-center">
        <FadeIn direction="up" delay={0.1}>

          {/* Top Cartoon Badge Sticker */}
          <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-xl border-3 border-[#09090B] bg-[#FBBC05] text-[#09090B] shadow-[4px_4px_0px_#09090B] mb-6 -rotate-1 font-bold hover:rotate-0 transition-transform select-none">
            <Sparkles size={18} className="text-[#09090B]" />
            <span className="font-bebas text-sm sm:text-base tracking-widest uppercase mt-0.5">
              ★ SECTION 01 • OUR IDENTITY &amp; ROOTS ★
            </span>
          </div>

          {/* Clean Focused Heading */}
          <div className="mb-8 select-none">
            <h2 className="font-bebas text-4xl sm:text-6xl lg:text-7xl text-[#09090B] uppercase tracking-tight leading-none">
              ARCHITECTS OF{" "}
              <span className="relative inline-block text-[#4285F4]">
                MODERN INDIAN SPORT
                <svg className="absolute -bottom-2 sm:-bottom-3 left-0 w-full h-3 sm:h-4 fill-none text-[#4285F4]" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M1,7c16-1.5,33-3.2,49-3.3c15,0,30,1.4,45,3.3" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
                </svg>
              </span>
            </h2>
          </div>

          {/* ── ENHANCED SHOWCASE STATEMENT CARD ── */}
          <div className="relative rounded-3xl bg-white border-4 border-[#09090B] shadow-[10px_10px_0px_#09090B] overflow-hidden text-left p-8 sm:p-12 lg:p-14 transition-all duration-300">
            
            {/* Top Google 4-Color Accent Border Bar */}
            <div className="absolute top-0 left-0 right-0 h-2.5 grid grid-cols-4">
              <div className="bg-[#4285F4]" />
              <div className="bg-[#EA4335]" />
              <div className="bg-[#FBBC05]" />
              <div className="bg-[#34A853]" />
            </div>

            {/* Top Right Official Verification Stamp */}
            <div className="absolute top-6 right-6 hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl border-2 border-[#09090B] bg-[#FFF8F2] shadow-[2px_2px_0px_#09090B]">
              <span className="w-2 h-2 rounded-full bg-[#34A853] animate-pulse" />
              <span className="font-bebas text-xs tracking-wider uppercase text-gray-700 font-bold">
                100% IN-HOUSE TURNKEY
              </span>
            </div>

            {/* Subtle Watermark Quote Mark */}
            <div className="absolute -bottom-8 right-6 font-bebas text-[140px] sm:text-[190px] text-gray-100/90 select-none pointer-events-none leading-none font-bold">
              ”
            </div>

            {/* Origin Pill Tag */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-[#09090B] bg-[#FFF8F2] text-xs font-bold text-gray-700 mb-5 relative z-10">
              <MapPin size={13} className="text-[#EA4335]" />
              <span>EST. 2018 • INDUSTRIAL AREA PHASE 8B, MOHALI</span>
            </div>

            {/* Enhanced Core Statement */}
            <p className="text-gray-800 text-lg sm:text-2xl lg:text-[27px] font-medium leading-relaxed sm:leading-relaxed lg:leading-[1.75] relative z-10 font-flexa">
              Founded in 2018 in Mohali, <strong className="text-[#09090B] font-extrabold underline decoration-[#4285F4] decoration-3 underline-offset-4">GoPlay</strong> is India’s premier turnkey sports infrastructure engineering firm. We integrate <span className="text-[#4285F4] font-bold">in-house polymer chemical manufacturing</span> with <span className="text-[#EA4335] font-bold">laser-guided civil earthwork</span> to deliver championship <span className="text-[#FBBC05] font-bold bg-[#09090B] text-white px-2.5 py-0.5 rounded-lg border border-[#09090B] text-base sm:text-xl inline-block align-baseline shadow-[2px_2px_0px_#09090B]">FIFA TURF</span>, <span className="text-[#34A853] font-bold">IAAF running tracks</span>, and <span className="text-[#4285F4] font-bold">panoramic Padel arenas</span> across 150+ institutions nationwide with single-window accountability.
            </p>

            {/* Dual Action Buttons: Consult Us & View Our Work */}
            <div className="flex flex-col sm:flex-row items-center gap-4 pt-8 mt-8 border-t-2 border-dashed border-gray-200 relative z-10">
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-[#4285F4] text-white border-3 border-[#09090B] shadow-[5px_5px_0px_#09090B] font-bebas text-xl sm:text-2xl tracking-wider hover:bg-[#34A853] hover:shadow-[3px_3px_0px_#09090B] hover:translate-x-0.5 hover:translate-y-0.5 transition-all font-bold group"
              >
                <span>CONSULT US</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="/projects"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-[#FBBC05] text-[#09090B] border-3 border-[#09090B] shadow-[5px_5px_0px_#09090B] font-bebas text-xl sm:text-2xl tracking-wider hover:bg-white hover:shadow-[3px_3px_0px_#09090B] hover:translate-x-0.5 hover:translate-y-0.5 transition-all font-bold group"
              >
                <span>VIEW OUR WORK</span>
                <ArrowUpRight size={20} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>

              {/* Quick Status Sub-Badge */}
              <div className="sm:ml-auto flex items-center gap-2 text-xs font-bold text-gray-500 uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-[#34A853]" />
                <span>150+ Venues Active</span>
              </div>
            </div>

          </div>

        </FadeIn>
      </div>

    </section>
  );
}
