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
  ArrowRight,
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
    color: "#FF5722",
    items: ["Football Grounds", "Cricket Pitches", "Box Cricket", "Basketball & Tennis", "Multi-Sport Courts", "Skating Areas"],
  },
  {
    id: "02",
    title: "Artificial Turf & Synthetic Surfaces",
    subtitle: "High-Durability Turf",
    category: "Turf",
    desc: "Vibrant, all-weather FIFA-grade artificial turf for football, cricket practice, and multi-activity fields.",
    icon: Target,
    color: "#16A34A",
    items: ["Football Turf", "Cricket Practice Pitches", "Box Cricket Turf", "Multi-Sport Surfaces", "Activity Areas"],
  },
  {
    id: "03",
    title: "Sports Flooring",
    subtitle: "Cushioned Systems",
    category: "Flooring",
    desc: "PP interlocking tiles, EPDM, SBR rubber, and hybrid PU cushion flooring customized by sport & fall rating.",
    icon: Layers,
    color: "#0891B2",
    items: ["PP Interlocking Tiles", "EPDM & SBR Rubber", "PU Cushion Surfaces", "Shock-Absorbing Safety", "Outdoor Court Tiles"],
  },
  {
    id: "04",
    title: "School Sports & Play Infra",
    subtitle: "Complete Campus Setup",
    category: "Education",
    desc: "One single partner for complete school sports ecosystems — playgrounds, tracks, courts, and soft play.",
    icon: School,
    color: "#D97706",
    items: ["School Sports Grounds", "Running Tracks", "Children's Playgrounds", "Swings & Slides", "Outdoor Fitness Zones"],
  },
  {
    id: "05",
    title: "Playgrounds & Children's Areas",
    subtitle: "Safe Play Zones",
    category: "Play",
    desc: "Transforming outdoor spaces into exciting, age-specific adventure zones with safety-first flooring.",
    icon: Smile,
    color: "#FF5722",
    items: ["Complete Playgrounds", "Adventure Play", "Themed Activity Zones", "Custom Play Structures", "Impact Safety Surfaces"],
  },
  {
    id: "06",
    title: "Swings & Outdoor Equipment",
    subtitle: "Moulded Play Gear",
    category: "Play",
    desc: "Heavy-duty outdoor swings, multi-play stations, slides, see-saws, and jungle gyms for parks & schools.",
    icon: Trees,
    color: "#16A34A",
    items: ["Swings & Slides", "Multi-Play Stations", "Seesaws & Climbers", "Jungle Gyms", "Merry-Go-Rounds"],
  },
  {
    id: "07",
    title: "Indoor Soft Play",
    subtitle: "Commercial & Nursery",
    category: "Play",
    desc: "Custom indoor soft play structures, ball pools, climbers, and toddler zones for schools & commercial spaces.",
    icon: Gamepad2,
    color: "#0891B2",
    items: ["Soft Play Structures", "Ball Pools", "Soft Climbers", "Toddler Play Areas", "Custom Indoor Concepts"],
  },
  {
    id: "08",
    title: "Padel Courts",
    subtitle: "Professional Padel",
    category: "Racquet Sports",
    desc: "Complete Padel court construction including toughened glass, turf, structural steel, fencing, and LED lighting.",
    icon: Activity,
    color: "#D97706",
    items: ["Court Design", "Padel Turf", "Toughened Glass", "Fencing & Steel", "LED Lighting Systems"],
  },
  {
    id: "09",
    title: "Pickleball Courts",
    subtitle: "Trending Racquet Sport",
    category: "Racquet Sports",
    desc: "Fast-growing Pickleball court layouts with precision line markings, non-slip acrylic/PU flooring & netting.",
    icon: Activity,
    color: "#FF5722",
    items: ["Court Construction", "Acrylic/PU Surfacing", "Precision Markings", "Fencing & Nets", "Lighting & Equipment"],
  },
  {
    id: "10",
    title: "Basketball Courts",
    subtitle: "Pro Hardcourts",
    category: "Courts",
    desc: "Turnkey basketball court solutions with PP tiles, acrylic coatings, heavy-duty posts, hoops, and lighting.",
    icon: Target,
    color: "#16A34A",
    items: ["PP Interlocking Tiles", "Acrylic Surface", "Court Markings", "Basketball Poles & Hoops", "Fencing & Lighting"],
  },
  {
    id: "11",
    title: "Cricket & Box Cricket Infra",
    subtitle: "Practice & Venues",
    category: "Cricket",
    desc: "Dedicated box cricket arenas, practice pitches, ball-stopper netting, and artificial turf installations.",
    icon: Target,
    color: "#0891B2",
    items: ["Box Cricket Arenas", "Practice Pitches", "Artificial Cricket Turf", "Ball Stopper Nets", "Enclosure Systems"],
  },
  {
    id: "12",
    title: "Running Tracks & Athletics",
    subtitle: "Sprint & Jogging Lanes",
    category: "Athletics",
    desc: "EPDM and spray-coat synthetic running tracks engineered for schools, universities, and athletic facilities.",
    icon: Timer,
    color: "#D97706",
    items: ["Running Tracks", "Jogging Lanes", "Synthetic Track Coating", "Fitness Zones", "Athletic Practice Areas"],
  },
  {
    id: "13",
    title: "Multi-Sport Courts",
    subtitle: "Space Optimization",
    category: "Courts",
    desc: "Versatile single-court setups mapped for Basketball, Volleyball, Badminton, Tennis, and Pickleball.",
    icon: Grid,
    color: "#FF5722",
    items: ["Basketball + Volleyball", "Badminton + Tennis", "Pickleball Hybrid", "Skating & General Sports"],
  },
  {
    id: "14",
    title: "Outdoor Fitness & Calisthenics",
    subtitle: "Community Health",
    category: "Fitness",
    desc: "All-weather outdoor gym equipment, functional training stations, and community exercise zones.",
    icon: Dumbbell,
    color: "#16A34A",
    items: ["Outdoor Gym Stations", "Calisthenics Rigs", "Functional Training", "Exercise Zones", "Community Fitness"],
  },
  {
    id: "15",
    title: "Custom Sports & Recreation",
    subtitle: "Tailored Engineering",
    category: "Custom",
    desc: "Bespoke projects tailored to specific site dimensions, budget constraints, age groups, and usage goals.",
    icon: Sparkles,
    color: "#0891B2",
    items: ["Bespoke Layouts", "Unique Material Mix", "Age-Specific Design", "Custom Colorways", "Turnkey Handover"],
  },
];

