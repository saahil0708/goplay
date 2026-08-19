"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeIn } from "@/components/animations/FadeIn";
import { Plus, Minus } from "lucide-react";

const faqCategories = [
  { id: "all", name: "All Queries" },
  { id: "compliance", name: "FIFA & IAAF Specs" },
  { id: "warranty", name: "Warranty & Maintenance" },
  { id: "timeline", name: "Timeline & Turnkey" },
];

const faqs = [
  {
    id: "faq-1",
    num: "01",
    category: "compliance",
    question: "Are your synthetic turfs and running tracks certified to FIFA & IAAF standards?",
    answer:
      "Yes. All GoPlay synthetic turf systems are manufactured to FIFA Quality Pro yarn standards (UV-stabilized monofilament with shockpad subbase). Our synthetic running tracks comply with IAAF (World Athletics) 13mm full-pour EPDM spray coat specifications for force reduction and spike resistance.",
    tag: "ISO & FIFA Spec",
    color: "#FF5722",
  },
  {
    id: "faq-2",
    num: "02",
    category: "warranty",
    question: "What warranty coverage do you provide on sports flooring and equipment?",
    answer:
      "We provide a comprehensive 8-Year Warranty on all synthetic turfs, EPDM running tracks, and HPU-500 cushioned sports flooring against UV degradation, pile loss, and seam separation. Outdoor playground equipment and PP interlocking tiles carry a 5-Year Replacement Guarantee.",
    tag: "8-Year Warranty",
    color: "#0891B2",
  },
  {
    id: "faq-3",
    num: "03",
    category: "timeline",
    question: "How long does a turnkey sports ground or playground installation take?",
    answer:
      "A standard 5-a-side football turf or multi-sport court takes 12 to 18 days post sub-base preparation. Full school sports complexes (running track + turf field + playground) typically take 3 to 4 weeks. Because we manufacture in-house, there are zero third-party vendor delays.",
    tag: "12-18 Days Turnaround",
    color: "#16A34A",
  },
  {
    id: "faq-4",
    num: "04",
    category: "compliance",
    question: "Is your playground equipment safe for children in extreme weather conditions?",
    answer:
      "100% safe. We use non-toxic, 100% virgin LLDPE polymer play gear with anti-UV stabilizers. All play structures are tested for critical fall-height safety ratings (1ft to 3ft fall protection with impact-softening subbases) and withstand sub-zero hill station temperatures as well as 45°C+ summer heat.",
    tag: "Non-Toxic Virgin Polymer",
    color: "#D97706",
  },
  {
    id: "faq-5",
    num: "05",
    category: "timeline",
    question: "Can we install multi-sport line markings on a single court surface?",
    answer:
      "Absolutely. We custom-mark dual or triple sport layouts — combining Basketball (white lines), Pickleball/Tennis (yellow lines), and Volleyball (blue lines) onto a single HPU-500 cushioned or PP interlocking tile court to maximize space efficiency for schools.",
    tag: "3-in-1 Multi-Marking",
    color: "#FF5722",
  },
];

