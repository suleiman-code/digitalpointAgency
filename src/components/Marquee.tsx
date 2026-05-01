import { useState, useEffect } from "react";

export default function Marquee() {
  const [brands, setBrands] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/brands')
      .then(res => res.json())
      .then(data => {
        setBrands(data);
      })
      .catch(err => console.error("Failed to fetch brands:", err));
  }, []);

  // Double for seamless loop
  const doubled = [...brands, ...brands];

  return (
    <div className="py-20 bg-white border-y border-slate-50 overflow-hidden relative">
      {/* Side gradients for smooth fade */}
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white to-transparent z-20 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white to-transparent z-20 pointer-events-none" />



      {brands.length > 0 ? (
        <div className="relative flex overflow-x-hidden">
          <div className="marquee-track flex items-center gap-16 md:gap-32 whitespace-nowrap">
            {doubled.map((brand, i) => (
              <div
                key={i}
                className="flex items-center gap-4 flex-shrink-0 group cursor-default"
              >
                {brand.logo ? (
                  <img
                    src={brand.logo}
                    alt={brand.name}
                    className="h-10 max-w-[120px] object-contain opacity-30 grayscale group-hover:opacity-80 group-hover:grayscale-0 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <span
                    className="text-2xl md:text-3xl font-black tracking-tighter text-slate-200 group-hover:text-brand transition-all duration-500 uppercase select-none"
                    style={{ WebkitTextStroke: '1px rgba(0,0,0,0.05)' }}
                  >
                    {brand.name}
                  </span>
                )}
              </div>
            ))}
          </div>

          <style>{`
            .marquee-track {
              animation: marquee-scroll 30s linear infinite;
            }
            @keyframes marquee-scroll {
              0%   { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
            .marquee-track:hover {
              animation-play-state: paused;
            }
          `}</style>
        </div>
      ) : (
        <div className="w-full flex justify-center py-4">
          <span className="text-[10px] font-medium text-slate-300 animate-pulse tracking-widest uppercase">Loading Partners...</span>
        </div>
      )}
    </div>
  );
}
