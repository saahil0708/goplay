"use client";

import { useEffect, useRef, useState } from "react";
import { GraduationCap, MapPin, CheckCircle2 } from "lucide-react";

interface ClientTestimonial {
  quote: (hlColor: string) => React.ReactNode;
  name: string;
  role: string;
  location: string;
  image: string;
  highlight: string;
}

const clientTestimonials: ClientTestimonial[] = [
  {
    quote: (hlColor: string) => (
      <>
        GoPlay engineered our entire multi-sport complex with FIFA-grade synthetic turf and running tracks. Their <span className={`font-bebas tracking-widest text-[20px] ${hlColor}`}>turnkey execution was flawless</span>.
      </>
    ),
    name: "Plaksha University",
    role: "Campus Infrastructure Directorate",
    location: "Mohali, Punjab",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=150&q=80",
    highlight: "FIFA & IAAF Grade",
  },
  {
    quote: (hlColor: string) => (
      <>
        Having access to Olympic-spec Padel courts and Box Cricket arenas on campus has <span className={`font-bebas tracking-widest text-[20px] ${hlColor}`}>transformed our student athletic culture</span>.
      </>
    ),
    name: "Chitkara University",
    role: "Sports & Athletics Department",
    location: "Punjab & Himachal",
    image: "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=150&q=80",
    highlight: "Olympic Spec",
  },
  {
    quote: (hlColor: string) => (
      <>
        The high-impact PU cushioned flooring and cricket practice pitches installed by GoPlay have <span className={`font-bebas tracking-widest text-[20px] ${hlColor}`}>elevated our training standard</span>.
      </>
    ),
    name: "Lovely Professional University (LPU)",
    role: "Sports Complex Management",
    location: "Phagwara, Punjab",
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=150&q=80",
    highlight: "World-Class Infra",
  },
  {
    quote: (hlColor: string) => (
      <>
        Their all-weather sub-zero synthetic turf and critical fall-height safety play zone give our students <span className={`font-bebas tracking-widest text-[20px] ${hlColor}`}>safe year-round playtime</span>.
      </>
    ),
    name: "Dalhousie Public School",
    role: "School Principal & Management",
    location: "Dalhousie, HP",
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=150&q=80",
    highlight: "All-Weather Setup",
  },
  {
    quote: (hlColor: string) => (
      <>
        GoPlay's non-toxic 100% virgin plastic playground equipment and multi-sport tiles are <span className={`font-bebas tracking-widest text-[20px] ${hlColor}`}>built for heavy daily student use</span>.
      </>
    ),
    name: "Delhi Public School (DPS)",
    role: "K-12 Infrastructure Committee",
    location: "Multiple Campuses",
    image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=150&q=80",
    highlight: "Safety Certified",
  },
];

// Duplicate cards for seamless infinite physics curve scrolling
const duplicatedTestimonials = [
  ...clientTestimonials,
  ...clientTestimonials,
  ...clientTestimonials,
];

