"use client";

import { FadeIn } from "@/components/animations/FadeIn";
import { ArrowUpRight, ShieldCheck } from "lucide-react";

const steps = [
  {
    number: "01",
    watermark: "01",
    title: "Consult & Survey",
    desc: "Our team visits your site, assesses dimensions, drainage, subbase condition and intended use. You get a full technical recommendation — free of charge.",
    color: "#FF5722",
    tags: ["Site Visit", "Free Assessment", "Technical Report"],
  },
  {
    number: "02",
    watermark: "02",
    title: "Design & Specify",
    desc: "We engineer the right system for your sport, budget and location. Line marking layouts, colour selections and compliance requirements are locked in before any work begins.",
    color: "#22D3EE",
    tags: ["CAD Layout", "Colour Selection", "Compliance Check"],
  },
  {
    number: "03",
    watermark: "03",
    title: "Manufacture & Supply",
    desc: "All flooring systems and training equipment are manufactured in-house at our India facility. Quality-checked, packed and dispatched directly to your project site.",
    color: "#A3E635",
    tags: ["Made in India", "Quality Checked", "Direct Dispatch"],
  },
  {
    number: "04",
    watermark: "04",
    title: "Install & Handover",
    desc: "Our certified installation teams lay, cure and mark your surface to exact specification. Final inspection, documentation and warranty handover — your court is ready to play.",
    color: "#FACC15",
    tags: ["Certified Install", "Final Inspection", "Warranty Handover"],
  },
];

