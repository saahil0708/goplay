import type { Metadata, Viewport } from "next";
import { Bebas_Neue } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/global/smooth-scroll";

const bebas = Bebas_Neue({ 
  weight: "400", 
  variable: "--font-bebas", 
  subsets: ["latin"] 
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "GoPlay Infrastructure | Turnkey Sports Flooring, Synthetic Turf & Play Equipment India",
  description: "GoPlay Infrastructure builds world-class sports grounds across India. FIFA & IAAF-certified synthetic turf, cushioned PU & EPDM running tracks, padel courts, and virgin polymer play equipment for schools & universities.",
  keywords: [
    "sports infrastructure India",
    "synthetic turf installation",
    "sports flooring systems",
    "FIFA grade artificial turf",
    "IAAF running track construction",
    "PU cushioned sports court",
    "padel court construction India",
    "playground equipment manufacturer",
    "turnkey sports complex Builder",
    "GoPlay Infra Mohali Punjab"
  ],
  authors: [{ name: "GoPlay Infrastructure Ltd." }],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://goplay.in",
    title: "GoPlay Infrastructure | Turnkey Sports Grounds & Synthetic Turf",
    description: "FIFA & IAAF certified sports flooring, artificial turf & play equipment engineered for schools, universities, and academies in India.",
    siteName: "GoPlay Infrastructure",
    images: [
      {
        url: "https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=1200&h=630&q=80",
        width: 1200,
        height: 630,
        alt: "GoPlay Sports Infrastructure Turf Field",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GoPlay Infrastructure | Turnkey Sports Grounds & Synthetic Turf",
    description: "FIFA & IAAF certified sports flooring, artificial turf & play equipment for schools & campuses.",
    images: ["https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=1200&h=630&q=80"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={bebas.variable}>
      <body className="bg-[#FFF8F2] text-[#09090B] antialiased" suppressHydrationWarning={true}>
        <SmoothScrollProvider>
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
