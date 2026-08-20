"use client";

import { useState } from "react";
import { FadeIn } from "@/components/animations/FadeIn";
import {
  Trophy,
  Trees,
  Layers,
  School,
  Smile,
  Gamepad2,
  Activity,
  Target,
  Timer,
  Grid,
  Dumbbell,
  Sparkles,
  ArrowUpRight,
  Wifi,
  Battery,
  Search,
  Globe,
  SlidersHorizontal
} from "lucide-react";

const services = [
  {
    id: "01",
    title: "Sports Ground Development",
    subtitle: "Turnkey Grounds",
    category: "Infrastructure",
    desc: "Football grounds, cricket pitches, box cricket, basketball & multi-sport courts built from base to lighting.",
    icon: Trophy,
    color: "#4285F4",
    items: ["Football Grounds", "Cricket Pitches", "Box Cricket", "Basketball & Tennis", "Multi-Sport Courts", "Skating Areas"],
  },
  {
    id: "02",
    title: "Artificial Turf & Synthetic Surfaces",
    subtitle: "High-Durability Turf",
    category: "Turf",
    desc: "Vibrant, all-weather FIFA-grade artificial turf for football, cricket practice, and multi-activity fields.",
    icon: Target,
    color: "#EA4335",
    items: ["Football Turf", "Cricket Practice Pitches", "Box Cricket Turf", "Multi-Sport Surfaces", "Activity Areas"],
  },
  {
    id: "03",
    title: "Sports Flooring",
    subtitle: "Cushioned Systems",
    category: "Flooring",
    desc: "PP interlocking tiles, EPDM, SBR rubber, and hybrid PU cushion flooring customized by sport & fall rating.",
    icon: Layers,
    color: "#34A853",
    items: ["PP Interlocking Tiles", "EPDM & SBR Rubber", "PU Cushion Surfaces", "Shock-Absorbing Safety", "Outdoor Court Tiles"],
  },
  {
    id: "04",
    title: "School Sports & Play Infra",
    subtitle: "Complete Campus Setup",
    category: "Education",
    desc: "One single partner for complete school sports ecosystems — playgrounds, tracks, courts, and soft play.",
    icon: School,
    color: "#FBBC05",
    items: ["School Sports Grounds", "Running Tracks", "Children's Playgrounds", "Swings & Slides", "Outdoor Fitness Zones"],
  },
  {
    id: "05",
    title: "Playgrounds & Children's Areas",
    subtitle: "Safe Play Zones",
    category: "Play",
    desc: "Transforming outdoor spaces into exciting, age-specific adventure zones with safety-first flooring.",
    icon: Smile,
    color: "#4285F4",
    items: ["Complete Playgrounds", "Adventure Play", "Themed Activity Zones", "Custom Play Structures", "Impact Safety Surfaces"],
  },
  {
    id: "06",
    title: "Swings & Outdoor Equipment",
    subtitle: "Moulded Play Gear",
    category: "Play",
    desc: "Heavy-duty outdoor swings, multi-play stations, slides, see-saws, and jungle gyms for parks & schools.",
    icon: Trees,
    color: "#EA4335",
    items: ["Swings & Slides", "Multi-Play Stations", "Seesaws & Climbers", "Jungle Gyms", "Merry-Go-Rounds"],
  },
  {
    id: "07",
    title: "Indoor Soft Play",
    subtitle: "Commercial & Nursery",
    category: "Play",
    desc: "Custom indoor soft play structures, ball pools, climbers, and toddler zones for schools & commercial spaces.",
    icon: Gamepad2,
    color: "#34A853",
    items: ["Soft Play Structures", "Ball Pools", "Soft Climbers", "Toddler Play Areas", "Custom Indoor Concepts"],
  },
  {
    id: "08",
    title: "Padel Courts",
    subtitle: "Professional Padel",
    category: "Racquet Sports",
    desc: "Complete Padel court construction including toughened glass, turf, structural steel, fencing, and LED lighting.",
    icon: Activity,
    color: "#FBBC05",
    items: ["Court Design", "Padel Turf", "Toughened Glass", "Fencing & Steel", "LED Lighting Systems"],
  },
  {
    id: "09",
    title: "Pickleball Courts",
    subtitle: "Trending Racquet Sport",
    category: "Racquet Sports",
    desc: "Fast-growing Pickleball court layouts with precision line markings, non-slip acrylic/PU flooring & netting.",
    icon: Activity,
    color: "#4285F4",
    items: ["Court Construction", "Acrylic/PU Surfacing", "Precision Markings", "Fencing & Nets", "Lighting & Equipment"],
  },
  {
    id: "10",
    title: "Basketball Courts",
    subtitle: "Pro Hardcourts",
    category: "Courts",
    desc: "Turnkey basketball court solutions with PP tiles, acrylic coatings, heavy-duty posts, hoops, and lighting.",
    icon: Target,
    color: "#EA4335",
    items: ["PP Interlocking Tiles", "Acrylic Surface", "Court Markings", "Basketball Poles & Hoops", "Fencing & Lighting"],
  },
  {
    id: "11",
    title: "Cricket & Box Cricket Infra",
    subtitle: "Practice & Venues",
    category: "Cricket",
    desc: "Dedicated box cricket arenas, practice pitches, ball-stopper netting, and artificial turf installations.",
    icon: Target,
    color: "#34A853",
    items: ["Box Cricket Arenas", "Practice Pitches", "Artificial Cricket Turf", "Ball Stopper Nets", "Enclosure Systems"],
  },
  {
    id: "12",
    title: "Running Tracks & Athletics",
    subtitle: "Sprint & Jogging Lanes",
    category: "Athletics",
    desc: "EPDM and spray-coat synthetic running tracks engineered for schools, universities, and athletic facilities.",
    icon: Timer,
    color: "#FBBC05",
    items: ["Running Tracks", "Jogging Lanes", "Synthetic Track Coating", "Fitness Zones", "Athletic Practice Areas"],
  },
  {
    id: "13",
    title: "Multi-Sport Courts",
    subtitle: "Space Optimization",
    category: "Courts",
    desc: "Versatile single-court setups mapped for Basketball, Volleyball, Badminton, Tennis, and Pickleball.",
    icon: Grid,
    color: "#4285F4",
    items: ["Basketball + Volleyball", "Badminton + Tennis", "Pickleball Hybrid", "Skating & General Sports"],
  },
  {
    id: "14",
    title: "Outdoor Fitness & Calisthenics",
    subtitle: "Community Health",
    category: "Fitness",
    desc: "All-weather outdoor gym equipment, functional training stations, and community exercise zones.",
    icon: Dumbbell,
    color: "#EA4335",
    items: ["Outdoor Gym Stations", "Calisthenics Rigs", "Functional Training", "Exercise Zones", "Community Fitness"],
  },
  {
    id: "15",
    title: "Custom Sports & Recreation",
    subtitle: "Tailored Engineering",
    category: "Custom",
    desc: "Bespoke projects tailored to specific site dimensions, budget constraints, age groups, and usage goals.",
    icon: Sparkles,
    color: "#34A853",
    items: ["Bespoke Layouts", "Unique Material Mix", "Age-Specific Design", "Custom Colorways", "Turnkey Handover"],
  },
];

