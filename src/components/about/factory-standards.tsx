"use client";

import { FadeIn } from "@/components/animations/FadeIn";
import { CERTIFICATION_BADGES } from "@/data/about";
import { ShieldCheck, Award, Beaker, Sun, Droplets, Activity, Sparkles, CheckCircle2 } from "lucide-react";

const LAB_TESTS = [
  {
    title: "DIN 18032 Force Reduction",
    desc: "Measures impact energy absorption to safeguard joints, knees, and ankles of student athletes.",
    icon: Activity,
    color: "#4285F4",
    stat: "62% Shock Absorption"
  },
  {
    title: "QUV Accelerated Weathering",
    desc: "3,000+ continuous hours of extreme UV and thermal testing to ensure zero color fading in Indian climates.",
    icon: Sun,
    color: "#FBBC05",
    stat: "UV-Shield Certified"
  },
  {
    title: "LISPORT Mechanical Friction",
    desc: "Simulates 10+ years of high-frequency studded cleat abrasion without fiber split or infill displacement.",
    icon: Beaker,
    color: "#EA4335",
    stat: "12,000 Dtex Spine"
  },
  {
    title: "Rapid Hydro-Permeability",
    desc: "Internal cellular drainage grid testing ensuring water clearance of over 180mm/hour during heavy monsoons.",
    icon: Droplets,
    color: "#34A853",
    stat: "180mm/hr Drainage"
  }
];

export default function FactoryStandards() {
  return (
    <section className="w-full py-16 sm:py-24 bg-[#FFF8F2] relative font-flexa text-[#09090B]">
      
      <div className="w-full max-w-[1400px] mx-auto px-6 relative z-10">

        {/* Section Header */}
        <FadeIn direction="up" delay={0.1}>
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl border-3 border-[#09090B] bg-[#34A853] text-white shadow-[3px_3px_0px_#09090B] mb-4 -rotate-1 font-bold">
              <ShieldCheck size={16} />
              <span className="font-bebas text-sm tracking-widest uppercase mt-0.5">
                ★ IN-HOUSE LAB &amp; QUALITY ASSURANCE ★
              </span>
            </div>
            <h2 className="font-bebas text-4xl sm:text-6xl text-[#09090B] uppercase tracking-tight leading-none">
              TESTED TO OUTPERFORM, BUILT TO LAST
            </h2>
            <p className="text-gray-800 text-base sm:text-xl font-medium leading-relaxed mt-4">
              Every synthetic polymer batch, shockpad roll, and turf fiber undergoes rigorous mechanical stress and weather testing before arriving at your campus.
            </p>
          </div>
        </FadeIn>

        {/* 4 Lab Testing Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {LAB_TESTS.map((test, index) => {
            const Icon = test.icon;
            return (
              <FadeIn key={test.title} direction="up" delay={0.06 * (index + 1)}>
                <div className="bg-white border-3 border-[#09090B] rounded-3xl p-6 shadow-[5px_5px_0px_#09090B] flex flex-col justify-between h-full">
                  <div>
                    <div 
                      className="w-12 h-12 rounded-xl border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B] flex items-center justify-center text-white mb-4"
                      style={{ backgroundColor: test.color }}
                    >
                      <Icon size={22} />
                    </div>
                    <h3 className="font-bebas text-2xl text-[#09090B] tracking-wide mb-2 leading-tight">
                      {test.title}
                    </h3>
                    <p className="text-gray-600 text-xs sm:text-sm font-medium leading-relaxed">
                      {test.desc}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t-2 border-dashed border-gray-200">
                    <span 
                      className="font-bebas text-lg font-bold block"
                      style={{ color: test.color }}
                    >
                      {test.stat}
                    </span>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>

        {/* Official Certification Strip */}
        <FadeIn direction="up" delay={0.2}>
          <div className="bg-white border-4 border-[#09090B] rounded-3xl p-6 sm:p-8 shadow-[8px_8px_0px_#09090B]">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b-2 border-[#09090B]/20 mb-6">
              <div>
                <span className="text-xs font-bold text-gray-500 uppercase tracking-widest block">
                  International Compliance
                </span>
                <h3 className="font-bebas text-2xl sm:text-3xl text-[#09090B] uppercase">
                  OFFICIALLY COMPLIANT WITH GLOBAL GOVERNING BODIES
                </h3>
              </div>
              <span className="text-xs font-bold text-[#34A853] uppercase bg-[#34A853]/10 px-3 py-1.5 rounded-xl border border-[#34A853]">
                100% Certified &amp; Audited
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {CERTIFICATION_BADGES.map((cert) => (
                <div 
                  key={cert.name}
                  className="p-3.5 rounded-2xl bg-[#FFF8F2] border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B] flex flex-col items-center text-center"
                >
                  <Award size={20} className="mb-1 text-[#09090B]" style={{ color: cert.color }} />
                  <span className="font-bebas text-base text-[#09090B] font-bold block leading-tight mt-1">
                    {cert.name}
                  </span>
                  <span className="text-[10px] font-semibold text-gray-500 block mt-0.5">
                    {cert.standard}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>

      </div>

    </section>
  );
}
