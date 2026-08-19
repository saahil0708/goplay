"use client";

import { useState } from "react";
import { FadeIn } from "@/components/animations/FadeIn";
import { Play, Pause, MapPin, ArrowUpRight, CheckCircle2, Film } from "lucide-react";

const bentoItems = [
  {
    id: "item-1",
    title: "Plaksha University FIFA Turf",
    category: "Synthetic Turf",
    location: "Mohali, Punjab",
    tag: "★ FIFA GRADE",
    color: "#FF5722",
    type: "video",
    // Premium sports turf video loop
    mediaUrl: "https://assets.mixkit.co/videos/preview/mixkit-top-view-of-a-[#FF5722]-sports-field-41584-large.mp4",
    poster: "https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=800&q=80",
    colSpan: "lg:col-span-8",
    rowSpan: "h-[420px]",
    specs: "35,000 Sq. Ft. • 50mm Monofilament • Shockpad Subbase"
  },
  {
    id: "item-2",
    title: "Chitkara Padel Court",
    category: "Padel Courts",
    location: "Punjab Campus",
    tag: "★ OLYMPIC SPEC",
    color: "#0891B2",
    type: "image",
    mediaUrl: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=800&q=80",
    colSpan: "lg:col-span-4",
    rowSpan: "h-[420px]",
    specs: "Panoramic Glass • Blue Acrylic Surface"
  },
  {
    id: "item-3",
    title: "Dalhousie Public School Play Zone",
    category: "Playgrounds",
    location: "Dalhousie, HP",
    tag: "★ SAFETY CERTIFIED",
    color: "#16A34A",
    type: "image",
    mediaUrl: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80",
    colSpan: "lg:col-span-4",
    rowSpan: "h-[400px]",
    specs: "100% Virgin Polymer • Fall-Height Protection"
  },
  {
    id: "item-4",
    title: "LPU IAAF Running Track",
    category: "Running Tracks",
    location: "Phagwara, Punjab",
    tag: "★ IAAF ATHLETICS",
    color: "#D97706",
    type: "video",
    mediaUrl: "https://assets.mixkit.co/videos/preview/mixkit-runners-on-a-running-track-41585-large.mp4",
    poster: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80",
    colSpan: "lg:col-span-8",
    rowSpan: "h-[400px]",
    specs: "13mm Full Synthetic EPDM Spray Coat • 8-Lane Layout"
  }
];

