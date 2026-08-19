"use client";

import { useState } from "react";
import { FadeIn } from "@/components/animations/FadeIn";
import { ShieldCheck, Award, Sparkles, ArrowUpRight, Compass, Wrench, Shield, Layers } from "lucide-react";

const pillars = [
  {
    id: "01",
    code: "TURNKEY",
    title: "Complete Turnkey Solutions",
    subtitle: "Single-Window Accountability",
    headline: "Zero Contractor Friction",
    color: "#FF5722",
    icon: Compass,
    badge: "100% In-House",
    tagline: "One vision. One partner. Complete project execution from raw land to stadium-ready handover.",
    bullets: [
      "No multi-vendor coordination headaches or site delays",
      "Unified timeline & single-point warranty coverage",
      "In-house product manufacturing for strict quality control",
      "Full site survey & CAD layout prior to installation"
    ],
    metric: "100%",
    metricLabel: "In-House Control"
  },
  {
    id: "02",
    code: "GLOBAL-STD",
    title: "International Standards",
    subtitle: "IAAF, FIFA & ITF Grade",
    headline: "Certified Performance",
    color: "#0891B2",
    icon: Award,
    badge: "IAAF · FIFA · ITF",
    tagline: "Bringing world-class design specs, non-toxic materials, and certified performance to schools & campuses.",
    bullets: [
      "EN 14904 force-reduction & shock-absorption compliance",
      "UV-resistant & weather-impermeable formulas",
      "Spike-resistant running track technology",
      "FIFA-certified artificial turf yarn specifications"
    ],
    metric: "8-YR",
    metricLabel: "Warranty Backup"
  },
  {
    id: "03",
    code: "CUSTOM-ENG",
    title: "Customized Engineering",
    subtitle: "Site & Budget Specific",
    headline: "No Template Layouts",
    color: "#16A34A",
    icon: Wrench,
    badge: "Bespoke Design",
    tagline: "Every court, playground, and running track is engineered specifically for your site dimensions and budget.",
    bullets: [
      "Custom multi-sport line markings (Basketball + Pickleball + Volleyball)",
      "Age-specific play zone elevation and safety turf",
      "Custom court RAL colorway selections",
      "Flexible budget tiering without sacrificing durability"
    ],
    metric: "150+",
    metricLabel: "Custom Campuses"
  },
  {
    id: "04",
    code: "SAFETY-CORE",
    title: "Safety First Philosophy",
    subtitle: "Fall Protection & Non-Toxic",
    headline: "Engineered For Athletes",
    color: "#D97706",
    icon: Shield,
    badge: "Virgin Materials",
    tagline: "Impact-tested safety flooring, virgin plastic play gear, and non-slip surfaces for heavy daily use.",
    bullets: [
      "Critical fall-height rated safety flooring (1' to 3' protection)",
      "100% virgin non-toxic polymer play gear",
      "Anti-slip textured surface coatings",
      "Impact-softening high-jump subbase systems"
    ],
    metric: "0%",
    metricLabel: "Toxic Infill"
  }
];

