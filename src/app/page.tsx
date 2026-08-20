import Navbar from "@/components/global/navbar";
import Hero from "@/components/home/hero";
import StatsSection from "@/components/home/stats";
import FlooringSection from "@/components/home/flooring";
import EquipmentSection from "@/components/home/equipment";
import GallerySection from "@/components/home/gallery";
import HowItWorksSection from "@/components/home/how-it-works";
import ServicesSection from "@/components/home/services";
import ClientsSection from "@/components/home/clients";
import WhyChooseUsSection from "@/components/home/why-choose-us";
import FAQSection from "@/components/home/faq";
import ContactCTASection from "@/components/home/contact";
import Footer from "@/components/global/footer";
import SmoothScrollProvider from "@/components/global/smooth-scroll";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "GoPlay Infrastructure",
  "image": "https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=1200&h=630&q=80",
  "@id": "https://goplay.in",
  "url": "https://goplay.in",
  "telephone": "+911800467529",
  "priceRange": "₹₹₹",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Industrial Area Phase 8B",
    "addressLocality": "Mohali",
    "addressRegion": "Punjab",
    "postalCode": "160055",
    "addressCountry": "IN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 30.7046,
    "longitude": 76.7179
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday"
    ],
    "opens": "09:00",
    "closes": "19:00"
  },
  "sameAs": [
    "https://instagram.com/goplayinfra",
    "https://linkedin.com/company/goplayinfra"
  ],
  "areaServed": "India",
  "knowsAbout": [
    "Synthetic Sports Turf",
    "PU Cushion Flooring",
    "EPDM Running Tracks",
    "Padel Court Construction",
    "Playground Equipment"
  ]
};

export default function App() {
  return (
    <SmoothScrollProvider>
      {/* Structured JSON-LD Data for Search Engines */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="bg-[#FFF8F2]" suppressHydrationWarning>
        {/* Hero Section */}
        <header className="relative overflow-hidden isolate" suppressHydrationWarning>
          <Navbar />
          <Hero />
        </header>

        {/* Stats Counter Section */}
        <section aria-label="Infrastructure Statistics" suppressHydrationWarning><StatsSection /></section>

        {/* Flooring Systems Section */}
        <section aria-label="Flooring Systems & Synthetic Turf" suppressHydrationWarning><FlooringSection /></section>

        {/* Equipment Catalog Section */}
        <section aria-label="Training & Play Equipment" suppressHydrationWarning><EquipmentSection /></section>

        {/* Real Work & Project Showcase Gallery Section */}
        <section aria-label="Project Gallery & Video Showcase" suppressHydrationWarning><GallerySection /></section>

        {/* How It Works Section */}
        <section aria-label="4-Phase Turnkey Process" suppressHydrationWarning><HowItWorksSection /></section>

        {/* Services Section */}
        <section aria-label="Sports Engineering Services" suppressHydrationWarning><ServicesSection /></section>

        {/* Client Voices Section */}
        <section aria-label="Client Testimonials & Case Studies" suppressHydrationWarning><ClientsSection /></section>

        {/* Why Choose Us Section */}
        <section aria-label="Why Choose GoPlay Infrastructure" suppressHydrationWarning><WhyChooseUsSection /></section>

        {/* FAQ Section */}
        <section aria-label="Frequently Asked Technical Questions" suppressHydrationWarning><FAQSection /></section>

        {/* Contact Form Section */}
        <section aria-label="Get In Touch & Project Estimate" suppressHydrationWarning><ContactCTASection /></section>

        {/* Footer */}
        <div suppressHydrationWarning><Footer /></div>
      </main>
    </SmoothScrollProvider>
  );
}
