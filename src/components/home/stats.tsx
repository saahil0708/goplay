"use client";

import { FadeIn } from "@/components/animations/FadeIn";
import { Layers, Activity, Dumbbell, Flag } from "lucide-react";

export default function StatsSection() {
  const stats = [
    {
      value: "2",
      label: "Product Divisions",
      desc: "Training Equipment & Cushioned Flooring",
      shadowColor: "shadow-[8px_8px_0px_#22D3EE]",
      borderColor: "hover:border-[#22D3EE]",
      icon: <Layers className="w-8 h-8 text-[#22D3EE]" />,
      bg: "bg-[#22D3EE]/5"
    },
    {
      value: "5",
      label: "Flooring Systems",
      desc: "HPU-500, Flexlife, Eccofast, Pro-flex, Cytro",
      shadowColor: "shadow-[8px_8px_0px_#A3E635]",
      borderColor: "hover:border-[#A3E635]",
      icon: <Activity className="w-8 h-8 text-[#A3E635]" />,
      bg: "bg-[#A3E635]/5"
    },
    {
      value: "30+",
      label: "Catalogued Items",
      desc: "From Marker Cones to Cricket Stumps",
      shadowColor: "shadow-[8px_8px_0px_#FF5722]",
      borderColor: "hover:border-[#FF5722]",
      icon: <Dumbbell className="w-8 h-8 text-[#FF5722]" />,
      bg: "bg-[#FF5722]/5"
    },
    {
      value: "100%",
      label: "Made in India",
      desc: "Local Manufacturing, Global Quality Standards",
      shadowColor: "shadow-[8px_8px_0px_#FACC15]",
      borderColor: "hover:border-[#FACC15]",
      icon: <Flag className="w-8 h-8 text-[#FACC15]" />,
      bg: "bg-[#FACC15]/5"
    }
  ];

  return (
    <section className="w-full py-24 bg-[#0E1017] relative overflow-hidden font-flexa">
      
      {/* Decorative Background grid */}
      <div className="absolute inset-0 opacity-[0.03] z-0" style={{ backgroundImage: 'radial-gradient(white 1.5px, transparent 1.5px)', backgroundSize: '24px 24px' }}></div>
      
      {/* Ambient Color Blobs */}
      <div className="absolute top-10 left-[-10%] w-[450px] h-[450px] bg-[#22D3EE]/20 rounded-full blur-[130px] pointer-events-none z-0" />
      <div className="absolute bottom-[-10%] left-1/3 w-[400px] h-[400px] bg-[#A3E635]/15 rounded-full blur-[110px] pointer-events-none z-0" />
      <div className="absolute top-1/4 right-[-10%] w-[450px] h-[450px] bg-[#FF5722]/20 rounded-full blur-[130px] pointer-events-none z-0" />

      <div className="w-full max-w-[1400px] mx-auto px-6 relative z-10">
        
        {/* Title Block */}
        <div className="flex flex-col items-center text-center mb-20 relative z-10">
          <FadeIn direction="up" delay={0.1}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl border-2 border-white/20 bg-white/5 mb-4">
              <span className="text-white font-bebas text-md tracking-widest uppercase">GoPlay by the Numbers</span>
            </div>
            
            <h2 className="font-bebas text-5xl sm:text-6xl text-white uppercase tracking-tight mb-6">
              Engineered for{" "}
              <span className="relative inline-block text-[#FF5722]">
                High Performance
                {/* Hand-drawn styled curvy underline SVG */}
                <svg className="absolute -bottom-3.5 left-0 w-full h-4 text-[#FF5722] fill-none" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M1,7.2c16.5-1.5,33-3.2,49.5-3.3c15.1,0,30.3,1.4,45.3,3.3" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </span>
            </h2>
            
            <p className="text-gray-400 text-lg max-w-xl font-medium mt-2">
              We design and manufacture sports flooring and gear that makes every court safer and every drill faster.
            </p>
          </FadeIn>
        </div>

        {/* Stats Grid - Scattered & Unordered Cartoonish Rotation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 relative z-10 pt-4 pb-6">
          {stats.map((stat, idx) => {
            // Scattered transforms: rotation & translateY offsets
            const cardTransforms = [
              "-rotate-3 -translate-y-4 hover:rotate-0 hover:translate-y-0",
              "rotate-[2.5deg] translate-y-4 hover:rotate-0 hover:translate-y-0",
              "-rotate-2 -translate-y-2 hover:rotate-0 hover:translate-y-0",
              "rotate-[3.5deg] translate-y-6 hover:rotate-0 hover:translate-y-0",
            ];

            const transformClass = cardTransforms[idx % cardTransforms.length];

            return (
              <FadeIn key={idx} direction="up" delay={0.2 + idx * 0.1} className="h-full">
                <div
                  className={`h-full flex flex-col justify-between p-8 bg-[#161822] rounded-3xl border-3 border-[#09090B] ${stat.shadowColor} ${stat.borderColor} transition-all duration-300 ${transformClass} group hover:z-20 hover:scale-[1.03]`}
                >
                  {/* Icon & Label */}
                  <div>
                    <div className={`w-14 h-14 rounded-2xl ${stat.bg} border-2 border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-[3px_3px_0px_#09090B]`}>
                      {stat.icon}
                    </div>
                    <span className="font-bebas text-gray-400 text-lg tracking-wider uppercase">{stat.label}</span>
                    <h3 className="font-bebas text-7xl text-white leading-none mt-2 mb-4 group-hover:text-white transition-colors">
                      {stat.value}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-gray-400 text-sm font-semibold leading-relaxed border-t border-white/10 pt-4">
                    {stat.desc}
                  </p>

                </div>
              </FadeIn>
            );
          })}
        </div>

      </div>
    </section>
  );
}