export default function WhyChooseUsSection() {
  const [active, setActive] = useState(0);

  return (
    <section className="w-full py-28 bg-[#09090B] relative overflow-hidden font-flexa">

      {/* Wide Spreading Ambient Color Lighting Blobs */}
      <div className="absolute -top-32 left-[-10%] w-[800px] h-[800px] bg-[#FF5722]/22 rounded-full blur-[170px] pointer-events-none" />
      <div className="absolute top-1/4 right-[-10%] w-[850px] h-[850px] bg-[#0891B2]/22 rounded-full blur-[170px] pointer-events-none" />
      <div className="absolute bottom-[-15%] left-[-5%] w-[800px] h-[800px] bg-[#16A34A]/20 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute bottom-[-15%] right-[-5%] w-[750px] h-[750px] bg-[#FACC15]/18 rounded-full blur-[160px] pointer-events-none" />

      {/* Subtle blueprint grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(white 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />

      <div className="w-full max-w-[1400px] mx-auto px-6 relative z-10">

        {/* Section Header */}
        <FadeIn direction="up" delay={0.1}>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl border-2 border-[#09090B] bg-[#A3E635] text-[#09090B] shadow-[3px_3px_0px_#09090B] mb-4 -rotate-1 font-bold">
                <span className="font-bebas text-sm tracking-widest uppercase">★ WHY GOPLAY INFRASTRUCTURE ★</span>
              </div>
              <h2 className="font-bebas text-6xl sm:text-7xl lg:text-8xl text-white uppercase tracking-tight leading-none">
                Engineered For{" "}
                <span className="relative inline-block text-[#FF5722]">
                  Performance.
                  <svg className="absolute -bottom-3 left-0 w-full h-4 fill-none text-[#FF5722]" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M1,7c16-1.5,33-3.2,49-3.3c15,0,30,1.4,45,3.3" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                </span>
              </h2>
            </div>
            <p className="text-white/60 text-base sm:text-lg max-w-md font-medium leading-relaxed lg:text-right">
              We don't simply supply products. We{" "}
              <span className="font-bebas text-[#FF5722] tracking-wide text-xl">design spaces</span>, build{" "}
              <span className="font-bebas text-[#0891B2] tracking-wide text-xl">infrastructure</span>, and create{" "}
              <span className="font-bebas text-[#A3E635] tracking-wide text-xl">experiences</span>.
            </p>
          </div>
        </FadeIn>

        {/* ── UNIQUE CONCEPT: "THE GOPLAY BLUEPRINT VAULT" (Dynamic Expandable Accordion-Pillar Stage) ── */}
        <FadeIn direction="up" delay={0.2}>
          <div
            className="flex flex-col lg:flex-row h-auto lg:h-[620px] rounded-3xl border-3 border-[#09090B] bg-[#121215] shadow-2xl overflow-hidden transition-all duration-500"
            style={{
              boxShadow: `12px 12px 0px ${pillars[active].color}`,
            }}
          >

            {pillars.map((item, idx) => {
              const isActive = idx === active;
              const Icon = item.icon;

              return (
                <div
                  key={item.id}
                  onClick={() => setActive(idx)}
                  className={`relative flex flex-col justify-between transition-all duration-500 cursor-pointer border-b lg:border-b-0 lg:border-r border-white/10 last:border-r-0 overflow-hidden ${isActive ? "lg:flex-[3.5] bg-gradient-to-b from-[#18181F] to-[#0E0E12]" : "lg:flex-[1] bg-[#121215] hover:bg-white/[0.03]"
                    }`}
                >
                  {/* Active Top Glowing Accent Line */}
                  <div
                    className="absolute top-0 left-0 right-0 h-2 transition-all duration-500"
                    style={{ backgroundColor: isActive ? item.color : "transparent" }}
                  />

                  {/* ── COLLAPSED VIEW (Thin Vertical Pillar) ── */}
                  {!isActive && (
                    <div className="p-8 h-full flex flex-col justify-between items-start lg:items-center relative">
                      {/* Top ID Number */}
                      <span className="font-bebas text-4xl text-white/30 group-hover:text-white transition-colors">
                        {item.id}
                      </span>

                      {/* Vertical Title (Desktop rotated text) */}
                      <div className="hidden lg:flex items-center justify-center my-auto rotate-[-90deg] whitespace-nowrap">
                        <span className="font-bebas text-3xl uppercase tracking-wider text-white/70 hover:text-white transition-colors">
                          {item.title}
                        </span>
                      </div>

                      {/* Mobile horizontal fallback */}
                      <div className="lg:hidden my-4">
                        <h4 className="font-bebas text-2xl uppercase tracking-wider text-white">
                          {item.title}
                        </h4>
                        <span className="text-xs text-gray-400 font-bold uppercase tracking-widest">
                          {item.subtitle}
                        </span>
                      </div>

                      {/* Bottom Icon */}
                      <div className="w-10 h-10 rounded-xl border border-white/10 flex items-center justify-center text-white/40">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                  )}

                  {/* ── EXPANDED ACTIVE VIEW (Rich Blueprint Stage) ── */}
                  {isActive && (
                    <div className="p-8 sm:p-12 h-full flex flex-col justify-between relative z-10 animate-fadeIn">

                      {/* Watermark Code */}
                      <span
                        className="absolute -bottom-10 -right-6 font-bebas leading-none select-none pointer-events-none transition-transform duration-500"
                        style={{ fontSize: "260px", color: item.color, opacity: 0.08 }}
                      >
                        {item.code}
                      </span>

                      {/* Top Bar: Badge + Code */}
                      <div className="flex items-center justify-between gap-4 mb-6">
                        <div className="flex items-center gap-3">
                          <span
                            className="font-bebas text-sm uppercase tracking-widest px-4 py-1.5 rounded-xl font-bold border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B]"
                            style={{ backgroundColor: item.color, color: "#09090B" }}
                          >
                            ★ {item.badge}
                          </span>
                          <span className="font-bebas text-sm text-gray-400 tracking-wider uppercase">
                            Pillar {item.id} of 04
                          </span>
                        </div>

                        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl border border-white/10 bg-white/5">
                          <Icon className="w-4 h-4" style={{ color: item.color }} />
                          <span className="font-bebas text-xs uppercase tracking-widest text-white/70">
                            {item.subtitle}
                          </span>
                        </div>
                      </div>

                      {/* Main Title & Headline */}
                      <div>
                        <h3 className="font-bebas text-5xl sm:text-6xl text-white uppercase tracking-tight leading-none mb-2">
                          {item.title}
                        </h3>
                        <h4 className="font-bebas text-2xl text-[#A3E635] uppercase tracking-wide mb-4">
                          "{item.headline}"
                        </h4>

                        <p className="text-white/70 text-base sm:text-lg font-medium leading-relaxed mb-8 max-w-2xl font-flexa">
                          {item.tagline}
                        </p>

                        {/* 4 Feature Bullet Pills */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                          {item.bullets.map((bullet) => (
                            <div
                              key={bullet}
                              className="flex items-start gap-3 bg-white/5 border border-white/10 p-3.5 rounded-2xl backdrop-blur-sm"
                            >
                              <div
                                className="w-2.5 h-2.5 rounded-full shrink-0 mt-1.5"
                                style={{ backgroundColor: item.color }}
                              />
                              <span className="text-xs sm:text-sm font-semibold text-white/90 font-flexa leading-snug">
                                {bullet}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Bottom Metric & CTA Strip */}
                      <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        {/* <div className="flex items-center gap-4">
                          <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10">
                            <span className="font-bebas text-2xl leading-none block" style={{ color: item.color }}>
                              {item.metric}
                            </span>
                            <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">
                              {item.metricLabel}
                            </span>
                          </div>
                          <span className="text-xs text-white/40 font-medium hidden sm:block">
                            Engineered to IAAF &amp; FIFA specs
                          </span>
                        </div> */}

                        <button
                          className="flex items-center gap-2 font-bebas text-base uppercase tracking-wider px-7 py-3 rounded-xl text-[#09090B] font-bold shadow-[3px_3px_0px_#09090B] hover:translate-x-1 transition-all shrink-0"
                          style={{ backgroundColor: item.color }}
                        >
                          Request Technical Sheet
                          <ArrowUpRight className="w-5 h-5" />
                        </button>
                      </div>

                    </div>
                  )}

                </div>
              );
            })}

          </div>
        </FadeIn>

      </div>
    </section>
  );
}
