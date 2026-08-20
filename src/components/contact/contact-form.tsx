"use client";

import { useState, useRef, useEffect } from "react";
import { FadeIn } from "@/components/animations/FadeIn";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, Sparkles, ChevronDown, Check } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

interface CustomSelectProps {
  label: string;
  options: string[];
  value: string;
  onChange: (val: string) => void;
}

function CustomSelect({ label, options, value, onChange }: CustomSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <label className="text-[10px] font-bold text-gray-700 tracking-wider uppercase block mb-1 font-mono">
        {label}
      </label>
      
      {/* Dropdown Toggle Button */}
      <button
        type="button"
        suppressHydrationWarning
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-3.5 py-2 sm:py-2.5 rounded-xl bg-[#FFF8F2] border-2 border-[#09090B] text-xs sm:text-sm font-semibold text-[#09090B] shadow-[2px_2px_0px_#09090B] hover:bg-white transition-all text-left"
      >
        <span className="truncate">{value}</span>
        <ChevronDown
          size={16}
          className={`shrink-0 transition-transform duration-200 stroke-[2.5] text-[#09090B] ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Custom Styled Dropdown List Popup */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1.5 z-50 bg-white border-3 border-[#09090B] rounded-xl shadow-[5px_5px_0px_#09090B] py-1.5 max-h-56 overflow-y-auto no-scrollbar animate-in fade-in zoom-in-95 duration-150">
          {options.map((option) => {
            const isSelected = option === value;
            return (
              <div
                key={option}
                onClick={() => {
                  onChange(option);
                  setIsOpen(false);
                }}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold cursor-pointer transition-colors flex items-center justify-between ${
                  isSelected
                    ? "bg-[#4285F4] text-white font-bold"
                    : "text-[#09090B] hover:bg-[#FFF8F2] hover:text-[#4285F4]"
                }`}
              >
                <span>{option}</span>
                {isSelected && <Check size={14} className="stroke-[3]" />}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

const ROLES = [
  "School / University",
  "Sports Academy / Club",
  "Architect / Builder",
  "Private / Villa Owner",
  "Other"
];

const INTERESTS = [
  "Book Free Site Survey",
  "Synthetic Turf Field",
  "Athletic Running Track",
  "Padel / Pickleball Court",
  "Other / Custom Infrastructure"
];

export default function ContactFormSection() {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    role: "School / University",
    interest: "Book Free Site Survey",
    message: "",
    hasSubbase: "no"
  });

  const [submitted, setSubmitted] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 500);
  };

  return (
    <section className="w-full py-12 sm:py-16 bg-[#FFF8F2] relative font-flexa text-[#09090B] overflow-hidden">
      
      {/* Background Subtle Ambient Glows */}
      <div className="absolute top-1/2 left-[-10%] w-[550px] h-[550px] bg-[#4285F4]/12 rounded-full blur-[160px] pointer-events-none -translate-y-1/2" />
      <div className="absolute top-1/2 right-[-10%] w-[550px] h-[550px] bg-[#34A853]/12 rounded-full blur-[160px] pointer-events-none -translate-y-1/2" />

      <div className="w-full max-w-[1340px] mx-auto px-6 sm:px-8 relative z-10">
        
        {/* ── 2-COLUMN GRID ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 xl:gap-20 items-start">
          
          {/* ── LEFT COLUMN (5 COLS): HEADER & 4 CONTACT CARDS ── */}
          <div className="lg:col-span-5 space-y-6">
            <FadeIn direction="right" delay={0.1}>
              
              {/* Theme Badge Sticker */}
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-xl border-3 border-[#09090B] bg-[#FBBC05] text-[#09090B] shadow-[3px_3px_0px_#09090B] mb-2 -rotate-1 font-bold select-none hover:rotate-0 transition-transform">
                <Sparkles size={16} className="text-[#09090B]" />
                <span className="font-bebas text-sm sm:text-base tracking-widest uppercase mt-0.5">
                  ★ WE'RE HERE FOR YOU ★
                </span>
              </div>

              {/* Main Headline */}
              <h1 className="font-bebas text-5xl sm:text-6xl lg:text-7xl xl:text-[76px] text-[#09090B] uppercase tracking-tight leading-[0.92]">
                GET IN TOUCH. <br />
                <span className="relative inline-block text-[#4285F4]">
                  WE RESPOND FAST.
                  <svg className="absolute -bottom-2 left-0 w-full h-3.5 fill-none text-[#4285F4]" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M1,7c16-1.5,33-3.2,49-3.3c15,0,30,1.4,45,3.3" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
                  </svg>
                </span>
              </h1>

              {/* Enhanced Subheading */}
              <p className="text-gray-800 pt-5 text-sm sm:text-base lg:text-lg font-medium leading-relaxed max-w-lg">
                Have questions about <span className="text-[#4285F4] font-bold">synthetic turfs</span>, <span className="text-[#EA4335] font-bold">stadium budgets</span>, or <span className="text-[#34A853] font-bold">free laser surveys</span>? Our senior civil engineering team is on standby to assist.
              </p>

              {/* 2x2 Grid of 4 Contact Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                
                {/* 1. Office Address */}
                <div className="p-4 rounded-2xl bg-white border-3 border-[#09090B] shadow-[3px_3px_0px_#09090B] hover:shadow-[5px_5px_0px_#09090B] hover:-translate-y-0.5 transition-all">
                  <div className="w-8 h-8 rounded-lg bg-[#4285F4] text-white border-2 border-[#09090B] flex items-center justify-center mb-2.5 shadow-[1px_1px_0px_#09090B]">
                    <MapPin size={16} />
                  </div>
                  <h3 className="font-bebas text-lg text-[#09090B] tracking-wide mb-0.5 font-bold leading-tight">Office Address</h3>
                  <p className="text-[11px] text-gray-600 font-medium leading-snug">
                    Industrial Area Phase 8B, Mohali, Punjab 160055
                  </p>
                </div>

                {/* 2. Call Us */}
                <a 
                  href="tel:+911800467529"
                  className="p-4 rounded-2xl bg-white border-3 border-[#09090B] shadow-[3px_3px_0px_#09090B] hover:shadow-[5px_5px_0px_#34A853] hover:-translate-y-0.5 transition-all group block"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#34A853] text-white border-2 border-[#09090B] flex items-center justify-center mb-2.5 shadow-[1px_1px_0px_#09090B] group-hover:scale-105 transition-transform">
                    <Phone size={16} />
                  </div>
                  <h3 className="font-bebas text-lg text-[#09090B] tracking-wide mb-0.5 font-bold group-hover:text-[#34A853] transition-colors leading-tight">Call Us</h3>
                  <p className="text-xs text-gray-800 font-bold leading-snug">
                    +91 1800 467 529
                  </p>
                  <span className="text-[10px] text-gray-500 font-medium block">Toll-free Hotline</span>
                </a>

                {/* 3. Email Us */}
                <a 
                  href="mailto:projects@goplay.in"
                  className="p-4 rounded-2xl bg-white border-3 border-[#09090B] shadow-[3px_3px_0px_#09090B] hover:shadow-[5px_5px_0px_#EA4335] hover:-translate-y-0.5 transition-all group block"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#EA4335] text-white border-2 border-[#09090B] flex items-center justify-center mb-2.5 shadow-[1px_1px_0px_#09090B] group-hover:scale-105 transition-transform">
                    <Mail size={16} />
                  </div>
                  <h3 className="font-bebas text-lg text-[#09090B] tracking-wide mb-0.5 font-bold group-hover:text-[#EA4335] transition-colors leading-tight">Email Us</h3>
                  <p className="text-xs text-gray-800 font-bold truncate leading-snug">
                    projects@goplay.in
                  </p>
                  <span className="text-[10px] text-gray-500 font-medium block">Tender Inquiries</span>
                </a>

                {/* 4. Working Hours */}
                <div className="p-4 rounded-2xl bg-white border-3 border-[#09090B] shadow-[3px_3px_0px_#09090B] hover:shadow-[5px_5px_0px_#FBBC05] hover:-translate-y-0.5 transition-all">
                  <div className="w-8 h-8 rounded-lg bg-[#FBBC05] text-[#09090B] border-2 border-[#09090B] flex items-center justify-center mb-2.5 shadow-[1px_1px_0px_#09090B]">
                    <Clock size={16} />
                  </div>
                  <h3 className="font-bebas text-lg text-[#09090B] tracking-wide mb-0.5 font-bold leading-tight">Working Hours</h3>
                  <p className="text-xs text-gray-700 font-medium leading-snug">
                    Mon-Sat: 9AM - 7PM
                  </p>
                  <span className="text-[10px] text-gray-500 font-medium block">Sunday: On-Call</span>
                </div>

              </div>

              {/* Chat on WhatsApp Button */}
              <div className="pt-7">
                <a
                  href="https://wa.me/919876543210?text=Hi%20GoPlay%2C%20I%20would%20like%20to%20consult%20regarding%20a%20sports%20infrastructure%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#25D366] text-white border-3 border-[#09090B] shadow-[3px_3px_0px_#09090B] font-bebas text-lg tracking-wider hover:shadow-[2px_2px_0px_#09090B] hover:translate-x-0.5 hover:translate-y-0.5 transition-all font-bold group"
                >
                  <FaWhatsapp size={18} />
                  <span>CHAT ON WHATSAPP</span>
                </a>
              </div>

            </FadeIn>
          </div>

          {/* ── RIGHT COLUMN (7 COLS): COMPACT FORM CONTAINER ── */}
          <div className="lg:col-span-7">
            <FadeIn direction="left" delay={0.15}>
              
              <div className="bg-white rounded-3xl p-6 sm:p-7 lg:p-8 border-4 border-[#09090B] shadow-[8px_8px_0px_#09090B] relative overflow-visible">
                
                {/* Top Google 4-Color Accent Border */}
                <div className="absolute top-0 left-0 right-0 h-2 grid grid-cols-4 rounded-t-2xl overflow-hidden">
                  <div className="bg-[#4285F4]" />
                  <div className="bg-[#EA4335]" />
                  <div className="bg-[#FBBC05]" />
                  <div className="bg-[#34A853]" />
                </div>

                {submitted ? (
                  /* Success Confirmation State */
                  <div className="py-10 text-center space-y-3" suppressHydrationWarning>
                    <div className="w-14 h-14 rounded-full bg-[#34A853] text-white border-3 border-[#09090B] shadow-[3px_3px_0px_#09090B] flex items-center justify-center mx-auto">
                      <CheckCircle2 size={32} />
                    </div>

                    <h3 className="font-bebas text-3xl text-[#09090B] uppercase tracking-tight">
                      THANK YOU, {formData.fullName || "PARTNER"}!
                    </h3>
                    <p className="text-gray-700 text-xs sm:text-sm max-w-md mx-auto font-medium">
                      We’ve received your inquiry for <strong>{formData.interest}</strong>. Our engineering team will contact you within <strong className="text-[#4285F4]">24 hours</strong>.
                    </p>

                    <button
                      type="button"
                      suppressHydrationWarning
                      onClick={() => setSubmitted(false)}
                      className="px-5 py-2 rounded-xl bg-[#09090B] text-white font-bebas text-base uppercase tracking-wider hover:bg-[#4285F4] transition-colors"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  /* Form */
                  <form onSubmit={handleSubmit} className="space-y-3.5" suppressHydrationWarning>
                    
                    {/* Form Header */}
                    <div className="mb-3 select-none">
                      <h2 className="font-bebas text-2xl sm:text-3xl text-[#09090B] uppercase tracking-tight leading-none">
                        SEND US A MESSAGE
                      </h2>
                      <p className="text-[11px] text-gray-500 font-medium font-flexa mt-0.5">
                        We'll get back to you within 24 hours.
                      </p>
                    </div>

                    {/* FULL NAME */}
                    <div>
                      <label className="text-[10px] font-bold text-gray-700 tracking-wider uppercase block mb-1 font-mono">
                        FULL NAME*
                      </label>
                      <input
                        type="text"
                        required
                        suppressHydrationWarning
                        placeholder="e.g. Rajesh Sharma"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full px-3.5 py-2 sm:py-2.5 rounded-xl bg-[#FFF8F2] border-2 border-[#09090B] text-xs sm:text-sm font-medium text-[#09090B] focus:outline-none focus:bg-white shadow-[2px_2px_0px_#09090B] transition-all"
                      />
                    </div>

                    {/* PHONE & EMAIL SIDE BY SIDE */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[10px] font-bold text-gray-700 tracking-wider uppercase block mb-1 font-mono">
                          PHONE*
                        </label>
                        <input
                          type="tel"
                          required
                          suppressHydrationWarning
                          placeholder="+91 98765 43210"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-3.5 py-2 sm:py-2.5 rounded-xl bg-[#FFF8F2] border-2 border-[#09090B] text-xs sm:text-sm font-medium text-[#09090B] focus:outline-none focus:bg-white shadow-[2px_2px_0px_#09090B] transition-all"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-bold text-gray-700 tracking-wider uppercase block mb-1 font-mono">
                          EMAIL*
                        </label>
                        <input
                          type="email"
                          required
                          suppressHydrationWarning
                          placeholder="rajesh@institution.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-3.5 py-2 sm:py-2.5 rounded-xl bg-[#FFF8F2] border-2 border-[#09090B] text-xs sm:text-sm font-medium text-[#09090B] focus:outline-none focus:bg-white shadow-[2px_2px_0px_#09090B] transition-all"
                        />
                      </div>
                    </div>

                    {/* CUSTOM STYLED DROPDOWNS */}
                    <div className="space-y-3">
                      <CustomSelect
                        label="I AM A *"
                        options={ROLES}
                        value={formData.role}
                        onChange={(val) => setFormData({ ...formData, role: val })}
                      />

                      <CustomSelect
                        label="AREA OF INTEREST *"
                        options={INTERESTS}
                        value={formData.interest}
                        onChange={(val) => setFormData({ ...formData, interest: val })}
                      />
                    </div>

                    {/* MESSAGE */}
                    <div>
                      <label className="text-[10px] font-bold text-gray-700 tracking-wider uppercase block mb-1 font-mono">
                        MESSAGE*
                      </label>
                      <textarea
                        rows={2}
                        required
                        suppressHydrationWarning
                        placeholder="Tell us about your ground dimensions, location (city/state), or project goals..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-xl bg-[#FFF8F2] border-2 border-[#09090B] text-xs sm:text-sm font-medium text-[#09090B] focus:outline-none focus:bg-white shadow-[2px_2px_0px_#09090B] transition-all"
                      />
                    </div>

                    {/* RADIO: DO YOU HAVE AN EXISTING SUBBASE? */}
                    <div className="pt-1">
                      <label className="text-[10px] font-bold text-gray-700 tracking-wider uppercase block mb-1.5 font-mono">
                        DO YOU HAVE AN EXISTING HARD SUBBASE (CONCRETE / ASPHALT)?
                      </label>
                      <div className="flex items-center gap-5">
                        <label className="flex items-center gap-2 cursor-pointer text-[11px] font-bold text-gray-800">
                          <input
                            type="radio"
                            name="hasSubbase"
                            value="yes"
                            suppressHydrationWarning
                            checked={formData.hasSubbase === "yes"}
                            onChange={(e) => setFormData({ ...formData, hasSubbase: e.target.value })}
                            className="w-3.5 h-3.5 text-[#4285F4] focus:ring-[#4285F4] accent-[#4285F4]"
                          />
                          <span>Yes (Existing Slab/Asphalt)</span>
                        </label>

                        <label className="flex items-center gap-2 cursor-pointer text-[11px] font-bold text-gray-800">
                          <input
                            type="radio"
                            name="hasSubbase"
                            value="no"
                            suppressHydrationWarning
                            checked={formData.hasSubbase === "no"}
                            onChange={(e) => setFormData({ ...formData, hasSubbase: e.target.value })}
                            className="w-3.5 h-3.5 text-[#4285F4] focus:ring-[#4285F4] accent-[#4285F4]"
                          />
                          <span>No (Raw Soil / Needs Civil Base)</span>
                        </label>
                      </div>
                    </div>

                    {/* SUBMIT BUTTON */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={loading}
                        suppressHydrationWarning
                        className="w-full py-3.5 rounded-xl bg-[#4285F4] text-white border-3 border-[#09090B] shadow-[3px_3px_0px_#09090B] font-bebas text-xl tracking-wider hover:bg-[#34A853] hover:shadow-[2px_2px_0px_#09090B] hover:translate-x-0.5 hover:translate-y-0.5 transition-all font-bold flex items-center justify-center gap-2 group"
                      >
                        {loading ? (
                          <span>SUBMITTING INQUIRY...</span>
                        ) : (
                          <>
                            <span>SUBMIT INQUIRY</span>
                            <Send size={16} className="group-hover:translate-x-1 transition-transform" />
                          </>
                        )}
                      </button>
                    </div>

                  </form>
                )}

              </div>

            </FadeIn>
          </div>

        </div>

      </div>

    </section>
  );
}
