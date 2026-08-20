"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/animations/FadeIn";
import { Play, Pause, MapPin, ArrowUpRight, Film } from "lucide-react";

const bentoItems = [
  {
    id: "item-1",
    title: "Plaksha University FIFA Turf",
    category: "Synthetic Turf",
    location: "Mohali, Punjab",
    tag: "★ FIFA GRADE",
    color: "#4285F4",
    type: "video",
    mediaUrl: "https://assets.mixkit.co/videos/preview/mixkit-top-view-of-a-sports-field-41584-large.mp4",
    poster: "https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=800&q=80",
    colSpan: "lg:col-span-8",
    rowSpan: "h-[380px]",
    specs: "35,000 Sq. Ft. • Monofilament Turf"
  },
  {
    id: "item-2",
    title: "Chitkara Padel Court",
    category: "Padel Courts",
    location: "Punjab Campus",
    tag: "★ OLYMPIC SPEC",
    color: "#EA4335",
    type: "image",
    mediaUrl: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=800&q=80",
    colSpan: "lg:col-span-4",
    rowSpan: "h-[380px]",
    specs: "Panoramic Glass • Blue Acrylic"
  },
  {
    id: "item-3",
    title: "Dalhousie Public School",
    category: "Playgrounds",
    location: "Dalhousie, HP",
    tag: "★ SAFETY RATED",
    color: "#34A853",
    type: "image",
    mediaUrl: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80",
    colSpan: "lg:col-span-4",
    rowSpan: "h-[360px]",
    specs: "Virgin Polymer • Fall Protection"
  },
  {
    id: "item-4",
    title: "LPU IAAF Running Track",
    category: "Running Tracks",
    location: "Phagwara, Punjab",
    tag: "★ IAAF ATHLETICS",
    color: "#FBBC05",
    type: "video",
    mediaUrl: "https://assets.mixkit.co/videos/preview/mixkit-runners-on-a-running-track-41585-large.mp4",
    poster: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80",
    colSpan: "lg:col-span-8",
    rowSpan: "h-[360px]",
    specs: "13mm Full Synthetic EPDM Spray Coat"
  }
];

export default function GallerySection() {
  const [playingVideo, setPlayingVideo] = useState<string | null>(null);

  const toggleVideo = (id: string) => {
    setPlayingVideo((prev) => (prev === id ? null : id));
  };

  return (
    <section id="gallery" className="w-full py-20 bg-[#FFF8F2] relative overflow-hidden font-flexa text-[#09090B]">

      {/* Google Color Ambient Lighting */}
      <div className="absolute top-1/4 left-[-5%] w-[500px] h-[500px] bg-[#4285F4]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-[-5%] w-[500px] h-[500px] bg-[#EA4335]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full max-w-[1400px] mx-auto px-6 relative z-10">

        {/* Section Header */}
        <FadeIn direction="up" delay={0.1}>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl border-3 border-[#09090B] bg-[#34A853] text-white shadow-[3px_3px_0px_#09090B] mb-4 -rotate-1 font-bold">
                <span className="font-bebas text-sm tracking-widest uppercase">★ REAL WORK SHOWCASE ★</span>
              </div>
              <h2 className="font-bebas text-5xl sm:text-6xl lg:text-7xl text-[#09090B] uppercase tracking-tight leading-none">
                Our Work In{" "}
                <span className="relative inline-block text-[#4285F4]">
                  Motion.
                  <svg className="absolute -bottom-2 left-0 w-full h-3 fill-none text-[#4285F4]" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M1,7c16-1.5,33-3.2,49-3.3c15,0,30,1.4,45,3.3" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                </span>
              </h2>
            </div>
            <p className="text-gray-600 text-base max-w-md font-medium leading-relaxed">
              Completed stadiums, courts, and school grounds across India.
            </p>
          </div>
        </FadeIn>

        {/* ── BENTO GRID ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {bentoItems.map((item, idx) => {
            const isPlaying = playingVideo === item.id;

            return (
              <FadeIn key={item.id} direction="up" delay={0.1 + idx * 0.1} className={`${item.colSpan}`}>
                <div
                  className={`group relative ${item.rowSpan} rounded-[32px] border-4 border-[#09090B] bg-white overflow-hidden shadow-[8px_8px_0px_#09090B] hover:shadow-[12px_12px_0px_#4285F4] transition-all duration-300 flex flex-col justify-between`}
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
                        <Image
                          src={item.poster || item.mediaUrl}
                          alt={item.title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                      )}
                      
                      <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/90 via-[#09090B]/30 to-transparent opacity-80" />

                      <button
                        onClick={() => toggleVideo(item.id)}
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full border-3 border-[#09090B] bg-white text-[#09090B] flex items-center justify-center shadow-[4px_4px_0px_#09090B] group-hover:scale-110 transition-transform z-30"
                      >
                        {isPlaying ? (
                          <Pause className="w-6 h-6 text-[#4285F4]" fill="#4285F4" />
                        ) : (
                          <Play className="w-6 h-6 text-[#4285F4] ml-1" fill="#4285F4" />
                        )}
                      </button>

                      <div className="absolute top-4 right-4 z-20 flex items-center gap-2 px-3 py-1 rounded-xl bg-black/60 border border-white/20 backdrop-blur-md">
                        <Film className="w-3.5 h-3.5 text-[#4285F4]" />
                        <span className="font-bebas text-xs uppercase tracking-widest text-white font-bold">
                          {isPlaying ? "LIVE" : "VIDEO"}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="absolute inset-0 w-full h-full">
                      <Image
                        src={item.mediaUrl}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/90 via-[#09090B]/30 to-transparent opacity-80" />
                    </div>
                  )}

                  {/* TOP STICKER BADGE */}
                  <div className="relative z-20 p-5 flex justify-between items-start pointer-events-none">
                    <span
                      className="font-bebas text-xs uppercase tracking-widest px-3.5 py-1 rounded-xl border-2 border-[#09090B] font-bold shadow-[2px_2px_0px_#09090B] text-white"
                      style={{ backgroundColor: item.color }}
                    >
                      {item.tag}
                    </span>
                  </div>

                  {/* BOTTOM CONTENT OVERLAY */}
                  <div className="relative z-20 p-6 sm:p-8 flex flex-col justify-end">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white/70 mb-1">
                      <MapPin className="w-3.5 h-3.5" style={{ color: item.color }} />
                      {item.location} • {item.category}
                    </div>

                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <h3 className="font-bebas text-3xl sm:text-4xl text-white uppercase tracking-wide leading-none mb-1">
                          {item.title}
                        </h3>
                        <p className="text-white/80 text-xs sm:text-sm font-semibold font-flexa">
                          {item.specs}
                        </p>
                      </div>

                      <div
                        className="w-10 h-10 rounded-xl border-2 border-[#09090B] flex items-center justify-center text-white font-bold shadow-[2px_2px_0px_#09090B] shrink-0 group-hover:translate-x-1 transition-transform"
                        style={{ backgroundColor: item.color }}
                      >
                        <ArrowUpRight className="w-5 h-5" />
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
