import Link from "next/link";
import Navbar from "@/components/global/navbar";
import Footer from "@/components/global/footer";
import { ArrowLeft, Home, Sparkles } from "lucide-react";

export default function NotFound() {
  return (
    <main className="bg-[#FFF8F2] text-[#09090B] min-h-screen font-flexa flex flex-col justify-between">
      <Navbar />

      <div className="w-full max-w-[1200px] mx-auto px-6 py-20 text-center flex flex-col items-center justify-center my-auto select-none">
        
        {/* Error Code Sticker */}
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-xl border-3 border-[#09090B] bg-[#EA4335] text-white shadow-[4px_4px_0px_#09090B] mb-6 -rotate-2 font-bold">
          <Sparkles size={18} />
          <span className="font-bebas text-lg tracking-widest uppercase mt-0.5">
            ★ ERROR 404 • ARENA OUT OF BOUNDS ★
          </span>
        </div>

        <h1 className="font-bebas text-7xl sm:text-9xl text-[#09090B] uppercase tracking-tight leading-none mb-4">
          PAGE NOT FOUND
        </h1>

        <p className="text-gray-700 text-lg sm:text-2xl font-medium max-w-lg mb-8 leading-relaxed">
          The sports infrastructure blueprint or page you are looking for has been relocated or is under active construction.
        </p>

        {/* Back to Home CTA */}
        <Link
          href="/"
          className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-[#4285F4] text-white border-3 border-[#09090B] shadow-[5px_5px_0px_#09090B] font-bebas text-2xl tracking-wider hover:bg-[#34A853] hover:shadow-[3px_3px_0px_#09090B] hover:translate-x-0.5 hover:translate-y-0.5 transition-all font-bold group"
        >
          <Home size={22} className="group-hover:-translate-x-1 transition-transform" />
          <span>RETURN TO HOME ARENA</span>
        </Link>

      </div>

      <Footer />
    </main>
  );
}
