import { motion } from "motion/react";

export default function Hero() {
  return (
    <section className="relative pt-20 pb-12 md:pt-28 md:pb-20 overflow-hidden bg-slate-900 min-h-[70vh] flex items-center justify-center text-center">
      {/* Dark Sample-Style Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-10"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-a-circuit-board-1544-large.mp4" type="video/mp4" />
        </video>
        <img
          src="/minimal-bg.png"
          alt="Digital Point Minimal Background"
          className="w-full h-full object-cover opacity-40 scale-100"
        />
        {/* Subtle Overlays */}
        <div className="absolute inset-0 bg-slate-900/10" />
      </div>

      <div className="container relative z-10 mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <div className="inline-block px-4 py-1.5 rounded-full bg-secondary text-white text-[10px] font-bold tracking-[0.3em] uppercase">
              The Modern Agency of Record
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.2] tracking-tight text-white mb-8"
          >
            Scalable Marketing Systems <br />
            Built for <span className="text-brand">Global Brands.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg md:text-xl text-slate-300 mb-12 font-medium leading-relaxed max-w-2xl mx-auto uppercase tracking-widest"
          >
            Engineering scalable marketing systems <br className="hidden md:block" />
            for the world's most ambitious global brands.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <button
              onClick={() => document.getElementById('insights')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full sm:w-auto px-12 py-5 bg-white text-slate-950 font-black text-sm uppercase tracking-widest hover:bg-brand hover:text-white transition-all duration-300 rounded-sm shadow-2xl cursor-pointer border-none"
            >
              Explore Insights
            </button>
            <button
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full sm:w-auto px-12 py-5 bg-transparent border-2 border-white text-white font-extrabold text-sm uppercase tracking-widest hover:bg-white hover:text-slate-950 transition-all rounded-sm text-center cursor-pointer"
            >
              Growth Protocols
            </button>
          </motion.div>
        </div>

        {/* Services Integrated Indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ delay: 0.5 }}
          className="mt-20 pt-10 border-t border-white/10 flex flex-wrap justify-center gap-8 md:gap-12"
        >
          {["PPC Domination", "SEO Infrastructure", "Social Systems", "Lead Gen Protocols", "ROI Tracking"].map((sector) => (
            <div key={sector} className="text-[9px] md:text-[11px] font-black tracking-[0.4em] text-white uppercase hover:text-brand transition-colors cursor-default">
              {sector}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
