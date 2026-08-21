import Link from "next/link";
import { ArrowUpRight, Phone, Mail, MapPin } from "lucide-react";
import { FiInstagram, FiTwitter, FiLinkedin, FiYoutube } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="w-full relative font-flexa">
      {/* Outer Light Section */}
      <div className="w-full bg-[#FFF8F2] text-[#09090B] pt-16 pb-14 relative overflow-hidden border-t-4 border-[#09090B]">

        <div className="w-full max-w-[1320px] mx-auto px-6 relative z-20">

          {/* Upper Nav & Tagline Block */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
            {/* Left Brand Symbol & Slogan */}
            <div className="md:col-span-5 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#4285F4] border-3 border-[#09090B] flex items-center justify-center -skew-x-12 shadow-[3px_3px_0px_#09090B]">
                  <span className="font-bebas text-white text-2xl leading-none pt-1 skew-x-12 font-bold">G</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="font-bebas text-3xl tracking-wider text-[#4285F4] leading-none font-bold">GO</span>
                  <span className="font-bebas text-3xl tracking-wider text-[#EA4335] leading-none font-bold">PLAY</span>
                </div>
              </div>
              <p className="text-gray-600 text-base font-medium leading-snug max-w-sm font-flexa">
                Inspire, build and empower athletic grounds nationwide.
              </p>
            </div>

            {/* Right Columns */}
            <div className="md:col-span-7 grid grid-cols-3 gap-6 font-bebas text-xl tracking-wider text-[#09090B]">
              <div className="flex flex-col space-y-2">
                <span className="text-gray-400 text-xs font-mono uppercase tracking-widest mb-1 font-bold">Divisions</span>
                <Link href="/projects" className="hover:text-[#4285F4] transition-colors">Synthetic Turfs</Link>
                <Link href="/projects" className="hover:text-[#4285F4] transition-colors">Flooring Systems</Link>
                <Link href="/projects" className="hover:text-[#4285F4] transition-colors">Equipment</Link>
              </div>
              <div className="flex flex-col space-y-2">
                <span className="text-gray-400 text-xs font-mono uppercase tracking-widest mb-1 font-bold">Company</span>
                <Link href="/projects" className="hover:text-[#34A853] transition-colors">Projects</Link>
                <Link href="/about" className="hover:text-[#34A853] transition-colors">About Us</Link>
                <Link href="/contact" className="hover:text-[#34A853] transition-colors">Contact</Link>
              </div>
              <div className="flex flex-col space-y-2">
                <span className="text-gray-400 text-xs font-mono uppercase tracking-widest mb-1 font-bold">Legal</span>
                <Link href="/contact" className="hover:text-[#EA4335] transition-colors">Privacy Policy</Link>
                <Link href="/contact" className="hover:text-[#EA4335] transition-colors">Terms of Service</Link>
                <Link href="/contact" className="hover:text-[#EA4335] transition-colors">ISO Certifications</Link>
              </div>
            </div>
          </div>

          {/* ── INNER CARD CONTAINER ── */}
          <div className="relative w-full text-[#09090B]">

            {/* Outer White Card Container */}
            <div className="w-full bg-white rounded-[2.5rem] p-8 sm:p-12 relative z-10 shadow-[8px_8px_0px_#4285F4] border-4 border-[#09090B]">

              {/* Top Inner Header Row: Brand Title + Google Blue Pill Button */}
              <div className="flex items-center justify-between gap-4 mb-8">
                <h3 className="font-bebas text-5xl sm:text-7xl tracking-wide leading-none text-[#09090B] uppercase">
                  GOPLAY <span className="text-[#4285F4]">INFRA™</span>
                </h3>

                <a
                  href="mailto:projects@goplay.in"
                  className="font-bebas text-lg sm:text-xl uppercase tracking-wider px-6 py-2.5 rounded-full bg-[#4285F4] text-white border-2 border-[#09090B] shadow-[3px_3px_0px_#09090B] hover:bg-[#3367D6] transition-all font-bold shrink-0"
                >
                  Work together?
                </a>
              </div>

              {/* Quick Infrastructure Desk */}
              <div className="mb-8">
                <h4 className="font-bebas text-4xl sm:text-5xl uppercase tracking-wider text-[#09090B] mb-4">
                  Quick Infrastructure Desk
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <a
                    href="tel:+911800467529"
                    className="flex items-center gap-3 p-4 rounded-2xl bg-[#FFF8F2] border-3 border-[#09090B] shadow-[4px_4px_0px_#4285F4] hover:-translate-y-0.5 transition-transform"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#4285F4] text-white flex items-center justify-center shrink-0 border-2 border-[#09090B]">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">Toll-Free Helpline</span>
                      <span className="font-bebas text-xl text-[#09090B] font-bold">1800-GOPLAY-INFRA</span>
                    </div>
                  </a>

                  <a
                    href="mailto:projects@goplay.in"
                    className="flex items-center gap-3 p-4 rounded-2xl bg-[#FFF8F2] border-3 border-[#09090B] shadow-[4px_4px_0px_#EA4335] hover:-translate-y-0.5 transition-transform"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#EA4335] text-white flex items-center justify-center shrink-0 border-2 border-[#09090B]">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">Project Inquiries</span>
                      <span className="font-bebas text-xl text-[#09090B] font-bold">projects@goplay.in</span>
                    </div>
                  </a>

                  <div className="flex items-center gap-3 p-4 rounded-2xl bg-[#FFF8F2] border-3 border-[#09090B] shadow-[4px_4px_0px_#34A853]">
                    <div className="w-10 h-10 rounded-xl bg-[#34A853] text-white flex items-center justify-center shrink-0 border-2 border-[#09090B]">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">Headquarters</span>
                      <span className="font-bebas text-xl text-[#09090B] font-bold">Mohali · Punjab</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Row */}
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pt-4 border-t-2 border-dashed border-[#09090B]/15">
                <p className="text-xs font-semibold text-gray-500 max-w-sm leading-relaxed">
                  GoPlay Infrastructure Ltd. © 2026. All sports ground engineering, FIFA quality standards, and stadium installation case studies reserved.
                </p>

                {/* Social Icon Row */}
                <div className="flex items-center gap-3 text-[#09090B]">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl border-2 border-[#09090B] bg-[#FFF8F2] hover:bg-[#4285F4] hover:text-white transition-colors shadow-[2px_2px_0px_#09090B]"
                    aria-label="Visit GoPlay on Instagram"
                  >
                    <FiInstagram className="w-5 h-5" aria-hidden="true" />
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl border-2 border-[#09090B] bg-[#FFF8F2] hover:bg-[#EA4335] hover:text-white transition-colors shadow-[2px_2px_0px_#09090B]"
                    aria-label="Visit GoPlay on LinkedIn"
                  >
                    <FiLinkedin className="w-5 h-5" aria-hidden="true" />
                  </a>
                  <a
                    href="https://twitter.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl border-2 border-[#09090B] bg-[#FFF8F2] hover:bg-[#34A853] hover:text-white transition-colors shadow-[2px_2px_0px_#09090B]"
                    aria-label="Visit GoPlay on Twitter"
                  >
                    <FiTwitter className="w-5 h-5" aria-hidden="true" />
                  </a>
                  <a
                    href="https://youtube.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl border-2 border-[#09090B] bg-[#FFF8F2] hover:bg-[#FBBC05] hover:text-[#09090B] transition-colors shadow-[2px_2px_0px_#09090B]"
                    aria-label="Visit GoPlay on YouTube"
                  >
                    <FiYoutube className="w-5 h-5" aria-hidden="true" />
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