export default function ClientsSection() {
  const scrollX = useRef(0);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [dimensions, setDimensions] = useState({ w: 1920, cx: 960 });

  useEffect(() => {
    const handleResize = () => {
      setDimensions({
        w: window.innerWidth,
        cx: window.innerWidth / 2,
      });
    };
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    let animationFrameId: number;
    let lastTime = performance.now();
    const CARD_WIDTH = 450;
    const TOTAL_WIDTH = CARD_WIDTH * duplicatedTestimonials.length;

    const animate = (time: number) => {
      const delta = time - lastTime;
      lastTime = time;

      // Move 80 pixels per second (leftward continuous physics loop)
      scrollX.current -= (80 * delta) / 1000;

      cardsRef.current.forEach((card, idx) => {
        if (!card) return;

        let x = (idx * CARD_WIDTH + scrollX.current) % TOTAL_WIDTH;
        if (x < -CARD_WIDTH) x += TOTAL_WIDTH;

        // Calculate physics for the U-Shape string curve
        const cardCenter = x + CARD_WIDTH / 2;

        // Parabola mapping to an SVG Quadratic Bezier Curve (120px depth center)
        const dipDepth = 120;
        const y =
          dipDepth *
          (1 - Math.pow((cardCenter - dimensions.cx) / dimensions.cx, 2));

        // Derivative slope for mathematical clip rotation along the string curve
        const slope =
          ((-2 * dipDepth) / Math.pow(dimensions.cx, 2)) *
          (cardCenter - dimensions.cx);
        const physicsAngle = Math.atan(slope) * (180 / Math.PI);

        // Organic character rotations for hanging polaroids
        const organicRotations = [-2, 3, -1, 2];
        const finalAngle =
          physicsAngle + organicRotations[idx % organicRotations.length];

        // Apply physical 3D transforms
        card.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${finalAngle}deg)`;
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [dimensions.cx]);

  return (
    <section className="w-full pt-24 pb-12 px-4 sm:px-6 relative overflow-hidden bg-[#FFF8F2] text-[#09090B] font-flexa">

      {/* Blueprint Dot Matrix Grid Background */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#09090B 1.5px, transparent 1.5px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Google Ambient Glow Blobs */}
      <div className="absolute top-[10%] left-[-5%] w-[40%] h-[60%] bg-[#4285F4]/10 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[30%] h-[50%] bg-[#34A853]/10 rounded-full blur-[100px] pointer-events-none z-0" />

      <div className="w-full max-w-[1350px] mx-auto relative z-10 flex flex-col">
        {/* Section Header */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl border-3 border-[#09090B] bg-[#FBBC05] text-[#09090B] shadow-[3px_3px_0px_#09090B] mb-4 -rotate-1 font-bold">
            <span className="font-bebas text-sm tracking-widest uppercase">
              ★ PROVEN TRUST &amp; REPUTATION ★
            </span>
          </div>

          <h2 className="text-6xl sm:text-7xl lg:text-8xl font-bebas text-[#09090B] tracking-tight leading-none uppercase">
            Our Client{" "}
            <span className="relative inline-block text-[#4285F4]">
              Voices.
              <svg className="absolute -bottom-3 left-0 w-full h-4 fill-none text-[#4285F4]" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M1,7c16-1.5,33-3.2,49-3.3c15,0,30,1.4,45,3.3" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>
          </h2>

          <p className="text-lg sm:text-xl text-gray-600 font-medium leading-relaxed max-w-2xl mt-4 font-flexa">
            Hear directly from university directors, sports academies, and K-12 principal boards who trust GoPlay as their{" "}
            <span className="font-bebas text-[#4285F4] tracking-wide text-2xl font-bold">turnkey infrastructure partner</span>.
          </p>
        </div>

        {/* Dynamic Physics Hanging Canvas */}
        <div className="relative w-[100vw] left-1/2 -translate-x-1/2 h-[560px] overflow-hidden group">
          {/* Parabolic Hanging SVG String */}
          <svg
            className="absolute top-0 left-0 w-full h-[500px] pointer-events-none z-10"
            preserveAspectRatio="none"
          >
            <path
              d={`M 0 10 Q ${dimensions.cx} 250 ${dimensions.w} 10`}
              fill="none"
              stroke="#09090B"
              strokeOpacity="0.25"
              strokeWidth="2.5"
            />
          </svg>

          {/* Hanging Cards Container */}
          <div className="absolute top-0 left-0 w-full h-full">
            {duplicatedTestimonials.map((testimonial, idx) => {
              // Google Theme Color Cycling
              const cardThemes = [
                { bg: "bg-[#4285F4]", text: "text-white/95", hl: "text-white font-extrabold", name: "text-white", role: "text-white/80", clip: "bg-[#09090B]" },
                { bg: "bg-white", text: "text-[#09090B]/80", hl: "text-[#EA4335] font-extrabold", name: "text-[#09090B]", role: "text-[#EA4335]", clip: "bg-[#EA4335]" },
                { bg: "bg-[#34A853]", text: "text-white/95", hl: "text-white font-extrabold", name: "text-white", role: "text-white/80", clip: "bg-[#09090B]" },
                { bg: "bg-[#FBBC05]", text: "text-[#09090B]/95", hl: "text-[#09090B] font-extrabold", name: "text-[#09090B]", role: "text-[#09090B]/80", clip: "bg-[#4285F4]" },
                { bg: "bg-white", text: "text-[#09090B]/80", hl: "text-[#4285F4] font-extrabold", name: "text-[#09090B]", role: "text-[#4285F4]", clip: "bg-[#4285F4]" },
              ];

              const theme = cardThemes[idx % cardThemes.length];
              const isDarkCard = theme.bg !== "bg-white" && theme.bg !== "bg-[#FBBC05]";

              return (
                <div
                  key={idx}
                  ref={(el) => {
                    cardsRef.current[idx] = el;
                  }}
                  className="absolute top-0 left-0 w-[450px] flex flex-col items-center pointer-events-auto origin-[50%_15px] will-change-transform"
                >
                  {/* Hanging Clip */}
                  <div
                    className={`relative w-6 h-10 ${theme.clip} rounded-md z-20 flex flex-col items-center pt-2 shadow-[0_4px_10px_rgba(0,0,0,0.2)] -mb-3`}
                  >
                    <div className="w-2.5 h-2.5 bg-[#FFF8F2] rounded-full shadow-inner" />
                    <div className="absolute bottom-2 w-4 h-[2px] bg-white/30 rounded-full" />
                  </div>

                  {/* Testimonial Card */}
                  <div
                    className={`w-[360px] md:w-[390px] ${theme.bg} border-3 border-[#09090B] rounded-[2rem] p-8 shadow-[8px_8px_0px_#09090B] relative z-10 flex flex-col justify-between`}
                  >
                    {/* Badge */}
                    <div className="mb-4">
                      <span
                        className={`font-bebas text-xs uppercase tracking-widest px-3 py-1 rounded-xl border-2 border-[#09090B] font-bold ${
                          isDarkCard ? "bg-white text-[#09090B]" : "bg-[#4285F4] text-white"
                        }`}
                      >
                        ★ {testimonial.highlight}
                      </span>
                    </div>

                    <p className={`text-[15px] md:text-[17px] font-flexa ${theme.text} leading-[1.6] mb-6 font-medium`}>
                      "{testimonial.quote(theme.hl)}"
                    </p>

                    <div
                      className={`flex items-center gap-4 relative z-10 mt-auto pt-5 border-t ${
                        isDarkCard ? "border-white/20" : "border-[#09090B]/10"
                      }`}
                    >
                      <div className="w-12 h-12 rounded-2xl overflow-hidden border-2 border-[#09090B] shrink-0 shadow-[2px_2px_0px_#09090B]">
                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <h4 className={`text-[19px] font-bebas tracking-wide ${theme.name} uppercase leading-none`}>
                          {testimonial.name}
                        </h4>
                        <p className={`text-[11px] ${theme.role} font-bold tracking-wider uppercase mt-1`}>
                          {testimonial.role} • {testimonial.location}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
