"use client";

import { useState } from "react";
import { FadeIn } from "@/components/animations/FadeIn";
import { HelpCircle, ChevronDown, Sparkles } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
  tag: string;
  color: string;
}

const CONTACT_FAQS: FAQItem[] = [
  {
    question: "How quickly can GoPlay dispatch a survey team to our site?",
    answer:
      "Our regional field civil engineering teams deploy to any location across North, West, South, or Central India within 48 hours of initial consultation. We perform total-station laser topographic mapping, soil percolation testing, and subbase analysis on-site.",
    tag: "SURVEY TIMELINE",
    color: "#4285F4"
  },
  {
    question: "Is the on-site laser survey and preliminary CAD blueprint free of charge?",
    answer:
      "Yes, 100% complimentary with zero commercial obligation. We provide your sports committee or school management with a comprehensive topographic report, CAD layout plan, and transparent bill of quantities (BOQ) completely free.",
    tag: "ZERO OBLIGATION",
    color: "#34A853"
  },
  {
    question: "Can we receive physical certified material sample boxes for committee review?",
    answer:
      "Yes. We courier a certified GoPlay Material Sample Box containing 50mm monofilament turf swatches, 8-layer cushioned acrylic cross-section tiles, virgin EPDM color chips, and IAAF track core samples directly to your office within 3 business days.",
    tag: "SAMPLE BOX",
    color: "#FBBC05"
  },
  {
    question: "What is covered under the 8-Year Single-Window SLA Warranty?",
    answer:
      "Unlike multi-vendor contractor projects where subcontractors blame each other, GoPlay provides a single unified warranty covering subbase settlement, storm drainage water clearance, turf seam adhesion, acrylic UV color stability, and LED floodlight lux output.",
    tag: "WARRANTY COVERAGE",
    color: "#EA4335"
  },
  {
    question: "Can you construct sports arenas on terrace rooftops or existing cracked concrete?",
    answer:
      "Yes. Our civil engineering division specializes in non-invasive structural load assessments for rooftop box cricket / pickleball arenas, as well as epoxy moisture barrier overlays and PT post-tensioned concrete slabs over uneven old grounds.",
    tag: "CUSTOM SURFACES",
    color: "#4285F4"
  },
  {
    question: "Do you support institutional tenders and milestone-based payments?",
    answer:
      "Yes. We regularly execute formal government, university, and public trust tenders with standard e-procurement documentation, bank guarantees, and milestone payment schedules tied to certified civil inspection sign-offs.",
    tag: "TENDERS & PAYMENTS",
    color: "#34A853"
  }
];

export default function ContactFAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full py-16 sm:py-24 bg-[#FFF8F2] relative font-flexa text-[#09090B] overflow-hidden">
      
      {/* Background Ambient Glows */}
      <div className="absolute top-1/2 left-[-8%] w-[500px] h-[500px] bg-[#4285F4]/10 rounded-full blur-[160px] pointer-events-none -translate-y-1/2" />
      <div className="absolute top-1/2 right-[-8%] w-[500px] h-[500px] bg-[#34A853]/10 rounded-full blur-[160px] pointer-events-none -translate-y-1/2" />

      <div className="w-full max-w-[1200px] mx-auto px-6 relative z-10">

        {/* Section Header */}
        <FadeIn direction="up" delay={0.1}>
          <div className="text-center max-w-3xl mx-auto mb-14 select-none">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl border-3 border-[#09090B] bg-[#FBBC05] text-[#09090B] shadow-[3px_3px_0px_#09090B] mb-3 -rotate-1 font-bold">
              <HelpCircle size={16} />
              <span className="font-bebas text-sm tracking-widest uppercase mt-0.5">
                ★ CONSULTATION &amp; ESTIMATE FAQs ★
              </span>
            </div>
            <h2 className="font-bebas text-4xl sm:text-6xl lg:text-7xl text-[#09090B] uppercase tracking-tight leading-none mb-4">
              FREQUENTLY ASKED QUESTIONS
            </h2>
            <p className="text-gray-800 text-base sm:text-lg font-medium leading-relaxed">
              Everything you need to know about our complimentary site survey, material samples, and 8-year warranty backup.
            </p>
          </div>
        </FadeIn>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {CONTACT_FAQS.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <FadeIn key={faq.question} direction="up" delay={0.06 * (index + 1)}>
                <div 
                  className={`rounded-3xl border-4 border-[#09090B] overflow-hidden transition-all duration-200 bg-white ${
                    isOpen ? "shadow-[8px_8px_0px_#09090B]" : "shadow-[4px_4px_0px_#09090B] hover:shadow-[6px_6px_0px_#09090B]"
                  }`}
                >
                  <button
                    type="button"
                    suppressHydrationWarning
                    onClick={() => toggleFAQ(index)}
                    className="w-full p-6 sm:p-7 text-left flex items-center justify-between gap-4 font-bebas text-xl sm:text-2xl text-[#09090B] tracking-wide"
                  >
                    <div className="flex items-center gap-3">
                      <span 
                        className="px-2.5 py-0.5 rounded-lg text-[10px] font-mono font-bold uppercase border border-[#09090B] text-white shadow-sm"
                        style={{ backgroundColor: faq.color }}
                      >
                        {faq.tag}
                      </span>
                      <span>{faq.question}</span>
                    </div>

                    <div className={`w-8 h-8 rounded-full border-2 border-[#09090B] flex items-center justify-center shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180 bg-[#FBBC05]" : "bg-[#FFF8F2]"}`}>
                      <ChevronDown size={18} />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-6 sm:px-7 pb-6 pt-0 border-t border-gray-100 text-gray-700 text-sm sm:text-base font-medium leading-relaxed font-flexa">
                      <p className="pt-4">{faq.answer}</p>
                    </div>
                  )}
                </div>
              </FadeIn>
            );
          })}
        </div>

      </div>

    </section>
  );
}
