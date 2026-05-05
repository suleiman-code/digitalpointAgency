import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

const slides = [
  {
    titlePart1: "Digital Point",
    titleHighlight: "SEO Infrastructure",
    titlePart2: "Solutions: Dominating Search Results",
    desc: "We overcome challenges and deliver innovation to serve clients and communities with advanced SEO & Digital capabilities.",
    image: "/SEO.png",
    accent: "#e84e1b"
  },
  {
    titlePart1: "Algorithmic",
    titleHighlight: "Social Media",
    titlePart2: "Protocols: Building Brand Equity",
    desc: "Strategic distribution of high-impact creative designed to maximize engagement and long-term brand authority.",
    image: "/social.png",
    accent: "#e84e1b"
  },
  {
    titlePart1: "High Precision",
    titleHighlight: "Paid Advertising",
    titlePart2: "Logic: Maximizing Market Capture",
    desc: "Precision-engineered ad campaigns that maximize conversion velocity and minimize customer acquisition costs.",
    image: "/paid.png",
    accent: "#4bc2d3"
  },
  {
    titlePart1: "Precision",
    titleHighlight: "Email Systems",
    titlePart2: "Logic: Maximizing Marketing ROI",
    desc: "Advanced email automation and sequence engineering designed to capture high-intent leads and drive conversions.",
    image: "/Email.png",
    accent: "#e84e1b"
  },
  {
    titlePart1: "Scalable",
    titleHighlight: "Web Architecture",
    titlePart2: "Systems: Engineering Modern Growth",
    desc: "Delivering high-performance digital platforms that power global brands with advanced technical architecture.",
    image: "/web.png",
    accent: "#4bc2d3"
  }
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative pt-20 pb-8 sm:pt-24 sm:pb-10 md:pt-32 md:pb-24 overflow-hidden bg-white min-h-screen sm:min-h-[75vh] flex items-center">
      {/* Background Subtle Gradient */}
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-50 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-50 rounded-full blur-[100px]" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 max-w-[1280px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-4 items-start">
          
          {/* Left Content */}
          <div className="max-w-xl order-2 lg:order-1 relative min-h-[300px] sm:min-h-[350px] flex items-center">
            <AnimatePresence initial={false}>
              <motion.div
                key={current}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50, position: "absolute" }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                className="w-full"
              >
                <h1 className="text-xl sm:text-2xl md:text-4xl lg:text-[2.85rem] font-black leading-[1.15] tracking-tighter text-[#1e293b] mb-4 sm:mb-6">
                  {slides[current].titlePart1}{" "}
                  <span className="text-secondary">{slides[current].titleHighlight}</span>{" "}
                  {slides[current].titlePart2}
                </h1>

                <p className="text-[14px] md:text-[15px] text-slate-500 mb-8 font-medium leading-relaxed max-w-lg">
                  {slides[current].desc}
                </p>

                <div className="flex flex-col items-start gap-6">
                  <button
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                    className="px-8 py-3.5 bg-secondary text-white font-black text-xs rounded-lg shadow-lg hover:bg-brand transition-all duration-300 border-none cursor-pointer"
                  >
                    Let's Talk
                  </button>
                  
                  {/* Indicators below button */}
                  <div className="flex items-center gap-2">
                    {slides.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setCurrent(i)}
                        className={`transition-all duration-500 rounded-full ${
                          current === i ? "w-8 h-2 bg-secondary" : "w-2 h-2 bg-slate-200"
                        }`}
                        aria-label={`Go to slide ${i + 1}`}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Image with Feathered Edges */}
          <div className="relative order-1 lg:order-2 flex justify-start lg:-ml-12 min-h-[300px] md:min-h-[400px] items-center">
            <AnimatePresence initial={false}>
              <motion.div
                key={current}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50, position: "absolute" }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                className="z-10 w-full max-w-[550px]"
              >
                <div 
                  className="relative overflow-hidden aspect-[4/3] flex items-center justify-center"
                  style={{
                    WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 10%)',
                    maskImage: 'linear-gradient(to right, transparent 0%, black 10%)'
                  }}
                >
                  <img
                    src={slides[current].image}
                    alt={`${slides[current].titleHighlight} - ${slides[current].titlePart1} ${slides[current].titlePart2}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Subtle Glow behind feathered image */}
                <div className="absolute inset-0 bg-blue-400/5 blur-[80px] -z-10 rounded-full" />
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
