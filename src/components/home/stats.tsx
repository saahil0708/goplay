"use client";

import { FadeIn } from "@/components/animations/FadeIn";
import { Layers, Activity, Dumbbell, Flag } from "lucide-react";

export default function StatsSection() {
  const stats = [
    {
      value: "2",
      label: "Product Divisions",
      desc: "Training Equipment & Cushioned Flooring",
      shadowColor: "shadow-[8px_8px_0px_#09090B]",
      borderColor: "border-4 border-[#09090B]",
      icon: <Layers className="w-8 h-8 text-[#4285F4]" />,
      bg: "bg-[#4285F4]/10",
      accent: "#4285F4"
    },
    {
      value: "5",
      label: "Flooring Systems",
      desc: "HPU-500, Flexlife, Eccofast, Pro-flex, Cytro",
      shadowColor: "shadow-[8px_8px_0px_#09090B]",
      borderColor: "border-4 border-[#09090B]",
      icon: <Activity className="w-8 h-8 text-[#EA4335]" />,
      bg: "bg-[#EA4335]/10",
      accent: "#EA4335"
    },
    {
      value: "30+",
      label: "Catalogued Items",
      desc: "From Marker Cones to Cricket Stumps",
      shadowColor: "shadow-[8px_8px_0px_#09090B]",
      borderColor: "border-4 border-[#09090B]",
      icon: <Dumbbell className="w-8 h-8 text-[#34A853]" />,
      bg: "bg-[#34A853]/10",
      accent: "#34A853"
    },
    {
      value: "100%",
      label: "Made in India",
      desc: "Local Manufacturing, Global Quality Standards",
      shadowColor: "shadow-[8px_8px_0px_#09090B]",
      borderColor: "border-4 border-[#09090B]",
      icon: <Flag className="w-8 h-8 text-[#FBBC05]" />,
      bg: "bg-[#FBBC05]/10",
      accent: "#FBBC05"
    }
  ];

  return (
    <section className="w-full py-20 bg-[#FFF8F2] relative overflow-hidden font-flexa">
      
      {/* Google Ambient Color Blobs */}
      <div className="absolute top-10 left-[-10%] w-[450px] h-[450px] bg-[#4285F4]/10 rounded-full blur-[130px] pointer-events-none z-0" />
      <div className="absolute bottom-[-10%] left-1/3 w-[400px] h-[400px] bg-[#34A853]/10 rounded-full blur-[110px] pointer-events-none z-0" />
      <div className="absolute top-1/4 right-[-10%] w-[450px] h-[450px] bg-[#EA4335]/10 rounded-full blur-[130px] pointer-events-none z-0" />

      <div className="w-full max-w-[1400px] mx-auto px-6 relative z-10">
        
        {/* Title Block */}
        <div className="flex flex-col items-center text-center mb-16 relative z-10">
          <FadeIn direction="up" delay={0.1}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl border-3 border-[#09090B] bg-[#4285F4] text-white shadow-[3px_3px_0px_#09090B] mb-4 font-bold">
              <span className="font-bebas text-sm tracking-widest uppercase font-bold">GoPlay by the Numbers</span>
            </div>
            
            <h2 className="font-bebas text-5xl sm:text-6xl text-[#09090B] uppercase tracking-tight mb-4">
              Engineered for{" "}
              <span className="relative inline-block text-[#EA4335]">
                High Performance
                <svg className="absolute -bottom-3.5 left-0 w-full h-4 text-[#EA4335] fill-none" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M1,7.2c16.5-1.5,33-3.2,49.5-3.3c15.1,0,30.3,1.4,45.3,3.3" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </span>
            </h2>
            
            <p className="text-gray-600 text-base sm:text-lg max-w-xl font-medium mt-2 leading-relaxed">
              We design and manufacture sports flooring and gear that makes every court safer and every drill faster.
            </p>
          </FadeIn>
        </div>

        {/* Stats Grid - Scattered & Unordered Cartoonish Rotation with Full Google Colors */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 relative z-10 pt-4 pb-6">
          {stats.map((stat, idx) => {
            const cardTransforms = [
              "-rotate-3 -translate-y-4 hover:rotate-0 hover:translate-y-0",
              "rotate-[2.5deg] translate-y-4 hover:rotate-0 hover:translate-y-0",
              "-rotate-2 -translate-y-2 hover:rotate-0 hover:translate-y-0",
              "rotate-[3.5deg] translate-y-6 hover:rotate-0 hover:translate-y-0",
            ];

            const transformClass = cardTransforms[idx % cardTransforms.length];

            // 4 Google Colors: Blue (#4285F4), Red (#EA4335), Green (#34A853), Yellow (#FBBC05)
            const googleColors = [
              { bg: "bg-[#4285F4]", text: "text-white", label: "text-white/80", val: "text-white", border: "border-white/20" },
              { bg: "bg-[#EA4335]", text: "text-white", label: "text-white/80", val: "text-white", border: "border-white/20" },
              { bg: "bg-[#34A853]", text: "text-white", label: "text-white/80", val: "text-white", border: "border-white/20" },
              { bg: "bg-[#FBBC05]", text: "text-[#09090B]", label: "text-[#09090B]/80", val: "text-[#09090B]", border: "border-[#09090B]/15" },
            ];

            const theme = googleColors[idx % googleColors.length];

            return (
              <FadeIn key={idx} direction="up" delay={0.2 + idx * 0.1} className="h-full">
                <div
                  className={`h-full flex flex-col justify-between p-8 rounded-3xl ${theme.bg} ${stat.borderColor} ${stat.shadowColor} transition-all duration-300 ${transformClass} group hover:z-20 hover:scale-[1.03]`}
                >
                  {/* Icon & Label */}
                  <div>
                    <div className="w-14 h-14 rounded-2xl bg-white text-[#09090B] border-2 border-[#09090B] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-[3px_3px_0px_#09090B]">
                      <span className="text-[#09090B]">{stat.icon}</span>
                    </div>
                    <span className={`font-bebas text-lg tracking-wider uppercase font-bold ${theme.label}`}>
                      {stat.label}
                    </span>
                    <h3 className={`font-bebas text-7xl leading-none mt-2 mb-4 font-bold ${theme.val}`}>
                      {stat.value}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className={`text-sm font-semibold leading-relaxed border-t-2 border-dashed ${theme.border} pt-4 ${theme.text}`}>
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
