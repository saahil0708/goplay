"use client";

import { useState } from "react";
import { FadeIn } from "@/components/animations/FadeIn";
import {
  Trophy,
  CheckCircle2,
  Download,
  ArrowUpRight,
  Layers,
  Dumbbell,
  ArrowRight
} from "lucide-react";

export default function Hero() {
  const [activeDivision, setActiveDivision] = useState<"flooring" | "equipment">("flooring");

  return (
    <section id="hero" className="relative w-full min-h-[90vh] pb-24 pt-10 flex items-center justify-center font-flexa overflow-hidden">

      {/* Hero Background Sports Image Overlay */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src="https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=1920&q=80"
          alt="Hero Sports Field Background"
          className="w-full h-full object-cover opacity-[0.08]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FFF8F2]/90 via-[#FFF8F2]/60 to-[#FFF8F2]" />
      </div>

      {/* Google Color Ambient Glow Blobs */}
      <div className="absolute -top-20 left-[-5%] w-[500px] h-[500px] bg-[#4285F4]/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/4 right-[-5%] w-[500px] h-[500px] bg-[#EA4335]/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 w-[450px] h-[450px] bg-[#34A853]/15 rounded-full blur-[130px] pointer-events-none" />

      {/* Cartoonish Tactical Blueprint Dot Matrix Grid Background */}
      <div
        className="absolute inset-0 opacity-[0.08] pointer-events-none z-0"
        style={{
          backgroundImage: "radial-gradient(#09090B 1.5px, transparent 1.5px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="w-full max-w-[1400px] mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

        {/* ── LEFT COLUMN: Cartoonish Brutalist Light Manifesto ── */}
        <div className="lg:col-span-6 flex flex-col items-start w-full relative z-20">
          <FadeIn direction="up" delay={0.1} className="w-full">

            {/* Sporty Cartoon Badge Tag with Thick Borders & Offset Shadow */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl border-3 border-[#09090B] bg-[#4285F4] shadow-[3px_3px_0px_#09090B] mb-6 rotate-[-1.5deg]">
              <Trophy className="text-white w-4 h-4" />
              <span className="text-white font-bebas text-sm sm:text-base tracking-widest uppercase mt-0.5 font-bold">
                ★ SPORTS · RECREATION · PLAY · INNOVATION ★
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-[50px] sm:text-[64px] lg:text-[72px] font-medium font-flexa leading-[1.02] mb-6 text-[#09090B] drop-shadow-[2px_2px_0px_rgba(0,0,0,0.1)]">
              Building{" "}
              <span className="relative inline-block text-[#4285F4] font-bebas tracking-wide">
                Spaces.
                <svg className="absolute -bottom-2 left-0 w-full h-3 fill-none text-[#4285F4]" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M1,7c16-1.5,33-3.2,49-3.3c15,0,30,1.4,45,3.3" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </span>
              <br />
              Creating{" "}
              <span className="text-[#EA4335] font-bebas tracking-wide">Experiences.</span>
            </h1>

            {/* Sub-paragraph (Slightly Trimmed & Concise) */}
            <p className="text-[#09090B]/80 text-lg sm:text-[20px] leading-relaxed mb-8 max-w-[90%] font-medium">
              End-to-end sports &amp; play infrastructure — from{" "}
              <span className="font-bebas text-[#4285F4] tracking-wide text-xl font-bold">synthetic turf</span> &amp;{" "}
              <span className="font-bebas text-[#EA4335] tracking-wide text-xl font-bold">cushioned courts</span> to{" "}
              <span className="font-bebas text-[#34A853] tracking-wide text-xl font-bold">playgrounds</span>.
            </p>

            {/* Dual Action Cartoon Buttons with Offset Shadow */}
            <div className="flex flex-wrap items-center gap-4 mb-12">
              <a
                href="#contact"
                className="flex items-center gap-2 font-bebas text-xl uppercase tracking-wider px-8 py-4 rounded-xl bg-[#4285F4] text-white border-3 border-[#09090B] shadow-[4px_4px_0px_#09090B] hover:translate-x-1 hover:translate-y-1 transition-all font-bold"
              >
                Start Your Project
                <ArrowUpRight className="w-5 h-5" />
              </a>

              <a
                href="#services"
                className="flex items-center gap-2 font-bebas text-xl uppercase tracking-wider px-8 py-4 rounded-xl bg-white text-[#09090B] border-3 border-[#09090B] shadow-[4px_4px_0px_#09090B] hover:bg-[#FBBC05] transition-all font-bold"
              >
                Download Catalogue
                <Download className="w-5 h-5 text-[#34A853]" />
              </a>
            </div>

            {/* 3 Proof Stat Badges */}
            <div className="grid grid-cols-3 gap-4 w-full pt-8 border-t-3 border-[#09090B]/15">
              <div className="flex flex-col">
                <span className="font-bebas text-3xl sm:text-4xl text-[#4285F4] leading-none font-bold">100+</span>
                <span className="text-[11px] font-bold text-[#09090B]/70 uppercase tracking-wider mt-1">Schools Delivered</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bebas text-3xl sm:text-4xl text-[#EA4335] leading-none font-bold">50+</span>
                <span className="text-[11px] font-bold text-[#09090B]/70 uppercase tracking-wider mt-1 font-bold">Universities</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bebas text-3xl sm:text-4xl text-[#34A853] leading-none font-bold">100%</span>
                <span className="text-[11px] font-bold text-[#09090B]/70 uppercase tracking-wider mt-1">Made In India</span>
              </div>
            </div>

          </FadeIn>
        </div>

        {/* ── RIGHT COLUMN: Cartoonish Interactive Stage Card ── */}
        <div className="lg:col-span-6 relative w-full flex flex-col items-center justify-center pt-6">
          <FadeIn direction="left" delay={0.3} className="w-full">

            {/* Selector Tabs */}
            <div className="flex items-center gap-3 mb-4 w-full justify-center lg:justify-start">
              <button
                onClick={() => setActiveDivision("flooring")}
                className={`flex items-center gap-2 font-bebas text-base uppercase tracking-wider px-5 py-2.5 rounded-xl border-3 border-[#09090B] transition-all ${
                  activeDivision === "flooring"
                    ? "bg-[#4285F4] text-white shadow-[3px_3px_0px_#09090B] font-bold"
                    : "bg-white text-[#09090B] hover:bg-gray-100"
                }`}
              >
                <Layers className="w-4 h-4" />
                01. Sports Flooring &amp; Turf
              </button>

              <button
                onClick={() => setActiveDivision("equipment")}
                className={`flex items-center gap-2 font-bebas text-base uppercase tracking-wider px-5 py-2.5 rounded-xl border-3 border-[#09090B] transition-all ${
                  activeDivision === "equipment"
                    ? "bg-[#EA4335] text-white shadow-[3px_3px_0px_#09090B] font-bold"
                    : "bg-white text-[#09090B] hover:bg-gray-100"
                }`}
              >
                <Dumbbell className="w-4 h-4" />
                02. Training &amp; Play Equipment
              </button>
            </div>

            {/* Division 1 Card: Cartoonish White with Offset Shadow */}
            {activeDivision === "flooring" && (
              <div className="relative rounded-[32px] bg-white border-4 border-[#09090B] shadow-[12px_12px_0px_#4285F4] p-7 sm:p-9 text-[#09090B] overflow-hidden min-h-[460px] flex flex-col justify-between transition-all duration-300">

                {/* Sticker Badge */}
                <div className="absolute top-4 right-4 bg-[#34A853] text-white font-bebas text-xs px-3.5 py-1 rounded-xl border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B] rotate-3 font-bold uppercase tracking-wider">
                  ★ FIFA &amp; IAAF GRADE ★
                </div>

                <div>
                  <span className="font-bebas text-sm text-[#4285F4] tracking-widest uppercase block mb-1 font-bold">
                    DIVISION 01 / SURFACING
                  </span>
                  <h3 className="font-bebas text-3xl sm:text-4xl text-[#09090B] uppercase tracking-tight leading-none mb-2">
                    Sports Flooring &amp; Synthetic Turf
                  </h3>
                  <p className="text-gray-600 font-medium text-sm sm:text-base leading-relaxed mb-5 font-flexa">
                    Cushioned PU, EPDM spray tracks, interlocking tiles &amp; all-weather turf.
                  </p>

                  {/* 4 Sub-Card Pillars Streamlined */}
                  <div className="grid grid-cols-2 gap-2.5 mb-5">
                    <div className="p-3 rounded-xl bg-[#F8F9FA] border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B]">
                      <span className="font-bebas text-base text-[#4285F4] block leading-none font-bold">HPU-500 PU</span>
                      <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Cushion PU</span>
                    </div>
                    <div className="p-3 rounded-xl bg-[#F8F9FA] border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B]">
                      <span className="font-bebas text-base text-[#EA4335] block leading-none font-bold">Flexlife Floor</span>
                      <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Playground Safety</span>
                    </div>
                    <div className="p-3 rounded-xl bg-[#F8F9FA] border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B]">
                      <span className="font-bebas text-base text-[#34A853] block leading-none font-bold">Eccofast Track</span>
                      <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">EPDM Track</span>
                    </div>
                    <div className="p-3 rounded-xl bg-[#F8F9FA] border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B]">
                      <span className="font-bebas text-base text-[#FBBC05] block leading-none font-bold">Pro-Flex Court</span>
                      <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Acrylic &amp; Padel</span>
                    </div>
                  </div>
                </div>

                {/* Footer CTA */}
                <div className="pt-4 border-t-2 border-dashed border-gray-200 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#34A853]" />
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-600 font-flexa">8-Year Surface Warranty</span>
                  </div>
                  <a
                    href="#flooring"
                    className="flex items-center gap-2 font-bebas text-base uppercase tracking-wider px-4 py-2 rounded-xl bg-[#4285F4] text-white border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B] hover:translate-x-1 transition-all font-bold"
                  >
                    Explore
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>

              </div>
            )}

            {/* Division 2 Card: Cartoonish White with Offset Shadow */}
            {activeDivision === "equipment" && (
              <div className="relative rounded-[32px] bg-white border-4 border-[#09090B] shadow-[12px_12px_0px_#EA4335] p-7 sm:p-9 text-[#09090B] overflow-hidden min-h-[460px] flex flex-col justify-between transition-all duration-300">

                {/* Sticker Badge */}
                <div className="absolute top-4 right-4 bg-[#EA4335] text-white font-bebas text-xs px-3.5 py-1 rounded-xl border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B] rotate-3 font-bold uppercase tracking-wider">
                  ★ 100% VIRGIN PLASTIC ★
                </div>

                <div>
                  <span className="font-bebas text-sm text-[#EA4335] tracking-widest uppercase block mb-1 font-bold">
                    DIVISION 02 / EQUIPMENT &amp; PLAY
                  </span>
                  <h3 className="font-bebas text-3xl sm:text-4xl text-[#09090B] uppercase tracking-tight leading-none mb-2">
                    Training Gear &amp; Play Equipment
                  </h3>
                  <p className="text-gray-600 font-medium text-sm sm:text-base leading-relaxed mb-5 font-flexa">
                    Outdoor swings, slides, jungle gyms, agility hurdles &amp; fitness equipment.
                  </p>

                  {/* 4 Sub-Card Pillars Streamlined */}
                  <div className="grid grid-cols-2 gap-2.5 mb-5">
                    <div className="p-3 rounded-xl bg-[#F8F9FA] border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B]">
                      <span className="font-bebas text-base text-[#4285F4] block leading-none font-bold">Agility Hurdles</span>
                      <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">6" to 12" Adjustable</span>
                    </div>
                    <div className="p-3 rounded-xl bg-[#F8F9FA] border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B]">
                      <span className="font-bebas text-base text-[#34A853] block leading-none font-bold">Marker Cones</span>
                      <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Flexible Polyethylene</span>
                    </div>
                    <div className="p-3 rounded-xl bg-[#F8F9FA] border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B]">
                      <span className="font-bebas text-base text-[#EA4335] block leading-none font-bold">Play Swings</span>
                      <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Heavy-Duty Outdoor</span>
                    </div>
                    <div className="p-3 rounded-xl bg-[#F8F9FA] border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B]">
                      <span className="font-bebas text-base text-[#FBBC05] block leading-none font-bold">Soft Play</span>
                      <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Nursery &amp; Gyms</span>
                    </div>
                  </div>
                </div>

                {/* Footer CTA */}
                <div className="pt-4 border-t-2 border-dashed border-gray-200 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#34A853]" />
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-600 font-flexa">Non-Toxic Tested</span>
                  </div>
                  <a
                    href="#equipment"
                    className="flex items-center gap-2 font-bebas text-base uppercase tracking-wider px-4 py-2 rounded-xl bg-[#EA4335] text-white border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B] hover:translate-x-1 transition-all font-bold"
                  >
                    View Catalog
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
