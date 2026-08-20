"use client";

import { FadeIn } from "@/components/animations/FadeIn";

const steps = [
  {
    number: "01",
    watermark: "01",
    title: "Consult & Survey",
    desc: "Our team visits your site, assesses dimensions, drainage, subbase condition and intended use. You get a full technical recommendation — free of charge.",
    color: "#4285F4",
    tags: ["Site Visit", "Free Assessment", "Technical Report"],
  },
  {
    number: "02",
    watermark: "02",
    title: "Design & Specify",
    desc: "We engineer the right system for your sport, budget and location. Line marking layouts, colour selections and compliance requirements are locked in before any work begins.",
    color: "#EA4335",
    tags: ["CAD Layout", "Colour Selection", "Compliance Check"],
  },
  {
    number: "03",
    watermark: "03",
    title: "Manufacture & Supply",
    desc: "All flooring systems and training equipment are manufactured in-house at our India facility. Quality-checked, packed and dispatched directly to your project site.",
    color: "#34A853",
    tags: ["Made in India", "Quality Checked", "Direct Dispatch"],
  },
  {
    number: "04",
    watermark: "04",
    title: "Install & Handover",
    desc: "Our certified installation teams lay, cure and mark your surface to exact specification. Final inspection, documentation and warranty handover — your court is ready to play.",
    color: "#FBBC05",
    tags: ["Certified Install", "Final Inspection", "Warranty Handover"],
  },
];

export default function HowItWorksSection() {
  return (
    <section className="w-full py-20 bg-[#FFF8F2] relative overflow-hidden font-flexa">

      {/* Blueprint Dot Matrix Grid Background */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#09090B 1.5px, transparent 1.5px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Ambient glowing blobs */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#4285F4]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#34A853]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full max-w-[1400px] mx-auto px-6 relative z-10">

        {/* Header */}
        <FadeIn direction="up" delay={0.1}>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14 relative">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl border-3 border-[#09090B] bg-[#4285F4] shadow-[3px_3px_0px_#09090B] mb-4 text-white font-bold">
                <span className="font-bebas text-sm tracking-widest uppercase">★ GOPLAY TACTICAL PLAYBOOK ★</span>
              </div>
              <h2 className="font-bebas text-5xl sm:text-6xl lg:text-7xl text-[#09090B] uppercase tracking-tight leading-none">
                From{" "}
                <span className="relative inline-block text-[#4285F4]">
                  Survey
                  <svg className="absolute -bottom-2 left-0 w-full h-3 fill-none text-[#4285F4]" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M1,7c16-1.5,33-3.2,49-3.3c15,0,30,1.4,45,3.3" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                </span>
                {" "}to{" "}
                <span className="text-[#09090B]">Handover</span>
              </h2>
            </div>
            <p className="text-gray-600 text-base max-w-sm font-medium leading-relaxed">
              A streamlined{" "}
              <span className="font-bebas text-[#4285F4] tracking-wide text-lg">4-phase turnkey</span>{" "}process ensuring{" "}
              <span className="font-bebas text-[#EA4335] tracking-wide text-lg">precision engineering</span>,{" "}
              <span className="font-bebas text-[#34A853] tracking-wide text-lg">total transparency</span>, and{" "}
              <span className="font-bebas text-[#FBBC05] tracking-wide text-lg">rapid delivery</span>.
            </p>
          </div>
        </FadeIn>

        {/* Unified Connected Grid Container */}
        <FadeIn direction="up" delay={0.2}>
          <div className="w-full rounded-[32px] overflow-hidden border-4 border-[#09090B] shadow-[8px_8px_0px_#09090B] bg-white">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0">
              {steps.map((step, idx) => {
                const isAlt = idx % 2 !== 0;
                const bgColor = isAlt ? "#F8F9FA" : "#FFFFFF";

                return (
                  <div
                    key={step.number}
                    className="relative flex flex-col justify-between h-full p-8 transition-colors duration-300 group overflow-hidden border-b lg:border-b-0 border-r-0 lg:border-r-3 border-[#09090B] last:border-r-0"
                    style={{
                      backgroundColor: bgColor,
                    }}
                  >

                    {/* GIANT WATERMARK NUMBER */}
                    <span
                      className="absolute -bottom-8 -right-3 font-bebas leading-none select-none pointer-events-none group-hover:scale-105 transition-transform duration-500 font-bold"
                      style={{ fontSize: "160px", color: step.color, opacity: 0.08 }}
                    >
                      {step.watermark}
                    </span>

                    <div className="relative z-10 pt-2">
                      {/* Cartoon Badge Tag */}
                      <div
                        className="inline-block px-3 py-1 rounded-xl border-2 border-[#09090B] font-bebas text-xs tracking-wider uppercase mb-4 shadow-[2px_2px_0px_#09090B] text-white font-bold"
                        style={{ backgroundColor: step.color }}
                      >
                        PHASE {step.number}
                      </div>

                      {/* Step Title */}
                      <h3 className="font-bebas text-3xl sm:text-4xl text-[#09090B] uppercase tracking-wide leading-tight mb-2">
                        {step.title}
                      </h3>

                      {/* Wavy Accent Line */}
                      <svg className="w-16 h-3 mb-4" viewBox="0 0 60 10" fill="none" style={{ color: step.color }}>
                        <path d="M1,5 C10,1 20,9 30,5 C40,1 50,9 59,5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                      </svg>

                      {/* Description */}
                      <p className="text-gray-600 text-sm leading-relaxed font-medium mb-6 font-flexa">
                        {step.desc}
                      </p>
                    </div>

                    {/* Bottom section: Tags */}
                    <div className="relative z-10 pt-4 border-t-2 border-dashed border-gray-200">
                      <div className="flex flex-wrap gap-1.5">
                        {step.tags.map((tag) => (
                          <span
                            key={tag}
                            className="font-bebas text-[11px] uppercase tracking-widest px-2.5 py-1 rounded-lg border-2 border-[#09090B] font-bold text-[#09090B] shadow-[2px_2px_0px_#09090B] bg-white"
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

      </div>
    </section>
  );
}
