import type { Metadata } from "next";
import Navbar from "@/components/global/navbar";
import Footer from "@/components/global/footer";
import ProjectsHero from "@/components/projects/hero";
import ProjectsDirectory from "@/components/projects/project-directory";
import TransformationShowcase from "@/components/projects/transformation-showcase";
import ContactCTASection from "@/components/home/contact";

export const metadata: Metadata = {
  title: "Sports Infrastructure Projects Portfolio | GoPlay India",
  description: "Browse GoPlay's portfolio of over 150+ completed sports installations across India — FIFA synthetic turf fields, IAAF running tracks, Padel courts, and school play arenas.",
  openGraph: {
    title: "GoPlay Landmark Sports Projects & Stadium Installations",
    description: "Explore our real-world sports engineering projects across 45+ cities in India.",
    url: "https://goplay.in/projects",
    siteName: "GoPlay Sports Infrastructure",
    images: [
      {
        url: "https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=1200&h=630&q=80",
        width: 1200,
        height: 630,
        alt: "GoPlay Sports Projects Portfolio",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "name": "GoPlay Sports Infrastructure Completed Projects",
  "description": "Portfolio of 150+ completed turnkey sports arenas, synthetic turf grounds, Padel courts, and running tracks in India.",
  "url": "https://goplay.in/projects",
  "provider": {
    "@type": "SportsActivityLocation",
    "name": "GoPlay Sports Infrastructure",
    "url": "https://goplay.in",
  },
};

export default function ProjectsPage() {
  return (
    <main className="bg-[#FFF8F2] text-[#09090B] min-h-screen font-flexa">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />

      {/* Projects Dedicated Hero Section */}
      <ProjectsHero />

      {/* Interactive Projects Directory & Blueprint Spec Explorer */}
      <ProjectsDirectory />

      {/* Interactive Before & After Transformation Showcase */}
      <TransformationShowcase />

      {/* Contact CTA */}
      <ContactCTASection />

      <Footer />
    </main>
  );
}