export default function GallerySection() {
  const [playingVideo, setPlayingVideo] = useState<string | null>(null);

  const toggleVideo = (id: string) => {
    setPlayingVideo((prev) => (prev === id ? null : id));
  };

  return (
    <section className="w-full py-28 bg-[#09090B] relative overflow-hidden font-flexa text-white">

      {/* Spreading Ambient Color Lighting */}
      <div className="absolute top-1/4 left-[-5%] w-[650px] h-[650px] bg-[#FF5722]/15 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-[-5%] w-[650px] h-[650px] bg-[#0891B2]/15 rounded-full blur-[160px] pointer-events-none" />

      {/* Blueprint Dot Overlay */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(white 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />

      <div className="w-full max-w-[1400px] mx-auto px-6 relative z-10">

        {/* Section Header */}
        <FadeIn direction="up" delay={0.1}>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl border-2 border-[#09090B] bg-[#A3E635] text-[#09090B] shadow-[3px_3px_0px_#09090B] mb-4 -rotate-1 font-bold">
                <span className="font-bebas text-sm tracking-widest uppercase">★ REAL ACTION SHOWCASE ★</span>
              </div>
              <h2 className="font-bebas text-6xl sm:text-7xl lg:text-8xl text-white uppercase tracking-tight leading-none">
                Our Work In{" "}
                <span className="relative inline-block text-[#FF5722]">
                  Motion.
                  <svg className="absolute -bottom-3 left-0 w-full h-4 fill-none text-[#FF5722]" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M1,7c16-1.5,33-3.2,49-3.3c15,0,30,1.4,45,3.3" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                </span>
              </h2>
            </div>
            <p className="text-white/60 text-base sm:text-lg max-w-md font-medium leading-relaxed lg:text-right">
              Live footage &amp; high-res captures of completed stadiums, courts, and school grounds across India.
            </p>
          </div>
        </FadeIn>

        {/* ── ASYMMETRICAL STYLISH BENTO GRID (Videos + Images) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {bentoItems.map((item, idx) => {
            const isPlaying = playingVideo === item.id;

            return (
              <FadeIn key={item.id} direction="up" delay={0.1 + idx * 0.1} className={`${item.colSpan}`}>
                <div
                  className={`group relative ${item.rowSpan} rounded-3xl border-3 border-[#09090B] bg-[#121215] overflow-hidden shadow-[8px_8px_0px_#09090B] hover:shadow-[12px_12px_0px_#FF5722] transition-all duration-500 flex flex-col justify-between`}
                >
                  
                  {/* MEDIA CONTAINER */}
                  {item.type === "video" ? (
                    <div className="absolute inset-0 w-full h-full">
                      {isPlaying ? (
                        <video
                          src={item.mediaUrl}
                          autoPlay
                          loop
                          muted
                          playsInline
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <img
                          src={item.poster}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                      )}
                      
                      {/* Dark Overlay Gradient */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/40 to-transparent opacity-85" />

                      {/* Video Play/Pause Floating Button */}
                      <button
                        onClick={() => toggleVideo(item.id)}
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full border-3 border-[#09090B] bg-white text-[#09090B] flex items-center justify-center shadow-[4px_4px_0px_#09090B] group-hover:scale-110 transition-transform z-30"
                      >
                        {isPlaying ? (
                          <Pause className="w-7 h-7 text-[#FF5722]" fill="#FF5722" />
                        ) : (
                          <Play className="w-7 h-7 text-[#FF5722] ml-1" fill="#FF5722" />
                        )}
                      </button>

                      {/* Live Video Indicator Chip */}
                      <div className="absolute top-5 right-5 z-20 flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-black/60 border border-white/20 backdrop-blur-md">
                        <Film className="w-4 h-4 text-[#FF5722]" />
                        <span className="font-bebas text-xs uppercase tracking-widest text-white">
                          {isPlaying ? "LIVE PLAYING" : "VIDEO SHOWCASE"}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="absolute inset-0 w-full h-full">
                      <img
                        src={item.mediaUrl}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/30 to-transparent opacity-85" />
                    </div>
                  )}

                  {/* TOP STICKER BADGE */}
                  <div className="relative z-20 p-6 flex justify-between items-start pointer-events-none">
                    <span
                      className="font-bebas text-xs uppercase tracking-widest px-4 py-1.5 rounded-xl border-2 border-[#09090B] font-bold shadow-[2px_2px_0px_#09090B]"
                      style={{ backgroundColor: item.color, color: "#09090B" }}
                    >
                      {item.tag}
                    </span>
                  </div>

                  {/* BOTTOM CONTENT OVERLAY */}
                  <div className="relative z-20 p-8 flex flex-col justify-end">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                      <MapPin className="w-3.5 h-3.5" style={{ color: item.color }} />
                      {item.location} • {item.category}
                    </div>

                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <h3 className="font-bebas text-4xl sm:text-5xl text-white uppercase tracking-wide leading-none mb-2">
                          {item.title}
                        </h3>
                        <p className="text-white/70 text-sm font-semibold font-flexa max-w-xl">
                          {item.specs}
                        </p>
                      </div>

                      <div
                        className="w-12 h-12 rounded-2xl border-2 border-[#09090B] flex items-center justify-center text-[#09090B] font-bold shadow-[3px_3px_0px_#09090B] shrink-0 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                        style={{ backgroundColor: item.color }}
                      >
                        <ArrowUpRight className="w-6 h-6" />
                      </div>
                    </div>
                  </div>

                </div>
              </FadeIn>
            );
          })}
        </div>

      </div>
    </section>
  );
}
