import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { CheckCircle2, ChevronDown } from "lucide-react";

export const services = [
  {
    title: "SEO Services",
    desc: "Dominating search rankings with technical architecture and high-authority link engineering.",
    image: "https://images.unsplash.com/photo-1571721795195-a2ca2d3370a9?auto=format&fit=crop&q=80&w=800",
    category: "Organic Growth"
  },
  {
    title: "PPC/Paid Advertising",
    desc: "High-precision Google and Meta ad systems designed for maximum ROAS and market capture.",
    image: "https://images.unsplash.com/photo-1533750349088-cd871a92f312?auto=format&fit=crop&q=80&w=800",
    category: "Paid Performance"
  },
  {
    title: "Social Media Marketing",
    desc: "Building a cult-like following with vibrant content funnels and multi-channel engagement.",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=400",
    category: "Brand Awareness"
  },
  {
    title: "Content Marketing",
    desc: "Authority-driven content strategies that turn traffic into loyal enterprise partners.",
    image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=800",
    category: "Strategic Assets"
  },
  {
    title: "Web Design & Development",
    desc: "Conversion-optimized technical architecture that scales with your traffic demands.",
    image: "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&q=80&w=800",
    category: "Architecture"
  },
  {
    title: "Email & SMS Marketing",
    desc: "Automated retention systems that maximize LTV through behavioral-triggered messaging.",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800",
    category: "Retention Logic"
  },
  {
    title: "AI Services",
    desc: "Custom AI integrations that automate repetitive operations and drive smart intelligence.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
    category: "Future Tech"
  }
];

export default function AgencyServicesList({ onServiceClick }: { onServiceClick?: (title: string) => void }) {
  const [allServices, setAllServices] = useState<any[]>([]);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await fetch("/api/services");
        const data = await res.json();
        if (data && data.length > 0) {
          setAllServices(data);
        } else {
          setAllServices(services); // Fallback to static
        }
      } catch (e) {
        setAllServices(services);
      }
    };
    fetchServices();
  }, []);

  const visibleServices = showAll ? allServices : allServices.slice(0, 6);

  return (
    <section id="services" className="py-12 md:py-20 lg:py-24 bg-slate-50 relative overflow-hidden">
      <div className="container px-4 sm:px-6 mx-auto">
        <div className="max-w-4xl mx-auto text-center mb-12 md:mb-20 lg:mb-24">
          <div className="text-secondary text-[10px] sm:text-[12px] font-black uppercase tracking-[0.3em] mb-3 sm:mb-4">Core Capabilities</div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[56px] font-black text-slate-900 tracking-tighter leading-tight mb-4 sm:mb-6 lg:mb-8">
            Expert Performance <span className="text-brand">Specialization.</span>
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-black font-bold max-w-2xl mx-auto px-2">
            A comprehensive suite of growth systems designed to capture, convert,
            and scale your market share.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-12">
          {visibleServices.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: (idx % 3) * 0.1 }}
              viewport={{ once: true }}
              onClick={() => onServiceClick?.(service.title)}
              className="bg-white rounded-sm overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 group cursor-pointer"
            >
              <div className="aspect-[16/10] overflow-hidden relative">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-transparent transition-colors duration-500" />
              </div>
              <div className="p-6 sm:p-8 lg:p-10">
                <h3 className="text-base sm:text-lg lg:text-xl font-black text-slate-900 mb-3 sm:mb-4 flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${idx % 2 === 0 ? "bg-brand" : "bg-secondary"}`} />
                  {service.title}
                </h3>
                <p className="text-xs sm:text-sm text-black font-bold leading-relaxed mb-4 sm:mb-6 lg:mb-8">
                  {service.desc}
                </p>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    onServiceClick?.(service.title);
                  }}
                  className="text-[10px] font-black uppercase tracking-widest text-brand hover:tracking-[0.1em] transition-all flex items-center gap-2 group/btn cursor-pointer bg-transparent border-none"
                >
                  Learn Strategy
                  <CheckCircle2 className="w-4 h-4 opacity-0 group-hover/btn:opacity-100 transition-opacity" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 sm:mt-12 lg:mt-16 flex flex-col items-center">
          {!showAll && services.length > 6 && (
            <button
              onClick={() => setShowAll(true)}
              className="flex items-center gap-3 px-8 sm:px-10 lg:px-12 py-4 sm:py-5 bg-white border-2 border-slate-900 text-slate-900 font-black text-xs sm:text-sm uppercase tracking-widest hover:bg-slate-900 hover:text-white transition-all group"
            >
              View More Services
              <ChevronDown className="w-4 sm:w-5 h-4 sm:h-5 group-hover:translate-y-1 transition-transform" />
            </button>
          )}

          {showAll && (
            <div className="w-full mt-12 sm:mt-16 lg:mt-20 lg:col-span-3 bg-slate-900 p-6 sm:p-8 lg:p-12 text-white rounded-sm flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8 lg:gap-10">
              <div>
                <h3 className="text-2xl font-black tracking-tighter mb-2">Need a Custom Protocol?</h3>
                <p className="text-slate-400 font-bold text-sm">We engineer bespoke performance systems for unique enterprise demands.</p>
              </div>
              <a 
                href="#contact" 
                className="px-10 py-5 bg-brand text-white font-black text-sm uppercase tracking-widest hover:bg-white hover:text-brand transition-all"
              >
                Quick Integration
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
