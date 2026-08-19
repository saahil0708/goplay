import type { Metadata } from "next";
import { Bebas_Neue } from "next/font/google";
import "./globals.css";

const bebas = Bebas_Neue({ 
  weight: "400", 
  variable: "--font-bebas", 
  subsets: ["latin"] 
});

export const metadata: Metadata = {
  title: "Sports Infrastructure",
  description: "Premium sports infrastructure and turfs",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={bebas.variable}>
      <body className="bg-[#F8F9FA] text-[#09090B] antialiased" suppressHydrationWarning={true}>
        {children}
      </body>
    </html>
  );
}