export default function HowItWorksSection() {
  return (
    <section className="w-full py-24 bg-[#09090B] relative overflow-hidden font-flexa">

      {/* Ambient glowing blobs */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#FF5722]/8 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-[#22D3EE]/8 rounded-full blur-[140px] pointer-events-none" />

      {/* Background tech grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(white 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="w-full max-w-[1400px] mx-auto px-6 relative z-10">

        {/* Header */}
        <FadeIn direction="up" delay={0.1}>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16 relative">
            <div>
              {/* Playbook Doodles background overlay */}
              {/* <svg className="absolute -top-10 -left-12 w-48 h-48 opacity-20 pointer-events-none text-white hidden lg:block" viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="3 3">
                <path d="M15,80 Q40,40 80,65" />
                <path d="M80,65 L70,60 M80,65 L73,75" strokeDasharray="none" strokeWidth="2" />
                <path d="M20,20 L30,30 M30,20 L20,30" strokeDasharray="none" strokeWidth="2.5" />
                <circle cx="85" cy="25" r="6" strokeDasharray="none" strokeWidth="2.5" />
              </svg> */}

              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl border-2 border-[#09090B] bg-[#FF5722] shadow-[3px_3px_0px_#09090B] mb-5 -rotate-1">
                <span className="text-white font-bebas text-sm tracking-widest uppercase">★ GOPLAY TACTICAL PLAYBOOK ★</span>
              </div>
              <h2 className="font-bebas text-6xl sm:text-7xl lg:text-8xl text-white uppercase tracking-tight leading-none">
                From{" "}
                <span className="relative inline-block text-[#FF5722]">
                  Survey
                  <svg className="absolute -bottom-3 left-0 w-full h-4 fill-none text-[#FF5722]" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M1,7c16-1.5,33-3.2,49-3.3c15,0,30,1.4,45,3.3" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                </span>
                {" "}to{" "}
                <span className="text-white">Handover</span>
              </h2>
            </div>
            <p className="text-white/50 text-base sm:text-lg max-w-sm font-medium leading-relaxed lg:text-right">
              A streamlined{" "}
              <span className="font-bebas text-[#FF5722] tracking-wide text-lg sm:text-xl">4-phase turnkey</span>{" "}process ensuring{" "}
              <span className="font-bebas text-[#22D3EE] tracking-wide text-lg sm:text-xl">precision engineering</span>,{" "}
              <span className="font-bebas text-[#A3E635] tracking-wide text-lg sm:text-xl">total transparency</span>, and{" "}
              <span className="font-bebas text-[#FACC15] tracking-wide text-lg sm:text-xl">rapid delivery</span>.
            </p>
          </div>
        </FadeIn>

        {/* Unified Connected Grid Container — No gaps, vertical dividers */}
        <FadeIn direction="up" delay={0.2}>
          <div className="w-full rounded-2xl overflow-hidden border-3 border-[#09090B] shadow-[8px_8px_0px_#FF5722]">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0">
              {steps.map((step, idx) => {
                const isAlt = idx % 2 !== 0; // Alternate bg color: odd dark (#09090B), even lighter color tint (#22D3EE / #FACC15)

                const bgColor = isAlt ? `${step.color}25` : "#09090B";

                return (
                  <div
                    key={step.number}
                    className="relative flex flex-col justify-between h-full p-8 transition-colors duration-300 group overflow-hidden border-b lg:border-b-0 border-r-0 lg:border-r border-white/10 last:border-r-0"
                    style={{
                      backgroundColor: bgColor,
                    }}
                  >

                    {/* GIANT WATERMARK NUMBER "01", "02"... */}
                    <span
                      className="absolute -bottom-8 -right-3 font-bebas leading-none select-none pointer-events-none group-hover:scale-105 transition-transform duration-500"
                      style={{ fontSize: "160px", color: step.color, opacity: isAlt ? 0.18 : 0.08 }}
                    >
                      {step.watermark}
                    </span>

                    <div className="relative z-10 pt-4">
                      {/* Cartoon Badge Tag */}
                      <div className="inline-block px-3 py-1 rounded-lg border-2 border-[#09090B] bg-white font-bebas text-xs tracking-wider uppercase mb-4 shadow-[2px_2px_0px_#09090B]" style={{ color: step.color }}>
                        PHASE {step.number}
                      </div>

                      {/* Step Title */}
                      <h3 className="font-bebas text-3xl sm:text-4xl text-white uppercase tracking-wide leading-tight mb-3">
                        {step.title}
                      </h3>

                      {/* Wavy Accent Line */}
                      <svg className="w-16 h-3 mb-5" viewBox="0 0 60 10" fill="none" style={{ color: step.color }}>
                        <path d="M1,5 C10,1 20,9 30,5 C40,1 50,9 59,5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                      </svg>

                      {/* Description */}
                      <p className="text-white/70 text-sm sm:text-[15px] leading-relaxed font-medium mb-8">
                        {step.desc}
                      </p>
                    </div>

                    {/* Bottom section: Tags */}
                    <div className="relative z-10 pt-4 border-t border-white/10">
                      <div className="flex flex-wrap gap-1.5">
                        {step.tags.map((tag) => (
                          <span
                            key={tag}
                            className="font-bebas text-[11px] uppercase tracking-widest px-2.5 py-1 rounded-lg border font-medium"
                            style={{
                              color: step.color,
                              borderColor: `${step.color}35`,
                              backgroundColor: `${step.color}12`,
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>
          </div>
        </FadeIn>

        {/* Enhanced Bottom Strip */}
        {/*<FadeIn direction="up" delay={0.4}>
          <div className="mt-16 rounded-3xl border-2 border-white/10 bg-white/[0.02] backdrop-blur-md p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#A3E635]/10 border-2 border-[#A3E635]/30 flex items-center justify-center shrink-0 text-[#A3E635]">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bebas text-xl text-white tracking-wide uppercase">Turnkey Execution Guarantee</h4>
                <p className="text-white/40 text-xs sm:text-sm font-medium">
                  Every installation is backed by an <span className="text-[#A3E635] font-bold">8-Year Warranty</span> and lifetime technical support.
                </p>
              </div>
            </div>

            <button className="w-full sm:w-auto flex items-center justify-center gap-3 font-bebas text-lg uppercase tracking-wider px-8 py-4 rounded-2xl bg-[#FF5722] text-white border-2 border-[#FF5722] hover:bg-transparent hover:text-[#FF5722] transition-all duration-300 shadow-[0_0_20px_rgba(255,87,34,0.3)] shrink-0">
              Request Site Assessment
              <ArrowUpRight className="w-5 h-5" />
            </button>
          </div>
        </FadeIn>*/}

      </div>
    </section>
  );
}
