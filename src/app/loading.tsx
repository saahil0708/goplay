export default function Loading() {
  return (
    <div className="fixed inset-0 z-[100] bg-[#FFF8F2] flex flex-col items-center justify-center font-flexa text-[#09090B] select-none">
      
      {/* Cartoonish Animated Logo Loader */}
      <div className="relative mb-6">
        <div className="w-16 h-16 bg-[#4285F4] border-4 border-[#09090B] flex items-center justify-center -skew-x-12 shadow-[5px_5px_0px_#09090B] animate-bounce">
          <span className="font-bebas text-white text-3xl leading-none pt-1 skew-x-12 font-bold">G</span>
        </div>
      </div>

      {/* Progress Pill Bar */}
      <div className="w-48 h-3.5 bg-white rounded-full border-2 border-[#09090B] shadow-[2px_2px_0px_#09090B] overflow-hidden relative mb-3">
        <div className="h-full bg-[#34A853] rounded-full animate-pulse w-3/4" />
      </div>

      <span className="font-bebas text-lg tracking-widest text-[#09090B] uppercase font-bold">
        LOADING GOPLAY ARENA...
      </span>

    </div>
  );
}
