"use client";

import { useEffect } from "react";
import Image from "next/image";
import { Project } from "@/data/projects";
import { X, MapPin, Calendar, Layers, ShieldCheck, CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (project) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#09090B]/70 backdrop-blur-md animate-fadeIn">
      {/* Modal Container */}
      <div 
        className="relative w-full max-w-4xl max-h-[90vh] bg-[#FFF8F2] border-4 border-[#09090B] rounded-3xl shadow-[10px_10px_0px_#09090B] overflow-hidden flex flex-col font-flexa text-[#09090B] z-10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b-3 border-[#09090B] bg-white">
          <div className="flex items-center gap-3">
            <span 
              className="px-3.5 py-1 text-xs font-bebas tracking-wider uppercase rounded-xl border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B] text-white font-bold"
              style={{ backgroundColor: project.accentColor }}
            >
              {project.badge}
            </span>
            <span className="text-xs sm:text-sm font-bold text-gray-500 uppercase tracking-wider">
              {project.category}
            </span>
          </div>

          <button
            onClick={onClose}
            aria-label="Close Project Details"
            className="p-2 rounded-xl border-2 border-[#09090B] bg-[#FFF8F2] hover:bg-[#EA4335] hover:text-white transition-colors shadow-[2px_2px_0px_#09090B]"
          >
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-6">
          
          {/* Main Image Banner */}
          <div className="relative w-full h-[280px] sm:h-[360px] rounded-2xl overflow-hidden border-3 border-[#09090B] shadow-[4px_4px_0px_#09090B]">
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover"
            />
            <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-white/95 backdrop-blur-md border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B]">
              <MapPin size={14} className="text-[#EA4335]" />
              <span className="text-xs font-bold text-[#09090B]">{project.location}</span>
            </div>
            <div className="absolute bottom-4 right-4 inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-white/95 backdrop-blur-md border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B]">
              <Calendar size={14} className="text-[#4285F4]" />
              <span className="text-xs font-bold text-[#09090B]">Delivered {project.year}</span>
            </div>
          </div>

          {/* Title & Client */}
          <div>
            <div className="text-xs sm:text-sm font-bold text-gray-500 uppercase tracking-widest mb-1">
              Client: {project.client}
            </div>
            <h2 className="font-bebas text-3xl sm:text-5xl text-[#09090B] tracking-wide leading-none">
              {project.title}
            </h2>
            <p className="text-gray-700 text-base sm:text-lg font-medium leading-relaxed mt-3">
              {project.description}
            </p>
          </div>

          {/* Technical Specs Blueprint Grid */}
          <div>
            <h3 className="font-bebas text-xl sm:text-2xl text-[#09090B] tracking-wider uppercase mb-3 flex items-center gap-2">
              <Layers size={20} className="text-[#4285F4]" />
              Technical Engineering Blueprint
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
              <div className="p-3.5 rounded-2xl bg-white border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B]">
                <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block">Surface Spec</span>
                <span className="font-bebas text-lg text-[#09090B] font-bold mt-0.5 block">{project.specs.surface}</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-white border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B]">
                <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block">Subbase Engineering</span>
                <span className="font-bebas text-lg text-[#09090B] font-bold mt-0.5 block">{project.specs.subbase}</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-white border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B]">
                <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block">Area Scale</span>
                <span className="font-bebas text-lg text-[#09090B] font-bold mt-0.5 block">{project.area}</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-white border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B]">
                <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block">Certification</span>
                <span className="font-bebas text-lg text-[#34A853] font-bold mt-0.5 block">{project.specs.certification}</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-white border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B]">
                <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block">Warranty</span>
                <span className="font-bebas text-lg text-[#EA4335] font-bold mt-0.5 block">{project.specs.warranty}</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-white border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B]">
                <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block">Build Timeline</span>
                <span className="font-bebas text-lg text-[#4285F4] font-bold mt-0.5 block">{project.specs.timeline}</span>
              </div>
            </div>
          </div>

          {/* Key Deliverables Checklist */}
          <div>
            <h3 className="font-bebas text-xl sm:text-2xl text-[#09090B] tracking-wider uppercase mb-3 flex items-center gap-2">
              <ShieldCheck size={20} className="text-[#34A853]" />
              Project Highlights & Inclusions
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.features.map((feat, i) => (
                <div key={i} className="flex items-start gap-2.5 p-3 rounded-xl bg-white border-2 border-[#09090B]">
                  <CheckCircle2 size={16} className="text-[#34A853] mt-0.5 shrink-0" />
                  <span className="text-xs sm:text-sm font-semibold text-[#09090B]">{feat}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:p-6 bg-white border-t-3 border-[#09090B] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs sm:text-sm font-semibold text-gray-600">
            Want an arena like this for your school, club, or sports facility?
          </div>
          <Link
            href="/contact"
            onClick={onClose}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#4285F4] text-white border-2 border-[#09090B] shadow-[4px_4px_0px_#09090B] font-bebas text-xl tracking-wider hover:bg-[#34A853] hover:shadow-[2px_2px_0px_#09090B] hover:translate-x-0.5 hover:translate-y-0.5 transition-all font-bold"
          >
            <span>REQUEST FREE QUOTE</span>
            <ArrowRight size={18} />
          </Link>
        </div>

      </div>
    </div>
  );
}
