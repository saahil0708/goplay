"use client";

import { useState } from "react";
import { FadeIn } from "@/components/animations/FadeIn";
import { ArrowUpRight } from "lucide-react";

const items = [
  {
    code: "MKC",
    name: "Marker Cones",
    tagline: "High-visibility slalom cones in six sizes — built for precision field drills.",
    color: "#FF5722",
    category: "Field Markers",
    image: "https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=1600&q=80",
    specs: [
      { label: "Series", value: "HC-200 → HC-180H" },
      { label: "Heights", value: "6\" to 18\"" },
      { label: "Base", value: "Pole slots & holes" },
      { label: "Colours", value: "Vivid stacked" },
    ],
    usedFor: ["Slalom Drills", "Boundary Marking", "Agility Courses", "Schools"],
  },
  {
    code: "HRD",
    name: "Hurdles",
    tagline: "Bounce-back safety frames — adjustable heights, snaps upright after every stride.",
    color: "#FF5722",
    category: "Jump Training",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1600&q=80",
    specs: [
      { label: "Series", value: "Bend & Rota" },
      { label: "Frame", value: "Bounce-back" },
      { label: "Heights", value: "Adjustable" },
      { label: "Base", value: "Anti-skid flat" },
    ],
    usedFor: ["High-Knee Drills", "Stride Training", "Plyometrics", "Academies"],
  },
  {
    code: "AGL",
    name: "Agility Ladders",
    tagline: "Flat and round rung speed ladders — single and multi-colour, fixed or movable.",
    color: "#16A34A",
    category: "Speed & Coordination",
    image: "https://images.unsplash.com/photo-1517649763962-0c623266ddc0?auto=format&fit=crop&w=1600&q=80",
    specs: [
      { label: "Series", value: "HLFF / HLFM / HLR" },
      { label: "Rungs", value: "Movable flat" },
      { label: "Zones", value: "Multi-colour" },
      { label: "Strap", value: "Heavy-duty" },
    ],
    usedFor: ["Footwork Drills", "Direction Change", "Speed Training", "Fitness Centres"],
  },
  {
    code: "TAP",
    name: "Training Arcs & Poles",
    tagline: "Slalom poles and pass-under arcs with spiked or domed base options.",
    color: "#D97706",
    category: "Skill Drills",
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1600&q=80",
    specs: [
      { label: "Series", value: "HTA & HSP" },
      { label: "Type", value: "Slalom & arcs" },
      { label: "Base", value: "Spikes or domes" },
      { label: "Shaft", value: "Flexible" },
    ],
    usedFor: ["Slalom Runs", "Ball Skills", "Dribbling", "Sports Academies"],
  },
  {
    code: "SKR",
    name: "Skip Ropes & Resistance",
    tagline: "Speed cardio ropes and dual-handle resistance tubes for full-body conditioning.",
    color: "#FF5722",
    category: "Conditioning",
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1600&q=80",
    specs: [
      { label: "Types", value: "Cord / Opaque / Clear" },
      { label: "Grip", value: "Dual-handle" },
      { label: "Resistance", value: "Up to 50 lbs" },
      { label: "Length", value: "Adjustable" },
    ],
    usedFor: ["Cardio", "Strength", "Plyometrics", "Cross-Training"],
  },
  {
    code: "OCR",
    name: "Octagon & Circle Rings",
    tagline: "Snap-clip reconfigurable hop rings — build custom agility cells on any surface.",
    color: "#0891B2",
    category: "Footwork",
    image: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=1600&q=80",
    specs: [
      { label: "Connectors", value: "Snap / velcro" },
      { label: "Profiles", value: "Octagon & round" },
      { label: "Layout", value: "Fully modular" },
      { label: "Included", value: "Carry bag" },
    ],
    usedFor: ["Hop Drills", "Agility Courses", "Warm-Ups", "Schools"],
  },
  {
    code: "KPR",
    name: "Kids Play Range",
    tagline: "Virgin-plastic chairs and toddler furniture — safe, lightweight and fade-proof.",
    color: "#16A34A",
    category: "Play",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1600&q=80",
    specs: [
      { label: "Material", value: "100% virgin plastic" },
      { label: "Profile", value: "Non-toxic eco" },
      { label: "Weight", value: "Lightweight" },
      { label: "Finish", value: "Fade-proof" },
    ],
    usedFor: ["Nurseries", "Homes", "Playrooms", "Schools"],
  },
  {
    code: "HHS",
    name: "Hula Hoops & Stumps",
    tagline: "FIG-standard gym hoops and moulded cricket stumps for target and ring drills.",
    color: "#D97706",
    category: "Target Drills",
    image: "https://images.unsplash.com/photo-1505666287802-931dc83948e9?auto=format&fit=crop&w=1600&q=80",
    specs: [
      { label: "Hoops", value: "FIG-standard 5 sizes" },
      { label: "Stumps", value: "Moulded cricket" },
      { label: "Stands", value: "Heavy-duty target" },
      { label: "Height", value: "28\" standard" },
    ],
    usedFor: ["Ring Drills", "Cricket Training", "Gymnastics", "School Sports"],
  },
];

