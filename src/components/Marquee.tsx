import React, { useEffect, useState } from "react";
import { safeImageSrc } from "../lib/utils";

export default function Marquee() {
  const [brands, setBrands] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/brands")
      .then((res) => res.json())
      .then((data) => {
        setBrands(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch brands:", err);
        setLoading(false);
      });
  }, []);

  // Duplicate brands for seamless loop
  const displayBrands = [...brands, ...brands, ...brands, ...brands];

  return (
    <div className="w-full bg-white py-12 border-y border-slate-50 overflow-hidden relative">
      {!loading && brands.length > 0 ? (
        <div className="flex items-center">
          <div className="marquee-track flex items-center gap-16 md:gap-24">
            {displayBrands.map((brand, idx) => (
              <div
                key={`${brand.id}-${idx}`}
                className="flex-shrink-0 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
              >
                <img
                  src={safeImageSrc(brand.logo, "/uploads/logo.png")}
                  alt={brand.name || "Partner"}
                  className="h-8 md:h-10 w-auto object-contain"
                />
              </div>
            ))}
          </div>

          <style>{`
            .marquee-track {
              display: flex;
              width: fit-content;
              animation: marquee-scroll 40s linear infinite;
            }
            @keyframes marquee-scroll {
              0%   { transform: translateX(-50%); }
              100% { transform: translateX(0); }
            }
            .marquee-track:hover {
              animation-play-state: paused;
            }
          `}</style>
        </div>
      ) : (
        <div className="w-full flex justify-center py-4">
          <div className="w-8 h-8 border-4 border-secondary border-t-transparent rounded-full animate-spin" />
        </div>
      )}
    </div>
  );
}
