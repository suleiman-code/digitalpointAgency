import { useState, useEffect } from "react";
import { motion } from "motion/react";

export default function Marquee() {
  const [brands, setBrands] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/brands')
      .then(res => res.json())
      .then(data => {
        // Double the brands for infinite loop effect
        setBrands([...data, ...data]);
      })
      .catch(err => console.error("Failed to fetch brands:", err));
  }, []);

  return (
    <div className="py-24 bg-white border-y border-slate-50 overflow-hidden relative group">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1/2 h-full bg-brand/5 blur-[120px] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] inline-block border-b-2 border-brand/20 pb-2"
          >
            Global Enterprise Partners
          </motion.span>
        </div>

        <div className="relative flex overflow-x-hidden">
          <motion.div 
            animate={{ x: [0, -1000] }}
            transition={{ 
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 25,
                ease: "linear",
              }
            }}
            className="flex items-center gap-16 md:gap-32 whitespace-nowrap"
          >
            {brands.length > 0 ? brands.map((brand, i) => (
              <span 
                key={i} 
                className="text-3xl md:text-5xl font-black tracking-tighter text-slate-200 hover:text-brand hover:scale-110 transition-all duration-500 cursor-default select-none uppercase italic"
                style={{ WebkitTextStroke: '1px rgba(0,0,0,0.05)' }}
              >
                {brand.name}
              </span>
            )) : (
              <div className="w-full flex justify-center py-4">
                <span className="text-[10px] font-bold text-slate-300 animate-pulse tracking-widest uppercase">Initializing Brand Protocols...</span>
              </div>
            )}
          </motion.div>
        </div>
      </div>
      
      {/* Side gradients for smooth fade */}
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white to-transparent z-20 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white to-transparent z-20 pointer-events-none" />
    </div>
  );
}