export default function EquipmentSection() {
  const [active, setActive] = useState(0);
  const item = items[active];

  return (
    <section className="w-full bg-[#F9F9FB] font-flexa overflow-hidden">

      {/* ── Header ── */}
      <div className="w-full max-w-[1400px] mx-auto px-6 pt-10 pb-12">
        <FadeIn direction="up" delay={0.1}>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl border-2 border-[#09090B]/10 bg-white shadow-sm mb-5">
            <span className="text-[#09090B] font-bebas text-sm tracking-widest uppercase">GoPlay Training Equipment</span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
            <h2 className="font-bebas text-6xl sm:text-7xl text-[#09090B] uppercase tracking-tight leading-none">
              30+{" "}
              <span className="relative inline-block text-[#FF5722]">
                Gear Essentials
                <svg className="absolute -bottom-3 left-0 w-full h-4 fill-none text-[#FF5722]" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M1,7c16-1.5,33-3.2,49-3.3c15,0,30,1.4,45,3.3" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </span>
            </h2>
            <p className="text-gray-500 text-base max-w-sm font-medium leading-relaxed lg:text-right">
              From{" "}
              <span className="font-bebas text-[#FF5722] tracking-wide">cones</span>{" "}to{" "}
              <span className="font-bebas text-[#16A34A] tracking-wide">cricket stumps</span>{" "}—{" "}engineered for{" "}
              <span className="font-bebas text-[#0891B2] tracking-wide">schools</span>,{" "}
              <span className="font-bebas text-[#D97706] tracking-wide">academies</span>{" "}and{" "}
              <span className="font-bebas text-[#FF5722] tracking-wide">fitness training</span>.
            </p>
          </div>
        </FadeIn>
      </div>

      {/* ── Main Panel: fixed-height, two-column ── */}
      <FadeIn direction="up" delay={0.15}>
        <div className="w-full border-t-4 border-[#09090B]">
          <div className="w-full max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12">

            {/* Left: compact item list — no expand, just click */}
            <div className="lg:col-span-4 border-r-2 border-[#09090B]/8 flex flex-col">
              {items.map((it, idx) => {
                const isActive = idx === active;
                return (
                  <button
                    key={it.code}
                    onClick={() => setActive(idx)}
                    className="relative w-full text-left flex items-center gap-4 px-6 py-[18px] border-b-2 border-[#09090B]/[0.07] group transition-all duration-200"
                    style={{ backgroundColor: isActive ? `${it.color}0C` : "transparent" }}
                  >
                    {/* Active left bar */}
                    {isActive && (
                      <div className="absolute left-0 top-0 bottom-0 w-[3px] rounded-r-full" style={{ backgroundColor: it.color }} />
                    )}

                    {/* Number */}
                    <span
                      className="font-bebas text-2xl w-7 shrink-0 leading-none transition-colors"
                      style={{ color: isActive ? it.color : "#09090B30" }}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>

                    {/* Name */}
                    <span
                      className={`font-bebas text-xl uppercase tracking-wide flex-1 leading-tight transition-all duration-200 ${
                        isActive ? "text-[#09090B]" : "text-[#09090B]/40 group-hover:text-[#09090B]/70"
                      }`}
                    >
                      {it.name}
                    </span>

                    {/* Category — only on active */}
                    {isActive ? (
                      <span
                        className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-md shrink-0"
                        style={{ color: it.color, backgroundColor: `${it.color}15` }}
                      >
                        {it.category}
                      </span>
                    ) : (
                      <span className="font-mono text-[10px] text-[#09090B]/20 shrink-0 tracking-widest">{it.code}</span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Right: detail panel — changes on click, no scroll */}
            <div className="lg:col-span-8 relative flex flex-col overflow-hidden bg-[#F9F9FB]" style={{ minHeight: "560px" }}>

              {/* Equipment Background Material Image Overlay */}
              <div className="absolute inset-0 z-0 pointer-events-none">
                <img
                  key={item.code}
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover opacity-45 scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#F9F9FB]/90 via-[#F9F9FB]/75 to-[#F9F9FB]/40" />
              </div>

              {/* Giant background code watermark */}
              <span
                className="absolute right-[-2%] bottom-[-4%] font-bebas leading-none select-none pointer-events-none"
                style={{ fontSize: "clamp(130px, 18vw, 260px)", color: item.color, opacity: 0.05 }}
              >
                {item.code}
              </span>

              {/* Top meta bar */}
              <div className="flex items-center gap-3 px-8 py-4 border-b-2 border-[#09090B]/[0.06] shrink-0">
                <span className="font-mono text-xs text-[#09090B]/25 uppercase tracking-[0.2em]">
                  {item.code} · {String(active + 1).padStart(2, "0")} of {items.length}
                </span>
                <div className="flex-1 h-px bg-[#09090B]/6" />
                <span className="font-mono text-xs uppercase tracking-[0.15em]" style={{ color: item.color }}>
                  {item.category}
                </span>
              </div>

              {/* Main content */}
              <div className="flex-1 flex flex-col justify-between px-8 py-10 relative z-10">

                {/* Top block */}
                <div>
                  <h3
                    className="font-bebas text-6xl sm:text-7xl uppercase tracking-tight leading-none mb-4"
                    style={{ color: "#09090B" }}
                  >
                    {item.name}
                  </h3>
                  <p className="text-[#09090B]/50 text-[17px] leading-relaxed font-medium max-w-lg mb-8">
                    {item.tagline}
                  </p>

                  {/* 4-col spec cards */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                    {item.specs.map((s) => (
                      <div
                        key={s.label}
                        className="flex flex-col p-4 rounded-2xl border-2"
                        style={{ borderColor: `${item.color}20`, backgroundColor: `${item.color}07` }}
                      >
                        <span className="text-[10px] font-bold uppercase tracking-widest text-[#09090B]/35 mb-1.5">{s.label}</span>
                        <span className="font-bebas text-lg text-[#09090B] leading-tight">{s.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom block */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                  {/* Used-for tags */}
                  <div className="flex flex-wrap gap-2">
                    {item.usedFor.map((tag) => (
                      <span
                        key={tag}
                        className="font-bebas text-sm uppercase tracking-wider px-3 py-1.5 rounded-lg border"
                        style={{ color: item.color, borderColor: `${item.color}30`, backgroundColor: `${item.color}08` }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  <button
                    className="flex items-center gap-2 font-bebas text-base uppercase tracking-wider px-6 py-3 rounded-xl border-2 border-[#09090B]/15 text-[#09090B] hover:border-[#09090B] transition-all duration-200 shrink-0"
                  >
                    Request Info
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Accent bottom bar */}
              <div className="h-1 w-full shrink-0 transition-all duration-300" style={{ backgroundColor: item.color }} />
            </div>

          </div>
        </div>
      </FadeIn>

      {/* Bottom border */}
      <div className="w-full max-w-[1400px] mx-auto">
        <div className="h-1 bg-[#09090B] mx-6" />
      </div>

    </section>
  );
}