export default function ServicesSection() {
  const [active, setActive] = useState(0);
  const activeService = services[active];

  return (
    <section id="services" className="w-full py-20 bg-[#FFF8F2] relative overflow-hidden font-flexa">

      {/* Vibrant Ambient Blobs */}
      <div className="absolute -top-24 right-[-5%] w-[500px] h-[500px] bg-[#4285F4]/10 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute top-1/2 left-[-10%] w-[500px] h-[500px] bg-[#EA4335]/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[450px] h-[450px] bg-[#34A853]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-6 relative z-10">

        {/* Section Header */}
        <FadeIn direction="up" delay={0.1}>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12 text-center lg:text-left relative">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl border-3 border-[#09090B] bg-[#4285F4] shadow-[3px_3px_0px_#09090B] mb-4 text-white font-bold">
                <span className="font-bebas text-sm tracking-widest uppercase">★ 15 CORE SERVICES ★</span>
              </div>
              <h2 className="font-bebas text-5xl sm:text-6xl lg:text-7xl text-[#09090B] uppercase tracking-tight leading-none">
                End-To-End{" "}
                <span className="relative inline-block text-[#4285F4]">
                  Solutions
                  <svg className="absolute -bottom-2 left-0 w-full h-3 fill-none text-[#4285F4]" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M1,7c16-1.5,33-3.2,49-3.3c15,0,30,1.4,45,3.3" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                </span>
              </h2>
            </div>
            <p className="text-gray-600 text-base sm:text-lg max-w-md font-medium leading-relaxed lg:text-right">
              Explore GoPlay's complete suite of{" "}
              <span className="font-bebas text-[#4285F4] tracking-wide text-lg sm:text-xl font-bold">15 sports</span>{" "}and{" "}
              <span className="font-bebas text-[#EA4335] tracking-wide text-lg sm:text-xl font-bold">recreation capabilities</span>{" "}inside our{" "}
              <span className="font-bebas text-[#34A853] tracking-wide text-lg sm:text-xl font-bold">interactive dashboard</span>.
            </p>
          </div>
        </FadeIn>

        {/* ── Apple MacBook Screen Mockup Container ── */}
        <FadeIn direction="up" delay={0.2}>
          <div className="relative mx-auto w-full max-w-[1380px]">

            {/* Floating Cartoon Sticker Badge */}
            <div className="absolute -top-5 -right-3 z-40 bg-[#34A853] text-white font-bebas text-sm px-4 py-1.5 rounded-xl border-3 border-[#09090B] shadow-[3px_3px_0px_#09090B] rotate-3 uppercase tracking-widest font-bold">
              ★ 100% TURNKEY ★
            </div>

            {/* MacBook Lid Bezel with Cartoonish Offset Shadow */}
            <div className="relative rounded-[32px] bg-white p-4 sm:p-5 shadow-[12px_12px_0px_#4285F4] border-4 border-[#09090B]">

              {/* Camera Notch Area */}
              <div className="absolute top-4 sm:top-5 left-1/2 -translate-x-1/2 w-36 sm:w-44 h-4.5 bg-[#FFF8F2] border-b-2 border-x-2 border-[#09090B] rounded-b-xl flex items-center justify-center z-30">
                <div className="w-2.5 h-2.5 rounded-full bg-[#09090B] border border-white/20 flex items-center justify-center">
                  <div className="w-1 h-1 rounded-full bg-[#4285F4]" />
                </div>
              </div>

              {/* Screen Inner Display Area */}
              <div className="relative rounded-2xl bg-white overflow-hidden border-2 border-[#09090B] shadow-inner min-h-[660px] flex flex-col font-sans">

                {/* macOS Window Header Bar */}
                <div className="bg-[#FFF8F2] border-b-2 border-[#09090B] px-5 py-3.5 flex items-center justify-between z-20 shrink-0">

                  {/* Window Control Buttons */}
                  <div className="flex items-center gap-2">
                    <div className="w-3.5 h-3.5 rounded-full bg-[#EA4335] border border-[#09090B] shadow-inner cursor-pointer" />
                    <div className="w-3.5 h-3.5 rounded-full bg-[#FBBC05] border border-[#09090B] shadow-inner cursor-pointer" />
                    <div className="w-3.5 h-3.5 rounded-full bg-[#34A853] border border-[#09090B] shadow-inner cursor-pointer" />
                  </div>

                  {/* Address Bar / Title */}
                  <div className="flex items-center gap-2 px-6 py-1.5 bg-white rounded-xl border-2 border-[#09090B] text-xs font-bold text-[#09090B] shadow-[2px_2px_0px_#09090B] w-full max-w-md justify-center">
                    <Globe className="w-4 h-4 text-[#4285F4]" />
                    <span className="truncate">goplay.in/services/overview</span>
                  </div>

                  {/* macOS Status Icons */}
                  <div className="flex items-center gap-3.5 text-[#09090B]">
                    <SlidersHorizontal className="w-4 h-4" />
                    <Wifi className="w-4 h-4" />
                    <Battery className="w-4.5 h-4.5" />
                  </div>
                </div>

                {/* macOS App Body (2-Panel UI) */}
                <div className="grid grid-cols-1 lg:grid-cols-12 flex-1 min-h-[600px]">

                  {/* Left macOS Sidebar (Span 5) */}
                  <div className="lg:col-span-5 bg-[#FFF8F2] border-r-2 border-[#09090B] flex flex-col max-h-[600px]">

                    {/* Search Bar */}
                    <div className="p-3.5 border-b-2 border-[#09090B] bg-[#FFF8F2]">
                      <div className="flex items-center gap-2.5 px-3.5 py-2 bg-white rounded-xl border-2 border-[#09090B] text-xs font-bold text-[#09090B] shadow-[2px_2px_0px_#09090B]">
                        <Search className="w-4 h-4 text-[#4285F4]" />
                        <span className="font-semibold text-gray-500">Filter 15 Capabilities...</span>
                      </div>
                    </div>

                    {/* Scrollable Items List */}
                    <div className="flex-1 overflow-y-auto custom-scrollbar">
                      {services.map((item, idx) => {
                        const isActive = idx === active;
                        return (
                          <button
                            key={item.id}
                            onClick={() => setActive(idx)}
                            className={`w-full text-left px-5 py-4 border-b border-[#09090B]/10 transition-all duration-200 flex items-center justify-between group ${
                              isActive ? "bg-white font-bold" : "hover:bg-white/60"
                            }`}
                            style={{
                              borderLeft: isActive ? `5px solid ${item.color}` : "5px solid transparent",
                            }}
                          >
                            <div className="flex items-center gap-4">
                              <span
                                className="font-bebas text-xl sm:text-2xl font-bold"
                                style={{ color: isActive ? item.color : "#9CA3AF" }}
                              >
                                {item.id}
                              </span>
                              <div>
                                <h4
                                  className={`font-bebas text-lg sm:text-xl uppercase leading-tight tracking-wide transition-colors ${
                                    isActive ? "text-[#09090B] font-bold" : "text-gray-700 group-hover:text-[#09090B]"
                                  }`}
                                >
                                  {item.title}
                                </h4>
                                <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
                                  {item.subtitle}
                                </span>
                              </div>
                            </div>

                            <ArrowUpRight
                              className={`w-5 h-5 transition-transform duration-200 ${
                                isActive ? "translate-x-0.5 -translate-y-0.5 opacity-100" : "opacity-0 group-hover:opacity-40"
                              }`}
                              style={{ color: item.color }}
                            />
                          </button>
                        );
                      })}
                    </div>

                  </div>

                  {/* Right macOS Content View (Span 7) */}
                  <div
                    className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-between relative overflow-hidden transition-all duration-300 bg-white font-flexa"
                  >
                    {/* Watermark ID */}
                    <span
                      className="absolute -bottom-12 -right-4 font-bebas leading-none select-none pointer-events-none transition-transform duration-500 font-bold"
                      style={{ fontSize: "260px", color: activeService.color, opacity: 0.08 }}
                    >
                      {activeService.id}
                    </span>

                    <div>
                      {/* Badge Category + Cartoon Badge */}
                      <div className="flex items-center gap-3 mb-6 relative z-10">
                        <span
                          className="font-bebas text-sm uppercase tracking-widest px-4 py-1.5 rounded-xl font-bold border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B] text-white"
                          style={{ backgroundColor: activeService.color }}
                        >
                          ★ {activeService.category}
                        </span>
                        <span className="font-bebas text-sm text-gray-400 tracking-wider uppercase font-bold">
                          Module {activeService.id} of 15
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="font-bebas text-5xl sm:text-6xl text-[#09090B] uppercase tracking-tight leading-none mb-3 relative z-10 font-bold">
                        {activeService.title}
                      </h3>

                      {/* Hand-Drawn Wavy Accent Squiggle */}
                      <svg className="w-20 h-3.5 mb-5 relative z-10" viewBox="0 0 60 10" fill="none" style={{ color: activeService.color }}>
                        <path d="M1,5 C10,1 20,9 30,5 C40,1 50,9 59,5" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
                      </svg>

                      {/* Description */}
                      <p className="text-gray-700 text-base sm:text-lg font-medium leading-relaxed mb-8 max-w-2xl relative z-10 font-flexa">
                        {activeService.desc}
                      </p>

                      {/* Deliverables List */}
                      <div className="relative z-10 font-flexa">
                        <h5 className="font-bebas text-xs uppercase tracking-widest text-gray-400 mb-3.5 font-bold">
                          Technical Specifications &amp; Deliverables:
                        </h5>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {activeService.items.map((deliverable) => (
                            <div
                              key={deliverable}
                              className="flex items-center gap-2.5 bg-[#FFF8F2] px-4 py-2.5 rounded-xl border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B]"
                            >
                              <div
                                className="w-2.5 h-2.5 rounded-full shrink-0"
                                style={{ backgroundColor: activeService.color }}
                              />
                              <span className="text-xs sm:text-sm font-bold text-[#09090B] font-flexa">
                                {deliverable}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Bottom Action Footer */}
                    <div className="pt-6 mt-8 border-t-2 border-dashed border-gray-300 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative z-10">
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-gray-400 block font-flexa">System Ready</span>
                        <span className="font-bebas text-lg text-[#09090B] font-bold">Custom CAD &amp; Site Evaluation</span>
                      </div>
                      <button
                        className="flex items-center gap-2 font-bebas text-base uppercase tracking-wider px-7 py-3 rounded-xl text-white border-2 border-[#09090B] shadow-[3px_3px_0px_#09090B] hover:translate-x-1 transition-all shrink-0 font-bold"
                        style={{ backgroundColor: activeService.color }}
                      >
                        Explore {activeService.subtitle}
                        <ArrowUpRight className="w-5 h-5" />
                      </button>
                    </div>

                  </div>

                </div>

              </div>

            </div>

            {/* MacBook Bottom Base & Notch Stand */}
            <div className="relative mx-auto w-[104%] -left-[2%] h-5 sm:h-6 bg-[#FFF8F2] rounded-b-2xl border-2 border-[#09090B] shadow-lg flex items-center justify-center">
              <div className="w-28 sm:w-36 h-2 sm:h-2.5 bg-[#09090B] rounded-b-md" />
            </div>

          </div>
        </FadeIn>

      </div>
    </section>
  );
}
