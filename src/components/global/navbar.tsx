"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX, FiInstagram, FiTwitter, FiLinkedin } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { FluidArrowRight } from "@/utils/fluid_arrow";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Projects", href: "/projects" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

const SOCIAL_LINKS = [
  {
    name: "INSTAGRAM",
    href: "https://instagram.com",
    icon: FiInstagram,
    hoverColor: "hover:text-[#4285F4]",
  },
  {
    name: "TWITTER",
    href: "https://twitter.com",
    icon: FiTwitter,
    hoverColor: "hover:text-[#EA4335]",
  },
  {
    name: "LINKEDIN",
    href: "https://linkedin.com",
    icon: FiLinkedin,
    hoverColor: "hover:text-[#0A66C2]",
  },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  // Close menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  // Lock body scroll when overlay menu is open
  useEffect(() => {
    if (isMenuOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [isMenuOpen]);

  // Handle Escape key to dismiss full-screen menu
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape" && isMenuOpen) {
        setIsMenuOpen(false);
      }
    },
    [isMenuOpen]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative w-full z-50 flex items-center justify-between px-6 md:px-12 py-3 bg-[#FFF8F2] border-b-3 border-[#09090B]"
        role="banner"
      >
        {/* Logo with Skewed Cartoonish Badge & Offset Shadow */}
        <Link
          href="/"
          className="flex items-center gap-3 group relative z-[60]"
          aria-label="GoPlay Home"
        >
          <div className="w-11 h-11 bg-[#4285F4] border-3 border-[#09090B] flex items-center justify-center -skew-x-12 shadow-[3px_3px_0px_#09090B] group-hover:scale-105 group-hover:bg-[#FBBC05] transition-all duration-300">
            <span className="font-bebas text-white group-hover:text-[#09090B] text-2xl leading-none pt-1 skew-x-12 font-bold">
              G
            </span>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1">
              <span className="font-bebas text-3xl md:text-4xl tracking-wider text-[#4285F4] leading-none font-bold">
                GO
              </span>
              <span className="font-bebas text-3xl md:text-4xl tracking-wider text-[#EA4335] leading-none font-bold">
                PLAY
              </span>
            </div>
            <span className="font-bebas text-[11px] text-[#09090B] tracking-widest uppercase font-bold -mt-1">
              SPORTS INFRASTRUCTURE
            </span>
          </div>
        </Link>

        {/* Cartoonish Menu Toggle Button */}
        <button
          type="button"
          className={`relative z-[60] p-2.5 px-5 rounded-xl border-3 border-[#09090B] transition-all flex items-center gap-2 font-bold shadow-[3px_3px_0px_#09090B] ${
            isMenuOpen
              ? "bg-[#09090B] text-white"
              : "bg-[#4285F4] text-white hover:bg-[#EA4335]"
          }`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation-menu"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          <span className="hidden md:block font-bebas text-lg tracking-widest translate-y-0.5">
            {isMenuOpen ? "CLOSE" : "MENU"}
          </span>
          {isMenuOpen ? (
            <FiX size={22} aria-hidden="true" />
          ) : (
            <FiMenu size={22} aria-hidden="true" />
          )}
        </button>
      </motion.header>

      {/* Immersive Full-Screen Menu Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="mobile-navigation-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site Navigation"
            initial={{ opacity: 0, clipPath: "circle(0% at 100% 0%)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at 100% 0%)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-[#FFF8F2]/98 backdrop-blur-2xl flex flex-col justify-center px-6 md:px-24 border-b-4 border-[#09090B]"
          >
            <div className="max-w-5xl w-full mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
              {/* Navigation Links */}
              <div className="flex flex-col gap-6 md:gap-8">
                {NAV_LINKS.map((link, i) => {
                  const isActive = pathname === link.href;
                  return (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, x: -50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15 + i * 0.08, duration: 0.4, ease: "easeOut" }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setIsMenuOpen(false)}
                        className={`text-5xl md:text-7xl font-bebas tracking-wide transition-colors relative group inline-block ${
                          isActive ? "text-[#4285F4]" : "text-[#09090B] hover:text-[#4285F4]"
                        }`}
                        aria-current={isActive ? "page" : undefined}
                      >
                        {link.name}
                        <span
                          className={`absolute -bottom-2 left-0 h-[4px] bg-[#4285F4] transition-all duration-300 ease-out ${
                            isActive ? "w-full" : "w-0 group-hover:w-full"
                          }`}
                        />
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              {/* Contact/CTA Area */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.4 }}
                className="flex flex-col gap-8 max-w-md mt-12 md:mt-0"
              >
                <div className="space-y-4">
                  <h3 className="font-bebas text-5xl md:text-6xl text-[#09090B] tracking-wide">
                    READY TO <span className="text-[#4285F4]">BUILD?</span>
                  </h3>
                  <p className="font-flexa text-gray-700 text-xl leading-relaxed">
                    Let&apos;s create the ultimate sporting experience together. Connect directly with our senior engineers on WhatsApp.
                  </p>
                </div>

                <a
                  href="https://wa.me/919876543210?text=Hi%20GoPlay%2C%20I%20would%20like%20to%20start%20a%20new%20sports%20infrastructure%20project%20with%20your%20team."
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center justify-between px-8 py-5 bg-[#25D366] text-white border-3 border-[#09090B] shadow-[5px_5px_0px_#09090B] font-bebas text-3xl tracking-wider hover:bg-[#20bd5a] hover:shadow-[3px_3px_0px_#09090B] hover:translate-x-0.5 hover:translate-y-0.5 transition-all duration-300 group rounded-xl font-bold"
                  aria-label="Start a project on WhatsApp"
                >
                  <span className="translate-y-0.5 flex items-center gap-3">
                    <FaWhatsapp size={28} aria-hidden="true" />
                    START A PROJECT
                  </span>
                  <FluidArrowRight className="group-hover:translate-x-2 transition-transform" size={28} />
                </a>

                {/* Socials / Verified Links */}
                <div className="flex items-center gap-8 pt-6 border-t-2 border-[#09090B]/10 mt-2">
                  {SOCIAL_LINKS.map((social) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center gap-2 font-bebas text-xl text-gray-700 ${social.hoverColor} transition-colors tracking-widest group`}
                        aria-label={`Visit GoPlay on ${social.name}`}
                      >
                        <Icon size={20} className="group-hover:-translate-y-1 transition-transform" aria-hidden="true" />
                        <span>{social.name}</span>
                      </a>
                    );
                  })}
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
