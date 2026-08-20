import Image from "next/image";
import { FadeIn } from "@/components/animations/FadeIn";
import { Trophy } from "lucide-react";

export default function ServicesHero() {
  return (
    <section className="relative w-full min-h-[480px] sm:min-h-[540px] bg-[#FFF8F2] text-[#09090B] font-flexa overflow-hidden border-b-4 border-[#09090B] flex items-center justify-center">

      {/* Clear Hero Background Sports Field Image */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image
          src="https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=1920&q=80"
          alt="GoPlay Sports Infrastructure Arena Background"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-60 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FFF8F2]/75 via-[#FFF8F2]/45 to-[#FFF8F2]" />
      </div>

      {/* Google Color Ambient Glow Blobs */}
      <div className="absolute -top-24 left-[15%] w-[600px] h-[600px] bg-[#4285F4]/15 rounded-full blur-[140px] pointer-events-none z-10" />
      <div className="absolute top-1/4 right-[15%] w-[550px] h-[550px] bg-[#EA4335]/15 rounded-full blur-[140px] pointer-events-none z-10" />

      {/* Full-Width Content: Clean Stacked Headline Without Collision */}
      <div className="w-full max-w-[1400px] mx-auto px-6 py-14 sm:py-20 relative z-20 flex flex-col items-center text-center">
        <FadeIn direction="up" delay={0.1}>

          {/* Top Cartoon Badge Sticker */}
          <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-xl border-3 border-[#09090B] bg-[#FBBC05] text-[#09090B] shadow-[4px_4px_0px_#09090B] mb-6 -rotate-2 font-bold hover:rotate-0 transition-transform">
            <Trophy className="w-4 h-4 text-[#09090B]" />
            <span className="font-bebas text-sm sm:text-base tracking-widest uppercase mt-0.5 font-bold">
              ★ GOPLAY 15-MODULE SERVICES DIRECTORY ★
            </span>
          </div>

          {/* ── CLEAN STACKED HEADLINE (NO COLLISION / NO OVERLAP) ── */}
          <div className="flex flex-col items-center justify-center select-none mb-6">

            {/* Top Line: Solid Google Blue Pill Box ("Turnkey Engineering &") */}
            <div className="inline-block px-6 sm:px-10 py-2.5 sm:py-3.5 rounded-2xl bg-[#4285F4] text-white border-4 border-[#09090B] shadow-[6px_6px_0px_#09090B] mb-4 -rotate-1 hover:rotate-0 transition-transform">
              <span className="font-bebas text-3xl sm:text-5xl lg:text-6xl tracking-wide uppercase font-bold leading-none block">
                Turnkey Engineering &amp;
              </span>
            </div>

            {/* Bottom Line: Giant Bold Stroke ("SPORTS CAPABILITIES") with Google Green Underline */}
            <div className="relative">
              <h1
                className="font-bebas text-5xl sm:text-8xl lg:text-[120px] tracking-wider uppercase leading-none font-bold text-transparent"
                style={{
                  WebkitTextStroke: "3.5px #09090B",
                }}
              >
                SPORTS CAPABILITIES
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
          <p className="text-gray-700 text-base sm:text-xl font-normal leading-relaxed max-w-2xl mx-auto mt-6 font-flexa">
            From site survey &amp; subbase engineering to{" "}
            <span className="font-bebas text-[#4285F4] tracking-wide text-xl font-bold">synthetic turf</span>,{" "}
            <span className="font-bebas text-[#EA4335] tracking-wide text-xl font-bold">cushioned courts</span> &amp;{" "}
            <span className="font-bebas text-[#34A853] tracking-wide text-xl font-bold">play equipment</span>.
          </p>

        </FadeIn>
      </div>

    </section>
  );
}