export default function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const [activeTab, setActiveTab] = useState("all");

  const filteredFaqs = faqs.filter(
    (f) => activeTab === "all" || f.category === activeTab
  );

  const toggleFaq = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section className="w-full py-28 bg-[#FFF8F2] relative overflow-hidden font-flexa">

      {/* Spreading Ambient Lighting */}
      <div className="absolute -top-24 left-[-5%] w-[650px] h-[650px] bg-[#FF5722]/12 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/2 right-[-5%] w-[650px] h-[650px] bg-[#0891B2]/12 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 w-[550px] h-[550px] bg-[#16A34A]/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="w-full max-w-[1380px] mx-auto px-6 relative z-10">

        {/* Section Header */}
        <FadeIn direction="up" delay={0.1}>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl border-2 border-[#09090B] bg-[#A3E635] text-[#09090B] shadow-[3px_3px_0px_#09090B] mb-4 -rotate-1 font-bold">
                <span className="font-bebas text-sm tracking-widest uppercase">★ TECHNICAL INTEL &amp; FREQUENT QUERIES ★</span>
              </div>
              <h2 className="font-bebas text-6xl sm:text-7xl lg:text-8xl text-[#09090B] uppercase tracking-tight leading-none">
                Got Questions?{" "}
                <span className="relative inline-block text-[#FF5722]">
                  We Have Answers.
                  <svg className="absolute -bottom-3 left-0 w-full h-4 fill-none text-[#FF5722]" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M1,7c16-1.5,33-3.2,49-3.3c15,0,30,1.4,45,3.3" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                </span>
              </h2>
            </div>
            <p className="text-gray-600 text-base sm:text-lg max-w-md font-medium leading-relaxed lg:text-right font-flexa">
              Everything you need to know about GoPlay's{" "}
              <span className="font-bebas text-[#FF5722] tracking-wide text-xl">sports infrastructure</span>,{" "}
              <span className="font-bebas text-[#0891B2] tracking-wide text-xl">FIFA certifications</span>,{" "}
              <span className="font-bebas text-[#16A34A] tracking-wide text-xl">8-year warranties</span>, and{" "}
              <span className="font-bebas text-[#D97706] tracking-wide text-xl">turnkey timelines</span>.
            </p>
          </div>
        </FadeIn>

        {/* Category Filter Pills */}
        <FadeIn direction="up" delay={0.15}>
          <div className="flex flex-wrap gap-2.5 mb-10 border-b-2 border-[#09090B]/10 pb-6">
            {faqCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`font-bebas text-base uppercase tracking-wider px-5 py-2 rounded-xl border-2 transition-all duration-200 ${
                  activeTab === cat.id
                    ? "bg-[#09090B] text-white border-[#09090B] shadow-[3px_3px_0px_#FF5722]"
                    : "bg-white text-[#09090B] border-[#09090B]/15 hover:border-[#09090B]"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </FadeIn>

        {/* ── CONCEPT: "DYNAMIC COLOR-CHANGING EXPANDABLE CARDS" ── */}
        <div className="space-y-4 max-w-5xl mx-auto">
          {filteredFaqs.map((faq, idx) => {
            const isOpen = openIdx === idx;

            return (
              <FadeIn key={faq.id} direction="up" delay={0.1 + idx * 0.08}>
                <motion.div
                  layout
                  className={`rounded-3xl border-3 border-[#09090B] transition-all duration-500 overflow-hidden shadow-[6px_6px_0px_#09090B]`}
                  style={{
                    backgroundColor: isOpen ? faq.color : "#FFFFFF",
                    color: isOpen ? "#FFFFFF" : "#09090B",
                  }}
                >
                  {/* Accordion Trigger Header */}
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full p-6 sm:p-8 text-left flex items-start justify-between gap-6 group"
                  >
                    <div className="flex items-start gap-4 sm:gap-6">
                      <span
                        className="font-bebas text-3xl sm:text-4xl leading-none mt-1 shrink-0 font-bold transition-colors"
                        style={{ color: isOpen ? "#FFFFFF" : faq.color }}
                      >
                        {faq.num}
                      </span>

                      <div>
                        {/* Tag */}
                        <span
                          className={`inline-block font-bebas text-xs uppercase tracking-widest px-3.5 py-1 rounded-lg border border-[#09090B] font-bold mb-2 shadow-[2px_2px_0px_#09090B] transition-colors ${
                            isOpen ? "bg-white text-[#09090B]" : "bg-[#09090B] text-white"
                          }`}
                        >
                          ★ {faq.tag}
                        </span>

                        <h3 className={`font-bebas text-2xl sm:text-3xl uppercase tracking-wide leading-tight transition-colors ${
                          isOpen ? "text-white" : "text-[#09090B] group-hover:text-[#FF5722]"
                        }`}>
                          {faq.question}
                        </h3>
                      </div>
                    </div>

                    {/* Toggle Icon */}
                    <div
                      className={`w-11 h-11 rounded-2xl border-2 border-[#09090B] flex items-center justify-center shrink-0 transition-transform duration-300 shadow-[2px_2px_0px_#09090B] ${
                        isOpen ? "bg-[#09090B] text-white rotate-180" : "bg-[#09090B] text-white"
                      }`}
                    >
                      {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                    </div>
                  </button>

                  {/* Smooth Framer Motion Expand / Collapse Height Animation */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.25, 0.25, 0.25, 0.75] }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 sm:px-8 pb-8 pt-4">
                          <p className="text-white text-base sm:text-lg font-semibold leading-relaxed font-flexa max-w-4xl">
                            {faq.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </motion.div>
              </FadeIn>
            );
          })}
        </div>

      </div>
    </section>
  );
}
