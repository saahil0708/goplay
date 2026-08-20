import type { Metadata } from "next";
import Navbar from "@/components/global/navbar";
import Footer from "@/components/global/footer";
import ContactFormSection from "@/components/contact/contact-form";
import ContactMapSection from "@/components/contact/map-section";

export const metadata: Metadata = {
  title: "Contact GoPlay | Direct Infrastructure Hotline & Factory Locations",
  description: "Connect directly with senior sports civil engineers at GoPlay. Request complimentary on-site laser surveys, certified material samples, or 48-hour estimates.",
  openGraph: {
    title: "Contact GoPlay Sports Infrastructure Engineering",
    description: "Get in touch with GoPlay's sports engineering desk across India.",
    url: "https://goplay.in/contact",
    siteName: "GoPlay Sports Infrastructure",
    images: [
      {
        url: "https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=1200&h=630&q=80",
        width: 1200,
        height: 630,
        alt: "Contact GoPlay Sports Infrastructure",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "name": "Contact GoPlay Sports Infrastructure",
  "description": "Direct communication desk and toll-free engineering hotline for GoPlay Sports Infrastructure across India.",
  "url": "https://goplay.in/contact",
  "mainEntity": {
    "@type": "Organization",
    "name": "GoPlay Sports Infrastructure",
    "url": "https://goplay.in",
    "telephone": "+911800467529",
    "email": "projects@goplay.in",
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

export default function ContactPage() {
  return (
    <main className="bg-[#FFF8F2] text-[#09090B] min-h-screen font-flexa">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />

      {/* Section 01: Direct Contact Desk (Left: Hotline & Data | Right: Themed Contact Form) */}
      <ContactFormSection />

      {/* Section 02: Interactive Nationwide Map & Transit Hubs */}
      <ContactMapSection />

      <Footer />
    </main>
  );
}
