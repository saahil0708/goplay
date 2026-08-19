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

export default function App() {
  return (
    <SmoothScrollProvider>
      <main className="bg-[#F8F9FA]" suppressHydrationWarning>
        {/* Turf background scoped to only the hero area */}
        <div className="relative overflow-hidden isolate" suppressHydrationWarning>
          <div className="absolute inset-0 -z-10 pointer-events-none" suppressHydrationWarning>
            <img
              src="/images/hero-turf.png"
              alt="Hero sports turf background"
              className="w-full h-full object-cover object-center"
            />
          </div>
          <Navbar />
          <Hero />
        </div>

        {/* Stats Counter Section */}
        <div suppressHydrationWarning><StatsSection /></div>

        {/* Flooring Systems Section */}
        <div suppressHydrationWarning><FlooringSection /></div>

        {/* Equipment Catalog Section */}
        <div suppressHydrationWarning><EquipmentSection /></div>

        {/* Real Work & Project Showcase Gallery Section */}
        <div suppressHydrationWarning><GallerySection /></div>

        {/* How It Works Section */}
        <div suppressHydrationWarning><HowItWorksSection /></div>

        {/* 15 Core Services Section */}
        <div suppressHydrationWarning><ServicesSection /></div>

        {/* Hanging Physics String Client Voices Section */}
        <div suppressHydrationWarning><ClientsSection /></div>

        {/* Why Choose Us & Institutional Clients Section */}
        <div suppressHydrationWarning><WhyChooseUsSection /></div>

        {/* Technical FAQ Intel Section */}
        <div suppressHydrationWarning><FAQSection /></div>

        {/* GoPlay Promise & Interactive Project Contact Form */}
        <div suppressHydrationWarning><ContactCTASection /></div>

        {/* Standalone Global Footer */}
        <div suppressHydrationWarning><Footer /></div>
      </main>
    </SmoothScrollProvider>
  );
}
