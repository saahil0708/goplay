import Image from "next/image";
import { FadeIn } from "@/components/animations/FadeIn";
import { Phone, Mail, MapPin, Clock, Sparkles, ShieldCheck, CheckCircle2 } from "lucide-react";

export default function ContactHero() {
  return (
    <section className="relative w-full min-h-[440px] sm:min-h-[480px] bg-[#FFF8F2] text-[#09090B] font-flexa overflow-hidden flex items-center justify-center">
      
      {/* Background Ambient Field Imagery with Vignette */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image
          src="https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=1920&q=80"
          alt="GoPlay Sports Infrastructure Consultation Desk"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-35 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FFF8F2]/90 via-[#FFF8F2]/65 to-[#FFF8F2]" />
      </div>

      {/* Google Color Ambient Glow Blobs */}
      <div className="absolute -top-24 left-[15%] w-[600px] h-[600px] bg-[#4285F4]/15 rounded-full blur-[140px] pointer-events-none z-10" />
      <div className="absolute top-1/4 right-[15%] w-[550px] h-[550px] bg-[#34A853]/15 rounded-full blur-[140px] pointer-events-none z-10" />

      {/* Full-Width Content */}
      <div className="w-full max-w-[1400px] mx-auto px-6 py-14 sm:py-20 relative z-20 flex flex-col items-center text-center">
        
        {/* Cartoon Sticker Pill */}
        <FadeIn direction="down" delay={0.05}>
          <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-xl border-3 border-[#09090B] bg-[#FBBC05] text-[#09090B] shadow-[4px_4px_0px_#09090B] mb-6 -rotate-1 font-bold select-none hover:rotate-0 transition-transform">
            <Sparkles size={18} className="text-[#09090B]" />
            <span className="font-bebas text-sm sm:text-base tracking-widest uppercase mt-0.5">
              ★ TALK TO SPORTS INFRASTRUCTURE ENGINEERS ★
            </span>
          </div>
        </FadeIn>

        {/* Main Display Headline */}
        <FadeIn direction="up" delay={0.1}>
          <h1 className="font-bebas text-5xl sm:text-7xl lg:text-8xl tracking-tight uppercase leading-[0.9] mb-6 text-[#09090B] max-w-5xl">
            BUILD YOUR NEXT{" "}
            <span className="relative inline-block text-[#4285F4]">
              CHAMPIONSHIP ARENA
              <svg className="absolute -bottom-2 left-0 w-full h-3 sm:h-4 fill-none text-[#4285F4]" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M1,7c16-1.5,33-3.2,49-3.3c15,0,30,1.4,45,3.3" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
        </FadeIn>

        {/* Enhanced Subheading */}
        <FadeIn direction="up" delay={0.15}>
          <p className="text-gray-800 text-lg sm:text-2xl font-medium max-w-3xl leading-relaxed mb-8">
            Book a complimentary <span className="text-[#4285F4] font-bold">on-site laser topographic survey</span>, request certified material samples, or get a detailed <span className="text-[#34A853] font-bold">CAD turnkey estimate</span> for your institution within 48 hours.
          </p>
        </FadeIn>

        {/* 4 Quick Impact Badges */}
        <FadeIn direction="up" delay={0.2}>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 w-full max-w-4xl">
            <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-white border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B]">
              <Clock size={18} className="text-[#4285F4] shrink-0" />
              <span className="font-bebas text-sm sm:text-base text-[#09090B] font-bold leading-tight">48-Hr Survey Response</span>
            </div>
            <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-white border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B]">
              <ShieldCheck size={18} className="text-[#34A853] shrink-0" />
              <span className="font-bebas text-sm sm:text-base text-[#09090B] font-bold leading-tight">8-Year SLA Warranty</span>
            </div>
            <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-white border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B]">
              <MapPin size={18} className="text-[#EA4335] shrink-0" />
              <span className="font-bebas text-sm sm:text-base text-[#09090B] font-bold leading-tight">45+ Cities Coverage</span>
            </div>
            <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-white border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B]">
              <CheckCircle2 size={18} className="text-[#FBBC05] shrink-0" />
              <span className="font-bebas text-sm sm:text-base text-[#09090B] font-bold leading-tight">100% In-House Chemistry</span>
            </div>
          </div>
        </FadeIn>

      </div>

    </section>
  );
}
