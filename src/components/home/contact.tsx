"use client";

import { FadeIn } from "@/components/animations/FadeIn";
import { Phone, ArrowUpRight, CheckCircle2 } from "lucide-react";

export default function ContactCTASection() {
  return (
    <section className="w-full relative font-flexa">
      {/* ── PARALLAX FIXED BACKGROUND PROMISE HERO BANNER ── */}
      <div
        className="relative w-full py-20 bg-fixed bg-cover bg-center overflow-hidden"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=1920&q=80')`,
        }}
      >
        {/* Dark Vignette Overlay for High Contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#09090B]/80 via-[#09090B]/60 to-[#09090B]/40" />
        <div className="absolute inset-0 bg-[#09090B]/20" />

        <div className="w-full max-w-[1380px] mx-auto px-6 relative z-10 text-white flex flex-col items-center text-center">
          <FadeIn direction="up" delay={0.1}>
            <div className="max-w-3xl mx-auto flex flex-col items-center">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl border-2 border-white/20 bg-white/10 mb-5 font-bold backdrop-blur-md shadow-lg -rotate-1">
                <span className="text-[#A3E635] font-bebas text-sm tracking-widest uppercase">★ THE GOPLAY PROMISE ★</span>
              </div>

              <h2 className="font-bebas text-5xl sm:text-6xl lg:text-7xl uppercase tracking-tight leading-none mb-5 text-white drop-shadow-md">
                "We Don't Just Build Spaces. We Build{" "}
                <span className="relative inline-block text-[#FF5722]">
                  Experiences."
                  <svg className="absolute -bottom-2.5 left-0 w-full h-3.5 fill-none text-[#FF5722]" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M1,7c16-1.5,33-3.2,49-3.3c15,0,30,1.4,45,3.3" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                </span>
              </h2>

              <p className="text-white/85 text-lg sm:text-xl font-medium leading-relaxed mb-7 max-w-2xl font-flexa">
                Turnkey sports grounds, artificial turf, and play infrastructure engineered for schools, academies &amp; communities across India.
              </p>

              {/* Quick Action CTA Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-3.5 mb-8">
                <a
                  href="mailto:projects@goplay.in"
                  className="flex items-center gap-2 font-bebas text-xl uppercase tracking-wider px-7 py-3.5 rounded-xl bg-[#FF5722] text-white border-3 border-[#09090B] shadow-[4px_4px_0px_#09090B] hover:translate-x-1 hover:translate-y-1 transition-all"
                >
                  Start Your Project
                  <ArrowUpRight className="w-5 h-5" />
                </a>

                <a
                  href="tel:+911800467529"
                  className="flex items-center gap-2 font-bebas text-xl uppercase tracking-wider px-7 py-3.5 rounded-xl bg-white/10 text-white border-2 border-white/20 backdrop-blur-md hover:bg-white/20 transition-all"
                >
                  <Phone className="w-4.5 h-4.5 text-[#A3E635]" />
                  Call Infrastructure Team
                </a>
              </div>

              {/* 4 Core Value Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-white/20 w-full max-w-2xl">
                <div className="flex items-center justify-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#FF5722] shrink-0" />
                  <span className="font-bebas text-sm uppercase tracking-wider text-white">Safety First</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0" />
                  <span className="font-bebas text-sm uppercase tracking-wider text-white">Uncompromised Quality</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#A3E635] shrink-0" />
                  <span className="font-bebas text-sm uppercase tracking-wider text-white">Global Innovation</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#FACC15] shrink-0" />
                  <span className="font-bebas text-sm uppercase tracking-wider text-white">Customer Excellence</span>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
