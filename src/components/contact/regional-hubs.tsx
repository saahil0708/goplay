"use client";

import { FadeIn } from "@/components/animations/FadeIn";
import { MapPin, Phone, Mail, Navigation, Building2, Sparkles } from "lucide-react";

interface RegionalHub {
  region: string;
  badge: string;
  color: string;
  city: string;
  address: string;
  phone: string;
  email: string;
  coverage: string;
  activeProjects: string;
}

const REGIONAL_HUBS: RegionalHub[] = [
  {
    region: "NORTH REGION (HQ & FACTORY)",
    badge: "CENTRAL PLANT",
    color: "#4285F4",
    city: "Mohali & Chandigarh",
    address: "Plot No. 421, Industrial Area Phase 8B, Mohali, Punjab 160055",
    phone: "+91 1800-467-529",
    email: "mohali@goplay.in",
    coverage: "Punjab, Haryana, HP, J&K, Chandigarh",
    activeProjects: "24 Active Arenas"
  },
  {
    region: "NCR & CENTRAL REGION",
    badge: "TENDER DESK",
    color: "#EA4335",
    city: "Delhi NCR & Noida",
    address: "Worldmark 1, Aerocity & Sector 62, Noida, UP 201309",
    phone: "+91 98765-43210",
    email: "delhi@goplay.in",
    coverage: "Delhi NCR, Uttar Pradesh, Rajasthan, Uttarakhand",
    activeProjects: "32 Active Arenas"
  },
  {
    region: "WESTERN OPERATIONS",
    badge: "PADEL & TURF HUB",
    color: "#FBBC05",
    city: "Mumbai & Pune",
    address: "BKC Commercial Complex, Bandra Kurla Complex, Mumbai 400051",
    phone: "+91 98765-43211",
    email: "mumbai@goplay.in",
    coverage: "Maharashtra, Gujarat, Goa, Madhya Pradesh",
    activeProjects: "28 Active Arenas"
  },
  {
    region: "SOUTHERN OPERATIONS",
    badge: "CAMPUS TRACKS",
    color: "#34A853",
    city: "Bengaluru & Hyderabad",
    address: "EPIP Zone, Whitefield, Bengaluru, Karnataka 560066",
    phone: "+91 98765-43212",
    email: "bangalore@goplay.in",
    coverage: "Karnataka, Telangana, Tamil Nadu, Kerala, AP",
    activeProjects: "26 Active Arenas"
  }
];

export default function RegionalHubsSection() {
  return (
    <section className="w-full py-16 sm:py-24 bg-[#FFF8F2] relative font-flexa text-[#09090B] overflow-hidden">
      
      {/* Background Ambient Multi-Color Glows */}
      <div className="absolute top-1/2 left-[-8%] w-[500px] h-[500px] bg-[#FBBC05]/10 rounded-full blur-[160px] pointer-events-none -translate-y-1/2" />
      <div className="absolute top-1/2 right-[-8%] w-[500px] h-[500px] bg-[#4285F4]/10 rounded-full blur-[160px] pointer-events-none -translate-y-1/2" />

      <div className="w-full max-w-[1400px] mx-auto px-6 relative z-10">

        {/* Section Header */}
        <FadeIn direction="up" delay={0.1}>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl border-3 border-[#09090B] bg-[#34A853] text-white shadow-[3px_3px_0px_#09090B] mb-3 -rotate-1 font-bold">
                <Navigation size={16} />
                <span className="font-bebas text-sm tracking-widest uppercase mt-0.5">
                  ★ PAN-INDIA OPERATIONAL HUBS ★
                </span>
              </div>
              <h2 className="font-bebas text-4xl sm:text-6xl lg:text-7xl text-[#09090B] uppercase tracking-tight leading-none">
                REGIONAL ENGINEERING HUBS
              </h2>
            </div>
            
            <p className="text-gray-800 text-base sm:text-lg max-w-lg font-medium leading-relaxed">
              With 4 regional command centers and localized civil crews, we dispatch laser survey teams anywhere in India within <span className="text-[#4285F4] font-bold">48 hours</span>.
            </p>
          </div>
        </FadeIn>

        {/* 4 Regional Hubs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {REGIONAL_HUBS.map((hub, index) => (
            <FadeIn key={hub.city} direction="up" delay={0.08 * (index + 1)}>
              <div className="h-full rounded-3xl p-6 sm:p-7 bg-white border-4 border-[#09090B] shadow-[6px_6px_0px_#09090B] hover:shadow-[10px_10px_0px_#09090B] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group">
                
                <div>
                  {/* Top Hub Ribbon */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span 
                      className="px-3 py-1 rounded-xl border-2 border-[#09090B] text-xs font-bebas tracking-wider uppercase font-bold text-white shadow-[2px_2px_0px_#09090B]"
                      style={{ backgroundColor: hub.color }}
                    >
                      {hub.badge}
                    </span>

                    <span className="text-[11px] font-bold text-gray-500 uppercase font-mono">
                      {hub.activeProjects}
                    </span>
                  </div>

                  <span className="text-[11px] font-bold text-gray-500 uppercase tracking-widest font-mono block mb-1">
                    {hub.region}
                  </span>

                  <h3 className="font-bebas text-3xl sm:text-4xl text-[#09090B] tracking-wide leading-tight mb-3 group-hover:text-[#4285F4] transition-colors">
                    {hub.city}
                  </h3>

                  <p className="text-xs sm:text-sm font-medium text-gray-700 leading-relaxed mb-4">
                    {hub.address}
                  </p>

                  <div className="p-3 rounded-2xl bg-[#FFF8F2] border-2 border-[#09090B] mb-4 text-xs font-semibold text-gray-800">
                    <strong className="text-[#09090B] block text-[11px] uppercase tracking-wider mb-0.5">States Covered:</strong>
                    {hub.coverage}
                  </div>
                </div>

                {/* Bottom Contact Details */}
                <div className="pt-4 border-t-2 border-dashed border-gray-200 space-y-2 text-xs font-bold text-[#09090B]">
                  <a href={`tel:${hub.phone}`} className="flex items-center gap-2 hover:text-[#4285F4] transition-colors">
                    <Phone size={14} className="text-[#4285F4]" />
                    <span>{hub.phone}</span>
                  </a>
                  <a href={`mailto:${hub.email}`} className="flex items-center gap-2 hover:text-[#EA4335] transition-colors">
                    <Mail size={14} className="text-[#EA4335]" />
                    <span>{hub.email}</span>
                  </a>
                </div>

              </div>
            </FadeIn>
          ))}
        </div>

      </div>

    </section>
  );
}
