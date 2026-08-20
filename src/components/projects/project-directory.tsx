"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { FadeIn } from "@/components/animations/FadeIn";
import { PROJECTS_DATA, PROJECT_CATEGORIES, ProjectCategory, Project } from "@/data/projects";
import {
  Search,
  MapPin,
  Calendar,
  Layers,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  SlidersHorizontal,
  ChevronRight,
  Eye,
  Trophy
} from "lucide-react";
import Link from "next/link";

export default function ProjectsDirectory() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProjectId, setSelectedProjectId] = useState<string>(PROJECTS_DATA[0]?.id || "");
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);

  // Filter projects based on category and search query
  const filteredProjects = useMemo(() => {
    return PROJECTS_DATA.filter((proj) => {
      const matchesCategory =
        selectedCategory === "All" || proj.category === selectedCategory;

      const matchesSearch =
        searchQuery.trim() === "" ||
        proj.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        proj.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
        proj.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        proj.specs.surface.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Active project object (fallback to first filtered item if current selection is filtered out)
  const activeProject = useMemo(() => {
    const found = filteredProjects.find((p) => p.id === selectedProjectId);
    return found || filteredProjects[0] || null;
  }, [filteredProjects, selectedProjectId]);

  const handleSelectProject = (project: Project) => {
    setSelectedProjectId(project.id);
    setActiveImageIndex(0);
  };

  return (
    <section id="projects-directory" className="w-full py-12 sm:py-20 bg-[#FFF8F2] relative font-flexa text-[#09090B]">
      
      {/* Background Subtle Grid Texture */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#09090B 1.5px, transparent 1.5px), linear-gradient(90deg, #09090B 1.5px, transparent 1.5px)`,
          backgroundSize: "40px 40px"
        }}
      />

      <div className="w-full max-w-[1400px] mx-auto px-6 relative z-10">

        {/* Section Header & Controls */}
        <FadeIn direction="up" delay={0.1}>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl border-3 border-[#09090B] bg-[#FBBC05] text-[#09090B] shadow-[3px_3px_0px_#09090B] mb-3 -rotate-1 font-bold">
                <Sparkles size={16} />
                <span className="font-bebas text-sm tracking-widest uppercase mt-0.5">
                  ★ INTERACTIVE ARENA EXPLORER ★
                </span>
              </div>
              <h2 className="font-bebas text-4xl sm:text-6xl text-[#09090B] uppercase tracking-tight leading-none">
                PROJECT PORTFOLIO INDEX
              </h2>
              <p className="text-gray-700 text-sm sm:text-base font-medium max-w-xl mt-2.5 leading-relaxed">
                Filter by sport discipline, search by city or client, and inspect <span className="text-[#4285F4] font-bold">turnkey blueprints</span> &amp; <span className="text-[#34A853] font-bold">field specifications</span> in real-time.
              </p>
            </div>

            {/* Search Input Box */}
            <div className="relative w-full md:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input
                type="text"
                suppressHydrationWarning
                placeholder="Search by city, client, or surface..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-white border-3 border-[#09090B] rounded-2xl shadow-[4px_4px_0px_#09090B] text-sm font-semibold placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4285F4]"
              />
              {searchQuery && (
                <button
                  type="button"
                  suppressHydrationWarning
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-500 hover:text-[#09090B]"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Category Filter Pills Strip */}
          <div className="flex items-center gap-2.5 overflow-x-auto pb-4 pt-1 no-scrollbar mb-8">
            {PROJECT_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat;
              const count =
                cat === "All"
                  ? PROJECTS_DATA.length
                  : PROJECTS_DATA.filter((p) => p.category === cat).length;

              return (
                <button
                  key={cat}
                  type="button"
                  suppressHydrationWarning
                  onClick={() => {
                    setSelectedCategory(cat);
                    const firstInCat =
                      cat === "All"
                        ? PROJECTS_DATA[0]
                        : PROJECTS_DATA.find((p) => p.category === cat);
                    if (firstInCat) setSelectedProjectId(firstInCat.id);
                  }}
                  className={`shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl border-3 border-[#09090B] font-bebas text-base sm:text-lg tracking-wider uppercase transition-all duration-200 ${
                    isActive
                      ? "bg-[#4285F4] text-white shadow-[4px_4px_0px_#09090B] -translate-y-1"
                      : "bg-white text-[#09090B] shadow-[2px_2px_0px_#09090B] hover:bg-[#FFF8F2] hover:-translate-y-0.5"
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`px-2 py-0.5 text-xs rounded-lg border border-[#09090B] font-sans font-bold ${
                      isActive ? "bg-white text-[#09090B]" : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </FadeIn>

        {/* ── SPLIT SCREEN EXPLORER ── */}
        {filteredProjects.length > 0 && activeProject ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* LEFT COLUMN: Compact List Index (5 cols) */}
            <div className="lg:col-span-5 space-y-3.5 max-h-[850px] overflow-y-auto pr-1 no-scrollbar">
              <div className="flex items-center justify-between pb-2 border-b-2 border-[#09090B]/20">
                <span className="text-xs font-bold text-gray-600 uppercase tracking-wider">
                  Select Project ({filteredProjects.length} Available)
                </span>
                <span className="text-xs font-bold text-[#4285F4] uppercase">
                  Click to inspect
                </span>
              </div>

              {filteredProjects.map((project) => {
                const isSelected = activeProject.id === project.id;

                return (
                  <div
                    key={project.id}
                    onClick={() => handleSelectProject(project)}
                    className={`group relative p-4 rounded-2xl border-3 transition-all duration-200 cursor-pointer flex items-center gap-4 ${
                      isSelected
                        ? "bg-white border-[#09090B] shadow-[5px_5px_0px_#4285F4] -translate-x-1"
                        : "bg-white/70 border-[#09090B]/40 hover:bg-white hover:border-[#09090B] hover:shadow-[3px_3px_0px_#09090B]"
                    }`}
                  >
                    {/* Thumbnail */}
                    <div className="relative w-18 h-18 sm:w-20 sm:h-20 shrink-0 rounded-xl overflow-hidden border-2 border-[#09090B] bg-gray-100">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      {isSelected && (
                        <div className="absolute inset-0 bg-[#4285F4]/20 ring-2 ring-inset ring-[#4285F4]" />
                      )}
                    </div>

                    {/* Metadata */}
                    <div className="flex-grow min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider truncate">
                          {project.client}
                        </span>
                        <span
                          className="px-2 py-0.5 text-[10px] font-bold uppercase rounded-md border border-[#09090B] text-white shrink-0"
                          style={{ backgroundColor: project.accentColor }}
                        >
                          {project.badge.replace("★ ", "")}
                        </span>
                      </div>

                      <h4 className={`font-bebas text-xl sm:text-2xl leading-tight truncate mt-0.5 ${
                        isSelected ? "text-[#4285F4]" : "text-[#09090B] group-hover:text-[#4285F4]"
                      }`}>
                        {project.title}
                      </h4>

                      <div className="flex items-center gap-3 text-xs text-gray-600 font-semibold mt-1">
                        <span className="inline-flex items-center gap-1">
                          <MapPin size={11} className="text-[#EA4335]" />
                          {project.location}
                        </span>
                        <span>•</span>
                        <span>{project.area}</span>
                      </div>
                    </div>

                    {/* Chevron Indicator */}
                    <div className="shrink-0">
                      <div className={`w-8 h-8 rounded-xl border-2 border-[#09090B] flex items-center justify-center transition-colors ${
                        isSelected ? "bg-[#4285F4] text-white" : "bg-[#FFF8F2] text-gray-400 group-hover:text-[#09090B]"
                      }`}>
                        <ChevronRight size={16} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* RIGHT COLUMN: Sticky Active Project Showcase (7 cols) */}
            <div className="lg:col-span-7 lg:sticky lg:top-24">
              <div className="bg-white border-4 border-[#09090B] rounded-3xl shadow-[8px_8px_0px_#09090B] overflow-hidden">
                
                {/* Active Hero Image Visual */}
                <div className="relative w-full h-[320px] sm:h-[400px] overflow-hidden border-b-3 border-[#09090B] bg-[#FFF8F2]">
                  <Image
                    src={activeProject.gallery?.[activeImageIndex] || activeProject.image}
                    alt={activeProject.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 800px"
                    className="object-cover transition-all duration-500"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/70 via-transparent to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
                    <span
                      className="px-4 py-1.5 text-xs sm:text-sm font-bebas tracking-wider uppercase rounded-xl border-2 border-[#09090B] shadow-[3px_3px_0px_#09090B] text-white font-bold"
                      style={{ backgroundColor: activeProject.accentColor }}
                    >
                      {activeProject.badge}
                    </span>
                    <span className="px-3 py-1 text-xs font-bold uppercase rounded-xl border-2 border-[#09090B] bg-white text-[#09090B] shadow-[2px_2px_0px_#09090B]">
                      {activeProject.category}
                    </span>
                  </div>

                  {/* Bottom Image Sub-bar */}
                  <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between text-white text-xs font-bold">
                    <span className="inline-flex items-center gap-1.5 bg-[#09090B]/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/20">
                      <MapPin size={14} className="text-[#EA4335]" />
                      {activeProject.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#09090B]/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/20">
                      <Calendar size={14} className="text-[#4285F4]" />
                      Completed {activeProject.year}
                    </span>
                  </div>
                </div>

                {/* Gallery Thumbnail Selector (if multiple images) */}
                {activeProject.gallery && activeProject.gallery.length > 1 && (
                  <div className="flex items-center gap-2.5 px-6 py-3 bg-[#FFF8F2] border-b-2 border-[#09090B]/20">
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider mr-2">
                      Views:
                    </span>
                    {activeProject.gallery.map((img, i) => (
                      <button
                        key={i}
                        type="button"
                        suppressHydrationWarning
                        onClick={() => setActiveImageIndex(i)}
                        className={`relative w-14 h-10 rounded-lg overflow-hidden border-2 transition-all ${
                          activeImageIndex === i
                            ? "border-[#4285F4] scale-105 shadow-[2px_2px_0px_#09090B]"
                            : "border-[#09090B] opacity-60 hover:opacity-100"
                        }`}
                      >
                        <Image src={img} alt="View thumbnail" fill sizes="56px" className="object-cover" />
                      </button>
                    ))}
                  </div>
                )}

                {/* Showcase Details Body */}
                <div className="p-6 sm:p-8 space-y-6">
                  
                  {/* Title & Client */}
                  <div>
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-widest block mb-1">
                      INSTITUTIONAL CLIENT: {activeProject.client}
                    </span>
                    <h3 className="font-bebas text-3xl sm:text-5xl text-[#09090B] tracking-wide leading-tight">
                      {activeProject.title}
                    </h3>
                    <p className="text-gray-700 text-sm sm:text-base font-medium leading-relaxed mt-2.5">
                      {activeProject.description}
                    </p>
                  </div>

                  {/* 4-Block Technical Blueprint */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Layers size={18} className="text-[#4285F4]" />
                      <span className="font-bebas text-lg tracking-wider text-[#09090B] uppercase">
                        ENGINEERING SPECIFICATION
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
                      <div className="p-3 rounded-2xl bg-[#FFF8F2] border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B]">
                        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Surface</span>
                        <span className="font-bebas text-base text-[#09090B] font-bold block mt-0.5 leading-tight">{activeProject.specs.surface}</span>
                      </div>
                      <div className="p-3 rounded-2xl bg-[#FFF8F2] border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B]">
                        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Subbase</span>
                        <span className="font-bebas text-base text-[#09090B] font-bold block mt-0.5 leading-tight">{activeProject.specs.subbase}</span>
                      </div>
                      <div className="p-3 rounded-2xl bg-[#FFF8F2] border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B]">
                        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Standard</span>
                        <span className="font-bebas text-base text-[#34A853] font-bold block mt-0.5 leading-tight">{activeProject.specs.certification}</span>
                      </div>
                      <div className="p-3 rounded-2xl bg-[#FFF8F2] border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B]">
                        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Warranty</span>
                        <span className="font-bebas text-base text-[#EA4335] font-bold block mt-0.5 leading-tight">{activeProject.specs.warranty}</span>
                      </div>
                    </div>
                  </div>

                  {/* Highlights Checklist */}
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider block">
                      Included Deliverables &amp; Hardware:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {activeProject.features.map((feat, i) => (
                        <div key={i} className="flex items-start gap-2 p-2.5 rounded-xl bg-[#FFF8F2] border border-[#09090B]/30 text-xs font-semibold text-[#09090B]">
                          <CheckCircle2 size={15} className="text-[#34A853] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Action Strip */}
                  <div className="pt-5 border-t-3 border-[#09090B] flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="text-xs font-bold text-gray-600">
                      ⚡ Turnkey execution completed in <span className="text-[#09090B] font-bold underline">{activeProject.specs.timeline}</span>
                    </div>

                    <Link
                      href="#contact"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#4285F4] text-white border-2 border-[#09090B] shadow-[4px_4px_0px_#09090B] font-bebas text-xl tracking-wider hover:bg-[#34A853] hover:shadow-[2px_2px_0px_#09090B] hover:translate-x-0.5 hover:translate-y-0.5 transition-all font-bold"
                    >
                      <span>BUILD A SIMILAR ARENA</span>
                      <ArrowRight size={18} />
                    </Link>
                  </div>

                </div>

              </div>
            </div>

          </div>
        ) : (
          /* Empty State */
          <div className="w-full p-12 bg-white border-4 border-[#09090B] rounded-3xl shadow-[6px_6px_0px_#09090B] text-center max-w-xl mx-auto my-8">
            <SlidersHorizontal className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="font-bebas text-3xl text-[#09090B] uppercase">No Projects Found</h3>
            <p className="text-gray-600 text-sm mt-2 font-medium">
              We couldn't find any installations matching "{searchQuery}". Try selecting another category or resetting the search filter.
            </p>
            <button
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
              }}
              className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#4285F4] text-white border-2 border-[#09090B] shadow-[3px_3px_0px_#09090B] font-bebas text-lg tracking-wider uppercase hover:bg-[#34A853] transition-colors"
            >
              Reset All Filters
            </button>
          </div>
        )}

      </div>

    </section>
  );
}
