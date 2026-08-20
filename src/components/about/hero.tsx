import Image from "next/image";
import { FadeIn } from "@/components/animations/FadeIn";
import { Trophy, ShieldCheck, Factory, Award, Sparkles } from "lucide-react";

export default function AboutHero() {
  return (
    <section className="relative w-full min-h-[480px] sm:min-h-[540px] bg-[#FFF8F2] text-[#09090B] font-flexa overflow-hidden flex items-center justify-center">

      {/* Clear Hero Background Sports Field Image */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image
          src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1920&q=80"
          alt="GoPlay Sports Infrastructure Headquarters & Engineering"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-50 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FFF8F2]/85 via-[#FFF8F2]/55 to-[#FFF8F2]" />
      </div>

      {/* Google Color Ambient Glow Blobs */}
      <div className="absolute -top-24 left-[15%] w-[600px] h-[600px] bg-[#4285F4]/15 rounded-full blur-[140px] pointer-events-none z-10" />
      <div className="absolute top-1/4 right-[15%] w-[550px] h-[550px] bg-[#34A853]/15 rounded-full blur-[140px] pointer-events-none z-10" />

      {/* Full-Width Content */}
      <div className="w-full max-w-[1400px] mx-auto px-6 py-14 sm:py-20 relative z-20 flex flex-col items-center text-center">
        <FadeIn direction="up" delay={0.1}>

          {/* Top Cartoon Badge Sticker */}
          <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-xl border-3 border-[#09090B] bg-[#FBBC05] text-[#09090B] shadow-[4px_4px_0px_#09090B] mb-6 -rotate-2 font-bold hover:rotate-0 transition-transform">
            <Factory className="w-4 h-4 text-[#09090B]" />
            <span className="font-bebas text-sm sm:text-base tracking-widest uppercase mt-0.5 font-bold">
              ★ ESTABLISHED 2018 • PAN-INDIA SPORTS ENGINEERING ★
            </span>
          </div>

          {/* Clean Stacked Headline */}
          <div className="flex flex-col items-center justify-center select-none mb-6">

            {/* Top Pill Box */}
            <div className="inline-block px-6 sm:px-10 py-2.5 sm:py-3.5 rounded-2xl bg-[#4285F4] text-white border-4 border-[#09090B] shadow-[6px_6px_0px_#09090B] mb-4 -rotate-1 hover:rotate-0 transition-transform">
              <span className="font-bebas text-3xl sm:text-5xl lg:text-6xl tracking-wide uppercase font-bold leading-none block">
                Pioneering India's
              </span>
            </div>

            {/* Bottom Giant Outline Text */}
            <div className="relative">
              <h1
                className="font-bebas text-5xl sm:text-8xl lg:text-[115px] tracking-wider uppercase leading-none font-bold text-transparent"
                style={{
                  WebkitTextStroke: "3.5px #09090B",
                }}
              >
                SPORTS INFRASTRUCTURE
              </h1>

              {/* Google Green Underline Curved Stroke Accent */}
              <svg
                className="absolute -bottom-4 sm:-bottom-7 right-4 sm:right-10 w-2/5 h-6 sm:h-10 text-[#34A853] fill-none"
                viewBox="0 0 100 10"
                preserveAspectRatio="none"
              >
                <path
                  d="M1,7 Q50,0 99,6"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </div>

          </div>

          {/* Subheading: Crisp Light Copy with Google Color Keywords */}
          <p className="text-gray-800 text-base sm:text-xl font-medium leading-relaxed max-w-3xl mx-auto mt-6 font-flexa">
            We bridge the gap between raw unpaved land and <span className="font-bebas text-[#4285F4] tracking-wide text-xl font-bold">FIFA</span> &amp; <span className="font-bebas text-[#EA4335] tracking-wide text-xl font-bold">IAAF certified arenas</span> — engineered 100% in-house with single-window contractor accountability across India.
          </p>

          {/* Impact Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 w-full max-w-4xl mx-auto mt-10">
            <div className="p-4 sm:p-5 rounded-2xl bg-white border-3 border-[#09090B] shadow-[4px_4px_0px_#4285F4] flex flex-col items-center">
              <span className="font-bebas text-3xl sm:text-4xl text-[#4285F4] leading-none font-bold">150+</span>
              <span className="font-flexa text-xs sm:text-sm font-bold text-gray-700 uppercase tracking-wider mt-1">Arenas Built</span>
            </div>
            <div className="p-4 sm:p-5 rounded-2xl bg-white border-3 border-[#09090B] shadow-[4px_4px_0px_#EA4335] flex flex-col items-center">
              <span className="font-bebas text-3xl sm:text-4xl text-[#EA4335] leading-none font-bold">1.2M+</span>
              <span className="font-flexa text-xs sm:text-sm font-bold text-gray-700 uppercase tracking-wider mt-1">Sq. Ft. Installed</span>
            </div>
            <div className="p-4 sm:p-5 rounded-2xl bg-white border-3 border-[#09090B] shadow-[4px_4px_0px_#FBBC05] flex flex-col items-center">
              <span className="font-bebas text-3xl sm:text-4xl text-[#09090B] leading-none font-bold">45+</span>
              <span className="font-flexa text-xs sm:text-sm font-bold text-gray-700 uppercase tracking-wider mt-1">Cities Covered</span>
            </div>
            <div className="p-4 sm:p-5 rounded-2xl bg-white border-3 border-[#09090B] shadow-[4px_4px_0px_#34A853] flex flex-col items-center">
              <span className="font-bebas text-3xl sm:text-4xl text-[#34A853] leading-none font-bold">100%</span>
              <span className="font-flexa text-xs sm:text-sm font-bold text-gray-700 uppercase tracking-wider mt-1">In-House Turnkey</span>
            </div>
          </div>

        </FadeIn>
      </div>

    </section>
  );
}
