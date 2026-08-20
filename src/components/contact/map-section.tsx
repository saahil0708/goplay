"use client";

import { FadeIn } from "@/components/animations/FadeIn";
import { MapPin, Navigation, Compass, ExternalLink, Plane, Train, Clock, Factory, ShieldCheck, Sparkles } from "lucide-react";

export default function ContactMapSection() {
  const mapQuery = "Industrial+Area+Phase+8B+Mohali+Punjab+160055";

  return (
    <section className="w-full py-16 sm:py-20 bg-[#FFF8F2] relative font-flexa text-[#09090B] overflow-hidden border-t-2 border-[#09090B]/10">
      
      {/* Background Ambient Multi-Color Glows */}
      <div className="absolute top-1/2 left-[-10%] w-[500px] h-[500px] bg-[#4285F4]/10 rounded-full blur-[160px] pointer-events-none -translate-y-1/2" />
      <div className="absolute top-1/2 right-[-10%] w-[500px] h-[500px] bg-[#34A853]/10 rounded-full blur-[160px] pointer-events-none -translate-y-1/2" />

      <div className="w-full max-w-[1340px] mx-auto px-6 sm:px-8 relative z-10">

        {/* Section Header */}
        <FadeIn direction="up" delay={0.1}>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12 select-none">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl border-3 border-[#09090B] bg-[#34A853] text-white shadow-[3px_3px_0px_#09090B] mb-3 -rotate-1 font-bold">
                <Navigation size={16} />
                <span className="font-bebas text-sm sm:text-base tracking-widest uppercase mt-0.5">
                  ★ CENTRAL MANUFACTURING PLANT &amp; LAB ★
                </span>
              </div>
              <h2 className="font-bebas text-4xl sm:text-6xl lg:text-7xl text-[#09090B] uppercase tracking-tight leading-none">
                VISIT OUR HEADQUARTERS
              </h2>
            </div>
            
            <p className="text-gray-800 text-base sm:text-lg max-w-lg font-medium leading-relaxed font-flexa">
              Experience our robotic turf tufting lines, polymer formulation labs, and meet senior civil engineers at our central Mohali plant.
            </p>
          </div>
        </FadeIn>

        {/* ── MAP & SINGLE LOCATION DETAILS CONTAINER ── */}
        <FadeIn direction="up" delay={0.15}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* 1. Google Map Iframe (8 Cols) */}
            <div className="lg:col-span-8 h-[380px] sm:h-[450px] lg:h-[480px] rounded-3xl border-4 border-[#09090B] shadow-[8px_8px_0px_#09090B] overflow-hidden relative bg-gray-100">
              <iframe
                title="GoPlay Mohali Plant Headquarters"
                src={`https://maps.google.com/maps?q=${mapQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                className="w-full h-full border-0 filter saturate-[1.1] contrast-[1.05]"
                loading="lazy"
                allowFullScreen
              />

              {/* Coordinates Badge */}
              <div className="absolute top-4 left-4 z-10 px-3.5 py-1.5 rounded-xl bg-[#09090B] text-white border-2 border-white/40 text-xs font-mono font-bold shadow-md flex items-center gap-2 select-none">
                <Compass size={14} className="text-[#FBBC05]" />
                <span>30.7046° N, 76.7179° E</span>
              </div>
            </div>

            {/* 2. Location Intelligence Card (4 Cols) */}
            <div className="lg:col-span-4 h-full flex flex-col justify-between p-7 sm:p-8 rounded-3xl bg-white border-4 border-[#09090B] shadow-[8px_8px_0px_#09090B] relative overflow-hidden">
              
              {/* Top Google Blue Accent Line */}
              <div className="absolute top-0 left-0 right-0 h-2.5 bg-[#4285F4]" />

              <div className="space-y-4 pt-1">
                
                {/* Type Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg border-2 border-[#09090B] bg-[#FFF8F2] text-[11px] font-mono font-bold uppercase tracking-wider text-[#09090B]">
                  <Factory size={14} className="text-[#4285F4]" />
                  <span>CENTRAL MANUFACTURING PLANT</span>
                </div>

                <h3 className="font-bebas text-3xl sm:text-4xl text-[#09090B] tracking-wide leading-tight">
                  MOHALI HEADQUARTERS
                </h3>

                <div className="space-y-3 pt-1 text-xs sm:text-sm font-medium text-gray-700 font-flexa">
                  
                  {/* Address */}
                  <div className="flex items-start gap-3 p-3 rounded-2xl bg-[#FFF8F2] border-2 border-[#09090B]">
                    <MapPin size={18} className="text-[#EA4335] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block font-mono">Plant Address</span>
                      <span className="text-gray-900 font-semibold">Plot No. 421, Industrial Area Phase 8B, Mohali, Punjab 160055</span>
                    </div>
                  </div>

                  {/* Transit Airport */}
                  <div className="flex items-start gap-3 p-3 rounded-2xl bg-[#FFF8F2] border-2 border-[#09090B]">
                    <Plane size={18} className="text-[#4285F4] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block font-mono">Transit Access</span>
                      <span className="text-gray-900 font-semibold">12 Mins from Chandigarh Int'l Airport (IXC)</span>
                    </div>
                  </div>

                  {/* Operational Timings */}
                  <div className="flex items-start gap-3 p-3 rounded-2xl bg-[#FFF8F2] border-2 border-[#09090B]">
                    <Clock size={18} className="text-[#34A853] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block font-mono">Plant Visiting Hours</span>
                      <span className="text-gray-900 font-semibold">Mon – Sat: 9:00 AM – 7:00 PM IST</span>
                    </div>
                  </div>

                </div>

              </div>

              {/* Get Directions Action CTA */}
              <div className="pt-5">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#09090B] text-white border-3 border-[#09090B] shadow-[4px_4px_0px_#4285F4] font-bebas text-xl uppercase tracking-wider hover:bg-[#4285F4] hover:shadow-[2px_2px_0px_#09090B] transition-all font-bold group"
                >
                  <span>GET DIRECTIONS ON MAP</span>
                  <ExternalLink size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>

            </div>

          </div>
        </FadeIn>

      </div>

    </section>
  );
}
