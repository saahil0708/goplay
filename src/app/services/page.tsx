import type { Metadata } from "next";
import Navbar from "@/components/global/navbar";
import Footer from "@/components/global/footer";
import ServicesHero from "@/components/services/hero";
import ServicesSection from "@/components/home/services";
import ContactCTASection from "@/components/home/contact";

export const metadata: Metadata = {
  title: "Our Services & Capabilities | GoPlay Infrastructure",
  description: "Explore GoPlay's 15 core sports infrastructure & play engineering capabilities — synthetic turf, cushioned courts, Padel, running tracks, and playground setups.",
};

export default function ServicesPage() {
  return (
    <main className="bg-[#FFF8F2] text-[#09090B] min-h-screen font-flexa">
      <Navbar />

      {/* Services Dedicated Hero Section */}
      <ServicesHero />

      {/* Interactive 15-Module Services Dashboard */}
      <div id="services-catalog">
        <ServicesSection />
      </div>

      {/* Quick Contact CTA */}
      <ContactCTASection />

      <Footer />
    </main>
  );
}
