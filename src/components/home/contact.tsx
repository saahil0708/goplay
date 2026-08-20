"use client";

import { FadeIn } from "@/components/animations/FadeIn";
import { Phone, ArrowUpRight, CheckCircle2 } from "lucide-react";

export default function ContactCTASection() {
  return (
    <section id="contact" className="w-full relative font-flexa">
      {/* ── PARALLAX FIXED BACKGROUND PROMISE HERO BANNER ── */}
      <div
        className="relative w-full py-16 bg-fixed bg-cover bg-center overflow-hidden"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=1920&q=80')`,
        }}
      >
        {/* Dark Vignette Overlay for High Contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#09090B]/85 via-[#09090B]/65 to-[#09090B]/45" />

        <div className="w-full max-w-[1380px] mx-auto px-6 relative z-10 text-white flex flex-col items-center text-center">
          <FadeIn direction="up" delay={0.1}>
            <div className="max-w-3xl mx-auto flex flex-col items-center">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl border-2 border-white/20 bg-[#4285F4] text-white mb-4 font-bold shadow-lg -rotate-1">
                <span className="font-bebas text-sm tracking-widest uppercase">★ THE GOPLAY PROMISE ★</span>
              </div>

              <h2 className="font-bebas text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-none mb-4 text-white drop-shadow-md">
                "We Don't Just Build Spaces. We Build{" "}
                <span className="relative inline-block text-[#4285F4]">
                  Experiences."
                  <svg className="absolute -bottom-2 left-0 w-full h-3 fill-none text-[#4285F4]" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M1,7c16-1.5,33-3.2,49-3.3c15,0,30,1.4,45,3.3" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                </span>
              </h2>

              <p className="text-white/85 text-base sm:text-lg font-medium leading-relaxed mb-6 max-w-xl font-flexa">
                Turnkey sports grounds, synthetic turf &amp; play infrastructure across India.
              </p>

              {/* Quick Action CTA Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
                <a
                  href="mailto:projects@goplay.in"
                  className="flex items-center gap-2 font-bebas text-xl uppercase tracking-wider px-7 py-3.5 rounded-xl bg-[#4285F4] text-white border-3 border-[#09090B] shadow-[4px_4px_0px_#09090B] hover:bg-[#3367D6] transition-all font-bold"
                >
                  Start Your Project
                  <ArrowUpRight className="w-5 h-5" />
                </a>

                <a
                  href="tel:+911800467529"
                  className="flex items-center gap-2 font-bebas text-xl uppercase tracking-wider px-7 py-3.5 rounded-xl bg-white text-[#09090B] border-3 border-[#09090B] shadow-[4px_4px_0px_#09090B] hover:bg-[#FBBC05] transition-all font-bold"
                >
                  <Phone className="w-4.5 h-4.5 text-[#4285F4]" />
                  Call Infrastructure Team
                </a>
              </div>

              {/* 4 Core Value Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-white/20 w-full max-w-2xl">
                <div className="flex items-center justify-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#4285F4] shrink-0" />
                  <span className="font-bebas text-sm uppercase tracking-wider text-white">Safety First</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#EA4335] shrink-0" />
                  <span className="font-bebas text-sm uppercase tracking-wider text-white">Quality First</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#34A853] shrink-0" />
                  <span className="font-bebas text-sm uppercase tracking-wider text-white">Global Tech</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#FBBC05] shrink-0" />
                  <span className="font-bebas text-sm uppercase tracking-wider text-white">Excellence</span>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
