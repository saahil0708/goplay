import type { Metadata } from "next";
import Navbar from "@/components/global/navbar";
import Footer from "@/components/global/footer";
import AboutHero from "@/components/about/hero";
import WhoWeAre from "@/components/about/who-we-are";
import AboutPillars from "@/components/about/pillars";
import AboutHowItWorks from "@/components/about/how-it-works";
import AboutTimeline from "@/components/about/timeline";
import ContactCTASection from "@/components/home/contact";

export const metadata: Metadata = {
  title: "About GoPlay | India's Leading Turnkey Sports Infrastructure Authority",
  description: "Learn about GoPlay's identity, story, mission, and in-house manufacturing capabilities. Over 150+ FIFA, IAAF, and BWF certified sports facilities engineered across India since 2018.",
  openGraph: {
    title: "Who We Are - GoPlay Sports Infrastructure Engineering",
    description: "Pioneering single-window turnkey sports fields, athletic tracks, and play arenas across 45+ cities in India.",
    url: "https://goplay.in/about",
    siteName: "GoPlay Sports Infrastructure",
    images: [
      {
        url: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&h=630&q=80",
        width: 1200,
        height: 630,
        alt: "About GoPlay Sports Infrastructure",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "name": "About GoPlay Sports Infrastructure",
  "description": "GoPlay is India's leading sports engineering and turnkey infrastructure firm specializing in synthetic turf, running tracks, Padel courts, and play spaces.",
  "url": "https://goplay.in/about",
  "mainEntity": {
    "@type": "Organization",
    "name": "GoPlay Sports Infrastructure",
    "url": "https://goplay.in",
    "foundingDate": "2018",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Industrial Area Phase 8B",
      "addressLocality": "Mohali",
      "addressRegion": "Punjab",
      "postalCode": "160055",
      "addressCountry": "IN"
    }
  }
};

export default function AboutPage() {
  return (
    <main className="bg-[#FFF8F2] text-[#09090B] min-h-screen font-flexa">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />

      {/* Hero Section */}
      <AboutHero />

      {/* Section 01: Who We Are */}
      <WhoWeAre />

      {/* Section 02: 4 Pillars of Sports Engineering */}
      <AboutPillars />

      {/* Section 04: Chronology of Innovation & Expansion (Chinese Fan Deck) */}
      <AboutTimeline />
      {/* Section 03: 6-Step Turnkey Execution Process (Asymmetric Bento Grid) */}
      <AboutHowItWorks />


      {/* Section 05: Contact CTA */}
      <ContactCTASection />

      <Footer />
    </main>
  );
}
