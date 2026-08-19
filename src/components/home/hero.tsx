"use client";

import { useState } from "react";
import { FadeIn } from "@/components/animations/FadeIn";
import {
  Trophy,
  Award,
  Zap,
  Sparkles,
  CheckCircle2,
  Download,
  Flame,
  ArrowUpRight,
  ShieldCheck,
  Layers,
  Dumbbell,
  Trees,
  Activity,
  ArrowRight
} from "lucide-react";

export default function Hero() {
  const [activeDivision, setActiveDivision] = useState<"flooring" | "equipment">("flooring");

  return (
    <section id="hero" className="relative w-full min-h-screen pb-24 pt-8 flex items-center justify-center overflow-hidden font-flexa">

      {/* Dark gradient overlay to ensure crystal-clear text readability over turf background image */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#09090B]/95 via-[#09090B]/80 to-[#09090B]/50" />
      <div className="absolute inset-0 -z-10 bg-[#09090B]/40" />

      {/* Spreading Ambient Blobs */}
      <div className="absolute -top-24 left-[-5%] w-[650px] h-[650px] bg-[#FF5722]/20 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-1/3 right-[-5%] w-[650px] h-[650px] bg-[#22D3EE]/18 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 w-[550px] h-[550px] bg-[#A3E635]/15 rounded-full blur-[140px] pointer-events-none" />

      {/* Blueprint Dot Matrix Overlay */}
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(white 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />

      <div className="w-full max-w-[1400px] mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

        {/* ── LEFT COLUMN (Span 6): Bold Manifesto & Tactical Doodles ── */}
        <div className="lg:col-span-6 flex flex-col items-start w-full relative z-20">
          <FadeIn direction="up" delay={0.1} className="w-full">

            {/* Tactical Playbook Doodles overlay */}
            {/* <svg className="absolute -top-16 -left-14 w-72 h-72 opacity-20 pointer-events-none text-white hidden lg:block" viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="3 3">
              <path d="M15,90 Q40,50 80,75" />
              <path d="M80,75 L70,70 M80,75 L73,85" strokeDasharray="none" strokeWidth="2" />
              <path d="M20,25 L30,35 M30,25 L20,35" strokeDasharray="none" strokeWidth="2.5" />
              <path d="M45,20 L55,30 M55,20 L45,30" strokeDasharray="none" strokeWidth="2.5" />
              <circle cx="95" cy="45" r="7" strokeDasharray="none" strokeWidth="2.5" />
              <circle cx="80" cy="20" r="7" strokeDasharray="none" strokeWidth="2.5" />
              <path d="M55,60 Q70,95 105,80" />
            </svg> */}

            {/* Sporty Cartoon Badge Tag */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl border-2 border-[#09090B] bg-[#FF5722] shadow-[3px_3px_0px_#09090B] mb-6 rotate-[-1.5deg]">
              <Trophy className="text-white w-4 h-4" />
              <span className="text-white font-bebas text-sm sm:text-base tracking-widest uppercase mt-0.5">
                ★ SPORTS · RECREATION · PLAY · INNOVATION ★
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-[50px] sm:text-[64px] lg:text-[72px] font-medium font-flexa leading-[1.02] mb-6 text-white drop-shadow-[2px_2px_0px_#09090B]">
              Building{" "}
              <span className="relative inline-block text-[#FF5722] font-bebas tracking-wide">
                Spaces.
                <svg className="absolute -bottom-2 left-0 w-full h-3 fill-none text-[#FF5722]" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M1,7c16-1.5,33-3.2,49-3.3c15,0,30,1.4,45,3.3" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </span>
              <br />
              Creating{" "}
              <span className="text-[#22D3EE] font-bebas tracking-wide">Experiences.</span>
            </h1>

            {/* Sub-paragraph with vivid colored Bebas keywords */}
            <p className="text-white/80 text-lg sm:text-[21px] leading-relaxed mb-10 max-w-[95%] font-medium">
              End-to-end sports, recreation &amp; play infrastructure solutions — from{" "}
              <span className="font-bebas text-[#FF5722] tracking-wide text-xl">synthetic turf</span> and{" "}
              <span className="font-bebas text-[#22D3EE] tracking-wide text-xl">cushioned sports flooring</span> to{" "}
              <span className="font-bebas text-[#A3E635] tracking-wide text-xl">children's playgrounds</span> and{" "}
              <span className="font-bebas text-[#FACC15] tracking-wide text-xl">Padel courts</span>.
            </p>

            {/* Dual Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-12">
              <a
                href="#contact"
                className="flex items-center gap-2 font-bebas text-xl uppercase tracking-wider px-8 py-4 rounded-xl bg-[#FF5722] text-white border-3 border-[#09090B] shadow-[4px_4px_0px_#09090B] hover:translate-x-1 hover:translate-y-1 transition-all"
              >
                Start Your Project
                <ArrowUpRight className="w-5 h-5" />
              </a>

              <a
                href="#services"
                className="flex items-center gap-2 font-bebas text-xl uppercase tracking-wider px-8 py-4 rounded-xl bg-white/15 text-white border-2 border-white/30 backdrop-blur-md hover:bg-white/25 transition-all"
              >
                Download Catalogue
                <Download className="w-5 h-5 text-[#A3E635]" />
              </a>
            </div>

            {/* 3 Proof Stat Badges */}
            <div className="grid grid-cols-3 gap-4 w-full pt-8 border-t border-white/15">
              <div className="flex flex-col">
                <span className="font-bebas text-3xl sm:text-4xl text-[#FF5722] leading-none">100+</span>
                <span className="text-[11px] font-bold text-white/70 uppercase tracking-wider mt-1">Schools Delivered</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bebas text-3xl sm:text-4xl text-[#22D3EE] leading-none">50+</span>
                <span className="text-[11px] font-bold text-white/70 uppercase tracking-wider mt-1">Universities</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bebas text-3xl sm:text-4xl text-[#A3E635] leading-none">100%</span>
                <span className="text-[11px] font-bold text-white/70 uppercase tracking-wider mt-1">Made In India</span>
              </div>
            </div>

          </FadeIn>
        </div>

        {/* ── RIGHT COLUMN (Span 6): DYNAMIC PRODUCT DIVISIONS STAGE (Flooring vs Equipment) ── */}
        <div className="lg:col-span-6 relative w-full flex flex-col items-center justify-center pt-6">
          <FadeIn direction="left" delay={0.3} className="w-full">

            {/* Interactive Division Selector Tabs */}
            <div className="flex items-center gap-3 mb-4 w-full justify-center lg:justify-start">
              <button
                onClick={() => setActiveDivision("flooring")}
                className={`flex items-center gap-2 font-bebas text-base uppercase tracking-wider px-5 py-2.5 rounded-xl border-2 transition-all ${activeDivision === "flooring"
                    ? "bg-[#FF5722] text-white border-[#09090B] shadow-[3px_3px_0px_#09090B] font-bold"
                    : "bg-white/20 text-white border-white/30 hover:bg-white/30"
                  }`}
              >
                <Layers className="w-4 h-4" />
                01. Sports Flooring &amp; Turf
              </button>

              <button
                onClick={() => setActiveDivision("equipment")}
                className={`flex items-center gap-2 font-bebas text-base uppercase tracking-wider px-5 py-2.5 rounded-xl border-2 transition-all ${activeDivision === "equipment"
                    ? "bg-[#22D3EE] text-[#09090B] border-[#09090B] shadow-[3px_3px_0px_#09090B] font-bold"
                    : "bg-white/20 text-white border-white/30 hover:bg-white/30"
                  }`}
              >
                <Dumbbell className="w-4 h-4" />
                02. Training &amp; Play Equipment
              </button>
            </div>

            {/* Division 1 Card: Sports Flooring & Turf */}
            {activeDivision === "flooring" && (
              <div className="relative rounded-[32px] bg-white border-4 border-[#09090B] shadow-[12px_12px_0px_#FF5722] p-8 sm:p-10 text-[#09090B] overflow-hidden min-h-[520px] flex flex-col justify-between transition-all duration-300">

                {/* Sticker Badge */}
                <div className="absolute top-4 right-4 bg-[#A3E635] text-[#09090B] font-bebas text-xs px-3.5 py-1 rounded-xl border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B] rotate-3 font-bold uppercase tracking-wider">
                  ★ FIFA &amp; IAAF GRADE ★
                </div>

                <div>
                  <span className="font-bebas text-sm text-[#FF5722] tracking-widest uppercase block mb-1">
                    DIVISION 01 / SURFACING
                  </span>
                  <h3 className="font-bebas text-4xl sm:text-5xl text-[#09090B] uppercase tracking-tight leading-none mb-3">
                    Sports Flooring &amp; Synthetic Turf
                  </h3>
                  <p className="text-gray-600 font-medium text-base leading-relaxed mb-6 font-flexa">
                    Cushioned PU systems, EPDM spray tracks, PP interlocking tiles, and all-weather artificial turf engineered for maximum energy return and fall safety.
                  </p>

                  {/* 4 Pillar Grid */}
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    <div className="p-3.5 rounded-2xl bg-[#F8F9FA] border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B]">
                      <span className="font-bebas text-lg text-[#FF5722] block leading-none">HPU-500 Sports</span>
                      <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">8-Layer Cushion PU</span>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-[#F8F9FA] border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B]">
                      <span className="font-bebas text-lg text-[#0891B2] block leading-none">Flexlife Floor</span>
                      <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Fall-Height Rated</span>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-[#F8F9FA] border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B]">
                      <span className="font-bebas text-lg text-[#16A34A] block leading-none">Eccofast Track</span>
                      <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">EPDM Running Tracks</span>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-[#F8F9FA] border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B]">
                      <span className="font-bebas text-lg text-[#D97706] block leading-none">Pro-Flex &amp; Cytro</span>
                      <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Padel &amp; Acrylic Courts</span>
                    </div>
                  </div>
                </div>

                {/* Footer CTA */}
                <div className="pt-5 border-t-2 border-dashed border-gray-200 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4.5 h-4.5 text-[#16A34A]" />
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-600 font-flexa">8-Year Surface Warranty</span>
                  </div>
                  <a
                    href="#flooring"
                    className="flex items-center gap-2 font-bebas text-base uppercase tracking-wider px-5 py-2.5 rounded-xl bg-[#FF5722] text-white border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B] hover:translate-x-1 transition-all font-bold"
                  >
                    Explore Systems
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>

              </div>
            )}

            {/* Division 2 Card: Training & Play Equipment */}
            {activeDivision === "equipment" && (
              <div className="relative rounded-[32px] bg-white border-4 border-[#09090B] shadow-[12px_12px_0px_#22D3EE] p-8 sm:p-10 text-[#09090B] overflow-hidden min-h-[520px] flex flex-col justify-between transition-all duration-300">

                {/* Sticker Badge */}
                <div className="absolute top-4 right-4 bg-[#FF5722] text-white font-bebas text-xs px-3.5 py-1 rounded-xl border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B] rotate-3 font-bold uppercase tracking-wider">
                  ★ 100% VIRGIN PLASTIC ★
                </div>

                <div>
                  <span className="font-bebas text-sm text-[#0891B2] tracking-widest uppercase block mb-1">
                    DIVISION 02 / EQUIPMENT &amp; PLAY
                  </span>
                  <h3 className="font-bebas text-4xl sm:text-5xl text-[#09090B] uppercase tracking-tight leading-none mb-3">
                    Training Gear &amp; Play Infrastructure
                  </h3>
                  <p className="text-gray-600 font-medium text-base leading-relaxed mb-6 font-flexa">
                    Heavy-duty outdoor swings, slides, jungle gyms, indoor soft play, agility hurdles, speed ladders, and commercial fitness equipment for schools &amp; parks.
                  </p>

                  {/* 4 Pillar Grid */}
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    <div className="p-3.5 rounded-2xl bg-[#F8F9FA] border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B]">
                      <span className="font-bebas text-lg text-[#0891B2] block leading-none">Agility Hurdles</span>
                      <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">6" to 12" Adjustable</span>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-[#F8F9FA] border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B]">
                      <span className="font-bebas text-lg text-[#16A34A] block leading-none">Marker Cones</span>
                      <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Moulded Polyethylene</span>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-[#F8F9FA] border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B]">
                      <span className="font-bebas text-lg text-[#FF5722] block leading-none">Swings &amp; Climbers</span>
                      <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Heavy-Duty Outdoor</span>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-[#F8F9FA] border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B]">
                      <span className="font-bebas text-lg text-[#D97706] block leading-none">Soft Play &amp; Fitness</span>
                      <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Nursery &amp; Outdoor Gyms</span>
                    </div>
                  </div>
                </div>

                {/* Footer CTA */}
                <div className="pt-5 border-t-2 border-dashed border-gray-200 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4.5 h-4.5 text-[#16A34A]" />
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-600 font-flexa">Non-Toxic Safety Tested</span>
                  </div>
                  <a
                    href="#equipment"
                    className="flex items-center gap-2 font-bebas text-base uppercase tracking-wider px-5 py-2.5 rounded-xl bg-[#0891B2] text-white border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B] hover:translate-x-1 transition-all font-bold"
                  >
                    View Gear Catalog
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>

              </div>
            )}

          </FadeIn>
        </div>

      </div>
    </section>
  );
}
