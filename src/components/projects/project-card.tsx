"use client";

import Image from "next/image";
import { Project } from "@/data/projects";
import { MapPin, Calendar, ArrowUpRight, CheckCircle2 } from "lucide-react";

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

export default function ProjectCard({ project, onSelect }: ProjectCardProps) {
  return (
    <div
      onClick={() => onSelect(project)}
      className="group relative bg-white border-4 border-[#09090B] rounded-3xl overflow-hidden shadow-[6px_6px_0px_#09090B] hover:shadow-[10px_10px_0px_#09090B] hover:-translate-y-1.5 transition-all duration-300 flex flex-col cursor-pointer font-flexa"
    >
      {/* Media Image Container */}
      <div className="relative w-full h-[240px] sm:h-[260px] overflow-hidden border-b-3 border-[#09090B] bg-[#FFF8F2]">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Gradient Shadow Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/60 via-transparent to-transparent opacity-80" />

        {/* Top Tag Badge */}
        <div className="absolute top-4 left-4 z-10">
          <span
            className="inline-block px-3 py-1 text-xs font-bebas tracking-wider uppercase rounded-xl border-2 border-[#09090B] shadow-[3px_3px_0px_#09090B] text-white font-bold"
            style={{ backgroundColor: project.accentColor }}
          >
            {project.badge}
          </span>
        </div>

        {/* Category Pill on top right */}
        <div className="absolute top-4 right-4 z-10">
          <span className="inline-block px-3 py-1 text-[11px] font-bold uppercase rounded-xl border-2 border-[#09090B] bg-white text-[#09090B] shadow-[2px_2px_0px_#09090B]">
            {project.category}
          </span>
        </div>

        {/* Location & Year Banner along bottom of image */}
        <div className="absolute bottom-3 left-4 right-4 z-10 flex items-center justify-between text-white text-xs font-semibold">
          <span className="inline-flex items-center gap-1.5 bg-[#09090B]/70 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/20">
            <MapPin size={12} className="text-[#EA4335]" />
            {project.location}
          </span>
          <span className="inline-flex items-center gap-1 bg-[#09090B]/70 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/20">
            <Calendar size={12} className="text-[#4285F4]" />
            {project.year}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 flex flex-col flex-grow justify-between bg-white">
        <div>
          {/* Client Name */}
          <span className="text-[11px] font-bold text-gray-500 uppercase tracking-widest block mb-1">
            {project.client}
          </span>

          {/* Title */}
          <h3 className="font-bebas text-2xl sm:text-3xl text-[#09090B] tracking-wide leading-tight group-hover:text-[#4285F4] transition-colors line-clamp-2">
            {project.title}
          </h3>

          {/* Description snippet */}
          <p className="text-gray-600 text-sm mt-2 line-clamp-2 font-normal leading-relaxed">
            {project.description}
          </p>

          {/* Specs Micro Pills */}
          <div className="grid grid-cols-2 gap-2 mt-4">
            <div className="p-2.5 rounded-xl bg-[#FFF8F2] border-2 border-[#09090B]">
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Scale</span>
              <span className="font-bebas text-base text-[#09090B] font-bold leading-none block mt-0.5">{project.area}</span>
            </div>
            <div className="p-2.5 rounded-xl bg-[#FFF8F2] border-2 border-[#09090B]">
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Standard</span>
              <span className="font-bebas text-base text-[#34A853] font-bold leading-none block mt-0.5 truncate">{project.specs.certification.replace(" Standard", "")}</span>
            </div>
          </div>
        </div>

        {/* Bottom Action Strip */}
        <div className="pt-5 mt-5 border-t-2 border-dashed border-gray-200 flex items-center justify-between">
          <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
            {project.specs.timeline} Build
          </span>

          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border-2 border-[#09090B] bg-[#FFF8F2] group-hover:bg-[#4285F4] group-hover:text-white transition-colors shadow-[2px_2px_0px_#09090B]">
            <span className="font-bebas text-sm tracking-wider uppercase">SPECS &amp; BLUEPRINT</span>
            <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </div>
        </div>

      </div>
    </div>
  );
}
