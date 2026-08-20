"use client";

import { FadeIn } from "@/components/animations/FadeIn";
import { CheckCircle2, XCircle, Sparkles, Building, Target, ShieldCheck, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function AboutStory() {
  return (
    <section className="w-full py-16 sm:py-24 bg-[#FFF8F2] relative font-flexa text-[#09090B] overflow-hidden">
      
      {/* Background Glow Blobs */}
      <div className="absolute top-1/4 left-[-10%] w-[500px] h-[500px] bg-[#4285F4]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-[-10%] w-[500px] h-[500px] bg-[#EA4335]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full max-w-[1400px] mx-auto px-6 relative z-10">

        {/* Section Header */}
        <FadeIn direction="up" delay={0.1}>
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl border-3 border-[#09090B] bg-[#EA4335] text-white shadow-[3px_3px_0px_#09090B] mb-4 -rotate-1 font-bold">
              <Target size={16} />
              <span className="font-bebas text-sm tracking-widest uppercase mt-0.5">
                ★ THE FOUNDING MISSION ★
              </span>
            </div>
            <h2 className="font-bebas text-4xl sm:text-6xl text-[#09090B] uppercase tracking-tight leading-none">
              WHY WE BUILT GOPLAY: FIXING A BROKEN INDUSTRY
            </h2>
            <p className="text-gray-800 text-base sm:text-xl font-medium leading-relaxed mt-4">
              For decades, schools, universities, and sports clubs across India faced a recurring nightmare: multi-vendor contractor friction, substandard counterfeit materials, and playgrounds with zero shock absorption that injured young athletes.
            </p>
          </div>
        </FadeIn>

        {/* 2-Column Split Story & Contrast Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Visual & Narrative (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <FadeIn direction="up" delay={0.15}>
              <div className="bg-white border-4 border-[#09090B] rounded-3xl p-6 sm:p-8 shadow-[8px_8px_0px_#09090B] space-y-6">
                
                <div className="relative w-full h-[280px] sm:h-[340px] rounded-2xl overflow-hidden border-3 border-[#09090B]">
                  <Image
                    src="https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=1200&q=80"
                    alt="GoPlay Sports Arena Installation"
                    fill
                    sizes="(max-width: 1024px) 100vw, 700px"
                    className="object-cover"
                  />
                  <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white/95 backdrop-blur-md border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B]">
                    <Building size={14} className="text-[#4285F4]" />
                    <span className="text-xs font-bold text-[#09090B]">Turnkey Engineering Facility, Mohali</span>
                  </div>
                </div>

                <div className="space-y-4 text-gray-700 text-base sm:text-lg leading-relaxed font-medium">
                  <p>
                    In 2018, GoPlay was founded in Mohali, Punjab with a definitive objective: <strong className="text-[#09090B]">to create India’s most trustworthy, vertically integrated sports infrastructure engineering firm.</strong>
                  </p>
                  <p>
                    By combining in-house polymer chemistry, automated acrylic batching, robotic turf weaving, and certified civil laser-grading crews under one roof, we eliminated the middleman markups and finger-pointing that plagued sports facility construction.
                  </p>
                </div>

              </div>
            </FadeIn>
          </div>

          {/* Right Column: The GoPlay Standard vs Traditional Way (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <FadeIn direction="up" delay={0.2}>
              <div className="bg-white border-4 border-[#09090B] rounded-3xl p-6 sm:p-8 shadow-[8px_8px_0px_#09090B] flex flex-col justify-between h-full">
                
                <div>
                  <h3 className="font-bebas text-2xl sm:text-3xl text-[#09090B] uppercase tracking-wide mb-6 flex items-center gap-2">
                    <ShieldCheck size={24} className="text-[#34A853]" />
                    THE GOPLAY STANDARD
                  </h3>

                  {/* Contrast List */}
                  <div className="space-y-4">
                    
                    <div className="p-4 rounded-2xl bg-[#34A853]/10 border-2 border-[#34A853] text-left">
                      <div className="flex items-center gap-2 text-xs font-bold text-[#34A853] uppercase tracking-wider mb-1">
                        <CheckCircle2 size={16} />
                        The GoPlay Way (Single-Window Turnkey)
                      </div>
                      <p className="text-xs sm:text-sm font-bold text-[#09090B]">
                        1 Dedicated Partner handles site survey, civil base, surface, fencing, lighting, and provides an 8-year warranty.
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#EA4335]/10 border-2 border-[#EA4335]/40 text-left">
                      <div className="flex items-center gap-2 text-xs font-bold text-[#EA4335] uppercase tracking-wider mb-1">
                        <XCircle size={16} />
                        The Old Multi-Vendor Method
                      </div>
                      <p className="text-xs sm:text-sm font-semibold text-gray-700">
                        Civil contractor blames the turf vendor when drainage fails; turf vendor blames the lighting crew. Zero accountability.
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#4285F4]/10 border-2 border-[#4285F4] text-left">
                      <div className="flex items-center gap-2 text-xs font-bold text-[#4285F4] uppercase tracking-wider mb-1">
                        <CheckCircle2 size={16} />
                        Direct Factory Control
                      </div>
                      <p className="text-xs sm:text-sm font-bold text-[#09090B]">
                        Zero broker markups. Virgin raw materials, DIN 18032 shock-absorption testing, and ISO 9001 quality audits.
                      </p>
                    </div>

                  </div>
                </div>

                {/* Bottom CTA */}
                <div className="pt-6 mt-6 border-t-2 border-[#09090B]/10">
                  <Link
                    href="#contact"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#4285F4] text-white border-3 border-[#09090B] shadow-[4px_4px_0px_#09090B] font-bebas text-xl tracking-wider hover:bg-[#34A853] hover:shadow-[2px_2px_0px_#09090B] hover:translate-x-0.5 hover:translate-y-0.5 transition-all font-bold"
                  >
                    <span>CONSULT OUR ENGINEERS</span>
                    <ArrowRight size={18} />
                  </Link>
                </div>

              </div>
            </FadeIn>
          </div>

        </div>

      </div>

    </section>
  );
}