export default function ServicesSection() {
  const [active, setActive] = useState(0);
  const activeService = services[active];

  return (
    <section className="w-full py-24 bg-[#FFF8F2] relative overflow-hidden font-flexa">

      {/* Vibrant Ambient Blobs */}
      <div className="absolute -top-24 right-[-5%] w-[600px] h-[600px] bg-[#FF5722]/10 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute top-1/2 left-[-10%] w-[600px] h-[600px] bg-[#0891B2]/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#16A34A]/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-6 relative z-10">

        {/* Section Header */}
        <FadeIn direction="up" delay={0.1}>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12 text-center lg:text-left relative">
            <div>
              {/* Tactical Playbook Doodles overlay */}
              {/* <svg className="absolute -top-10 -left-12 w-48 h-48 opacity-20 pointer-events-none text-[#09090B] hidden lg:block" viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="3 3">
                <path d="M15,80 Q40,40 80,65" />
                <path d="M80,65 L70,60 M80,65 L73,75" strokeDasharray="none" strokeWidth="2" />
                <path d="M20,20 L30,30 M30,20 L20,30" strokeDasharray="none" strokeWidth="2.5" />
                <circle cx="85" cy="25" r="6" strokeDasharray="none" strokeWidth="2.5" />
              </svg> */}

              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl border-2 border-[#09090B] bg-[#FF5722] shadow-[3px_3px_0px_#09090B] mb-4 -rotate-1">
                <span className="text-white font-bebas text-sm tracking-widest uppercase">★ 15 CORE SERVICES ★</span>
              </div>
              <h2 className="font-bebas text-6xl sm:text-7xl lg:text-8xl text-[#09090B] uppercase tracking-tight leading-none">
                End-To-End{" "}
                <span className="relative inline-block text-[#FF5722]">
                  Solutions
                  <svg className="absolute -bottom-3 left-0 w-full h-4 fill-none text-[#FF5722]" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M1,7c16-1.5,33-3.2,49-3.3c15,0,30,1.4,45,3.3" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                </span>
              </h2>
            </div>
            <p className="text-gray-600 text-base sm:text-lg max-w-md font-medium leading-relaxed lg:text-right">
              Explore GoPlay's complete suite of{" "}
              <span className="font-bebas text-[#FF5722] tracking-wide text-lg sm:text-xl">15 sports</span>{" "}and{" "}
              <span className="font-bebas text-[#0891B2] tracking-wide text-lg sm:text-xl">recreation capabilities</span>{" "}inside our{" "}
              <span className="font-bebas text-[#16A34A] tracking-wide text-lg sm:text-xl">interactive dashboard</span>.
            </p>
          </div>
        </FadeIn>

        {/* ── Apple MacBook Screen Mockup Container ── */}
        <FadeIn direction="up" delay={0.2}>
          <div className="relative mx-auto w-full max-w-[1380px]">

            {/* Floating Cartoon Sticker Badge */}
            <div className="absolute -top-5 -right-3 z-40 bg-[#A3E635] text-[#09090B] font-bebas text-sm px-4 py-1.5 rounded-xl border-2 border-[#09090B] shadow-[3px_3px_0px_#09090B] rotate-3 uppercase tracking-widest font-bold">
              ★ 100% TURNKEY ★
            </div>

            {/* MacBook Lid Bezel with Cartoonish Offset Shadow */}
            <div className="relative rounded-[32px] bg-[#1E1E24] p-4 sm:p-5 shadow-[8px_8px_0px_#09090B] border-3 border-[#09090B]">

              {/* Camera Notch Area */}
              <div className="absolute top-4 sm:top-5 left-1/2 -translate-x-1/2 w-36 sm:w-44 h-4.5 bg-[#141418] rounded-b-xl flex items-center justify-center z-30">
                <div className="w-2.5 h-2.5 rounded-full bg-[#0A0A0C] border border-white/10 flex items-center justify-center">
                  <div className="w-1 h-1 rounded-full bg-[#1A365D]" />
                </div>
              </div>

              {/* Screen Inner Display Area */}
              <div className="relative rounded-2xl bg-white overflow-hidden border border-[#09090B]/10 shadow-inner min-h-[660px] flex flex-col font-sans">

                {/* macOS Window Header Bar */}
                <div className="bg-[#EFEFF4] border-b border-gray-200 px-5 py-3.5 flex items-center justify-between z-20 shrink-0">

                  {/* Window Control Buttons */}
                  <div className="flex items-center gap-2">
                    <div className="w-3.5 h-3.5 rounded-full bg-[#FF5F56] border border-[#E0443E] shadow-inner cursor-pointer" />
                    <div className="w-3.5 h-3.5 rounded-full bg-[#FFBD2E] border border-[#DEA123] shadow-inner cursor-pointer" />
                    <div className="w-3.5 h-3.5 rounded-full bg-[#27C93F] border border-[#1AAB29] shadow-inner cursor-pointer" />
                  </div>

                  {/* Address Bar / Title */}
                  <div className="flex items-center gap-2 px-6 py-1.5 bg-white rounded-lg border border-gray-300/80 text-xs font-medium text-gray-600 shadow-sm w-full max-w-md justify-center">
                    <Globe className="w-4 h-4 text-gray-400" />
                    <span className="truncate">goplay.in/services/overview</span>
                  </div>

                  {/* macOS Status Icons */}
                  <div className="flex items-center gap-3.5 text-gray-400">
                    <SlidersHorizontal className="w-4 h-4" />
                    <Wifi className="w-4 h-4" />
                    <Battery className="w-4.5 h-4.5" />
                  </div>
                </div>

                {/* macOS App Body (2-Panel UI) */}
                <div className="grid grid-cols-1 lg:grid-cols-12 flex-1 min-h-[600px]">

                  {/* Left macOS Sidebar (Span 5) */}
                  <div className="lg:col-span-5 bg-[#F4F4F7] border-r border-gray-200 flex flex-col max-h-[600px]">

                    {/* Search Bar */}
                    <div className="p-3.5 border-b border-gray-200 bg-[#E9E9EE]">
                      <div className="flex items-center gap-2.5 px-3.5 py-2 bg-white rounded-xl border border-gray-300 text-xs text-gray-500 shadow-sm">
                        <Search className="w-4 h-4 text-gray-400" />
                        <span className="font-semibold text-gray-400">Filter 15 Capabilities...</span>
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
                            className={`w-full text-left px-5 py-4 border-b border-gray-200/70 transition-all duration-200 flex items-center justify-between group ${
                              isActive ? "bg-white shadow-sm" : "hover:bg-white/60"
                            }`}
                            style={{
                              borderLeft: isActive ? `5px solid ${item.color}` : "5px solid transparent",
                            }}
                          >
                            <div className="flex items-center gap-4">
                              <span
                                className="font-bebas text-xl sm:text-2xl"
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
                    style={{ backgroundColor: `${activeService.color}05` }}
                  >
                    {/* Watermark ID */}
                    <span
                      className="absolute -bottom-12 -right-4 font-bebas leading-none select-none pointer-events-none transition-transform duration-500"
                      style={{ fontSize: "260px", color: activeService.color, opacity: 0.08 }}
                    >
                      {activeService.id}
                    </span>

                    <div>
                      {/* Badge Category + Cartoon Badge */}
                      <div className="flex items-center gap-3 mb-6 relative z-10">
                        <span
                          className="font-bebas text-sm uppercase tracking-widest px-4 py-1.5 rounded-xl font-bold border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B]"
                          style={{ backgroundColor: activeService.color, color: "#09090B" }}
                        >
                          ★ {activeService.category}
                        </span>
                        <span className="font-bebas text-sm text-gray-400 tracking-wider uppercase">
                          Module {activeService.id} of 15
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="font-bebas text-5xl sm:text-6xl text-[#09090B] uppercase tracking-tight leading-none mb-3 relative z-10">
                        {activeService.title}
                      </h3>

                      {/* Hand-Drawn Wavy Accent Squiggle */}
                      <svg className="w-20 h-3.5 mb-5 relative z-10" viewBox="0 0 60 10" fill="none" style={{ color: activeService.color }}>
                        <path d="M1,5 C10,1 20,9 30,5 C40,1 50,9 59,5" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
                      </svg>

                      {/* Description */}
                      <p className="text-gray-700 text-lg sm:text-xl font-medium leading-relaxed mb-8 max-w-2xl relative z-10 font-flexa">
                        {activeService.desc}
                      </p>

                      {/* Deliverables List - Styled with font-flexa & sticker feel */}
                      <div className="relative z-10 font-flexa">
                        <h5 className="font-bebas text-xs uppercase tracking-widest text-gray-400 mb-3.5">
                          Technical Specifications &amp; Deliverables:
                        </h5>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {activeService.items.map((deliverable) => (
                            <div
                              key={deliverable}
                              className="flex items-center gap-2.5 bg-white px-4 py-2.5 rounded-xl border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B]"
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
                        <span className="font-bebas text-lg text-[#09090B]">Custom CAD &amp; Site Evaluation</span>
                      </div>
                      <button
                        className="flex items-center gap-2 font-bebas text-base uppercase tracking-wider px-7 py-3 rounded-xl text-white border-2 border-[#09090B] shadow-[3px_3px_0px_#09090B] hover:translate-x-1 hover:translate-y-[-1px] transition-all shrink-0 font-bold"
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
            <div className="relative mx-auto w-[104%] -left-[2%] h-5 sm:h-6 bg-gradient-to-b from-[#2A2A32] to-[#16161A] rounded-b-2xl border-t border-white/20 shadow-2xl flex items-center justify-center">
              <div className="w-28 sm:w-36 h-2 sm:h-2.5 bg-[#121215] rounded-b-md" />
            </div>

          </div>
        </FadeIn>

      </div>
    </section>
  );
}
