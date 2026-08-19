"use client";

import { ArrowUpRight } from "lucide-react";
import { FiInstagram, FiTwitter, FiLinkedin, FiYoutube } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="w-full relative font-flexa">
      {/* Outer Dark Section with Top Folder Tab Silhouette Cutout */}
      <div className="w-full bg-[#09090B] text-white pt-16 pb-14 relative overflow-hidden">

        {/* Folder Tab Top Silhouette SVG Divider */}
        <div className="w-full overflow-hidden leading-none z-10 pointer-events-none -mt-16 mb-6">
          <svg
            className="relative block w-full h-14 text-[#09090B]"
            viewBox="0 0 1400 60"
            preserveAspectRatio="none"
            fill="currentColor"
          >
            <path d="M 0,60 L 0,35 Q 0,45 10,45 L 350,45 Q 365,45 375,30 L 390,15 Q 400,0 415,0 L 980,0 Q 995,0 1005,15 L 1020,30 Q 1030,45 1045,45 L 1390,45 Q 1400,45 1400,35 L 1400,60 Z" />
          </svg>
        </div>

        <div className="w-full max-w-[1320px] mx-auto px-6 relative z-20">

          {/* Upper Nav & Tagline Block */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-14">
            {/* Left Brand Symbol & Slogan */}
            <div className="md:col-span-5 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#FF5722] border-2 border-white flex items-center justify-center -skew-x-12 shadow-[3px_3px_0px_#A3E635]">
                  <span className="font-bebas text-white text-2xl leading-none pt-1 skew-x-12 font-bold">G</span>
                </div>
                <span className="font-bebas text-3xl tracking-wider text-white uppercase">GOPLAY</span>
              </div>
              <p className="text-white/80 text-lg font-medium leading-snug max-w-sm">
                Inspire, build and empower athletic grounds nationwide.
              </p>
            </div>

            {/* Right Columns */}
            <div className="md:col-span-7 grid grid-cols-3 gap-6 font-bebas text-xl tracking-wider text-white/90">
              <div className="flex flex-col space-y-2">
                <span className="text-white/40 text-xs font-mono uppercase tracking-widest mb-1">Divisions</span>
                <a href="/turfs" className="hover:text-[#FF5722] transition-colors">Synthetic Turfs</a>
                <a href="/flooring" className="hover:text-[#FF5722] transition-colors">Flooring Systems</a>
                <a href="/equipment" className="hover:text-[#FF5722] transition-colors">Equipment</a>
              </div>
              <div className="flex flex-col space-y-2">
                <span className="text-white/40 text-xs font-mono uppercase tracking-widest mb-1">Company</span>
                <a href="/projects" className="hover:text-[#A3E635] transition-colors">Projects</a>
                <a href="/about" className="hover:text-[#A3E635] transition-colors">The Vision</a>
                <a href="/contact" className="hover:text-[#A3E635] transition-colors">Contact</a>
              </div>
              <div className="flex flex-col space-y-2">
                <span className="text-white/40 text-xs font-mono uppercase tracking-widest mb-1">Legal</span>
                <a href="#" className="hover:text-[#22D3EE] transition-colors">Privacy</a>
                <a href="#" className="hover:text-[#22D3EE] transition-colors">Terms</a>
                <a href="#" className="hover:text-[#22D3EE] transition-colors">Cookies</a>
              </div>
            </div>
          </div>

          {/* ── INNER CREAM CARD CONTAINER ── */}
          <div className="relative w-full text-[#09090B]">

            {/* Outer Cream Card Container */}
            <div className="w-full bg-[#FFF8F2] rounded-[2.5rem] p-8 sm:p-12 relative z-10 shadow-[8px_8px_0px_#FF5722] border-4 border-[#09090B]">

              {/* Top Inner Header Row: Brand Title + Red Pill Button */}
              <div className="flex items-center justify-between gap-4 mb-8">
                <h3 className="font-bebas text-5xl sm:text-7xl tracking-wide leading-none text-[#09090B] uppercase">
                  GOPLAY <span className="text-[#FF5722]">INFRA™</span>
                </h3>

                <a
                  href="mailto:projects@goplay.in"
                  className="font-bebas text-lg sm:text-xl uppercase tracking-wider px-6 py-2.5 rounded-full bg-[#FF5722] text-white border-2 border-[#09090B] shadow-[3px_3px_0px_#09090B] hover:bg-[#A3E635] hover:text-[#09090B] transition-all font-bold shrink-0"
                >
                  Work together?
                </a>
              </div>

              {/* Inner Newsletter Title */}
              <h4 className="font-bebas text-4xl sm:text-5xl uppercase tracking-wider text-[#09090B] mb-5">
                Newsletter
              </h4>

              {/* Email Input Pill with Arrow Button */}
              <div className="w-full max-w-lg mb-6">
                <div className="flex items-center gap-2 p-2 rounded-full bg-[#09090B] text-white border-3 border-[#09090B] shadow-[4px_4px_0px_#FF5722]">
                  <input
                    type="email"
                    placeholder="Enter your official email"
                    className="w-full px-6 py-2 bg-transparent text-white placeholder-white/40 text-lg font-bebas tracking-wider focus:outline-none"
                  />
                  <button
                    aria-label="Subscribe"
                    className="w-12 h-12 rounded-full bg-[#FF5722] flex items-center justify-center text-white hover:bg-[#A3E635] hover:text-[#09090B] transition-colors shrink-0"
                  >
                    <ArrowUpRight className="w-6 h-6" />
                  </button>
                </div>
              </div>

              {/* Bottom Row inside Cream Card: Professional Subtext + Social Icons */}
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pt-4 border-t border-[#09090B]/10">
                <p className="text-xs font-semibold text-[#09090B]/60 max-w-sm leading-relaxed">
                  Get weekly insights on sports ground engineering, FIFA quality standards, and stadium installation case studies.
                </p>

                {/* Social Icon Row */}
                <div className="flex items-center gap-4 text-[#09090B]">
                  <a href="#" className="p-2 rounded-xl hover:bg-[#FF5722] hover:text-white transition-colors" aria-label="Instagram">
                    <FiInstagram className="w-6 h-6" />
                  </a>
                  <a href="#" className="p-2 rounded-xl hover:bg-[#0891B2] hover:text-white transition-colors" aria-label="LinkedIn">
                    <FiLinkedin className="w-6 h-6" />
                  </a>
                  <a href="#" className="p-2 rounded-xl hover:bg-[#09090B] hover:text-white transition-colors" aria-label="Twitter">
                    <FiTwitter className="w-6 h-6" />
                  </a>
                  <a href="#" className="p-2 rounded-xl hover:bg-[#FF5722] hover:text-white transition-colors" aria-label="YouTube">
                    <FiYoutube className="w-6 h-6" />
                  </a>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </footer>
  );
}
