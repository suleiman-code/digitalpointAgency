import { useState, useEffect } from "react";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { cn, sanitizeHtml, stripHtml, safeImageSrc, FALLBACK_SERVICE_IMAGE } from "../lib/utils";

export const services = [
  {
    title: "SEO Services",
    desc: "Data-driven organic growth strategies that dominate search rankings and capture high-intent traffic.",
    image: "/SEO.png",
    category: "Search Engine"
  },

  {
    title: "Social Media",
    desc: "Algorithmic distribution of high-impact creative that builds massive brand equity and engagement.",
    image: "/social.png",
    category: "Social Logic"
  },
  {
    title: "Paid Advertisement",
    desc: "High-precision ad systems designed for maximum ROAS and market capture across all platforms.",
    image: "/paid.png",
    category: "Paid Performance"
  },
  {
    title: "Email Marketing",
    desc: "Advanced email automation and sequence engineering designed to capture high-intent leads.",
    image: "/Email.png",
    category: "Direct Response"
  }
];

const getServiceKey = (service: any) => String(service?.id ?? service?.title ?? "");

export default function AgencyServicesList({ onServiceClick }: { onServiceClick?: (serviceKey: string) => void }) {
  const [allServices, setAllServices] = useState<any[]>(services);
  const [visibleCount, setVisibleCount] = useState(3); 
  const [activeServiceKey, setActiveServiceKey] = useState<string | null>(null);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await fetch("/api/services");
        const data = await res.json();
        if (data && data.length > 0) {
          const sorted = [...data].sort((a, b) => {
            if (a.is_pinned && !b.is_pinned) return -1;
            if (!a.is_pinned && b.is_pinned) return 1;
            return 0;
          });
          setAllServices(sorted);
        } else {
          setAllServices(services);
        }
      } catch (e) {
        setAllServices(services);
      }
    };
    fetchServices();
  }, []);

  return (
    <div className="py-12 sm:py-16 md:py-24 bg-[#f8fafc]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Section Heading */}
        <div className="text-center mb-12 sm:mb-16 md:mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-[9px] sm:text-[10px] font-black text-secondary uppercase tracking-[0.3em] sm:tracking-[0.4em] mb-3 sm:mb-4 block"
          >
            Growth Protocols
          </motion.span>
          <h2 className="text-2xl sm:text-4xl md:text-6xl font-black text-slate-900 uppercase tracking-tighter leading-none">
            Our Core <span className="text-secondary">Specializations.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {allServices.slice(0, visibleCount).map((service, idx) => {
            const serviceKey = getServiceKey(service);
            const isActive = activeServiceKey === serviceKey;
            return (
              <motion.div
                key={serviceKey || idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => {
                  setActiveServiceKey(serviceKey);
                  onServiceClick?.(serviceKey);
                }}
                className={cn(
                  "rounded-[2rem] overflow-hidden shadow-[0_10px_30px_-15px_rgba(0,0,0,0.1)] transition-all duration-500 flex flex-col h-full border cursor-pointer group bg-white",
                  isActive 
                    ? "ring-2 ring-[#e84e1b] ring-offset-2 sm:ring-offset-4 border-[#e84e1b] shadow-xl" 
                    : "border-slate-100 hover:border-[#e84e1b]/50 hover:shadow-lg"
                )}
              >
                {/* Image with Category Badge */}
                <div 
                  className="aspect-[16/9] overflow-hidden relative border-b border-slate-100"
                >
                  <img 
                    src={safeImageSrc(service.image, FALLBACK_SERVICE_IMAGE)} 
                    alt={service.title} 
                    width={1600}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full text-[10px] font-bold text-slate-700 uppercase tracking-widest border border-slate-100">
                    {service.category || "Marketing"}
                  </div>
                </div>

                <div className="p-3 sm:p-4 md:p-5 flex flex-col flex-grow">
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="text-[9px] sm:text-[10px] md:text-[11px] font-black text-secondary uppercase tracking-widest mb-3 sm:mb-4"
                  >
                    {service.category || "Marketing"}
                  </motion.div>

                  <h3 className={cn(
                    "text-[13px] sm:text-[14px] md:text-[15px] font-black mb-2 sm:mb-2.5 line-clamp-2 transition-colors leading-tight",
                    isActive ? "text-[#e84e1b]" : "text-slate-900 group-hover:text-[#e84e1b]"
                  )}>
                    {service.title}
                  </h3>

                  <div 
                    className="text-[10px] sm:text-[11px] md:text-[12px] text-slate-500 leading-5 mb-3 sm:mb-4 font-normal hyphenate no-word-cut whitespace-normal line-clamp-2"
                  >
                    {stripHtml(service.desc)}
                  </div>

                  <div className="mt-auto pt-3 sm:pt-4 border-t border-slate-50 flex items-center justify-between">
                    <span className="text-[11px] sm:text-[12px] font-black text-slate-900 flex items-center gap-2">
                      <CheckCircle2 className="w-3 sm:w-3.5 h-3 sm:h-3.5 text-slate-400" />
                      {service.category}
                    </span>
                    <div 
                      className={cn(
                        "px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 font-black text-[9px] sm:text-[10px] rounded-xl transition-all flex items-center gap-2",
                        isActive ? "bg-[#e84e1b] text-white" : "bg-blue-50 text-secondary group-hover:bg-[#e84e1b] group-hover:text-white"
                      )}
                    >
                      {isActive ? "Focused" : `View ${service.title.split(' ')[0]}`}
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {visibleCount < allServices.length && (
          <div className="mt-16 text-center">
            <button 
              onClick={() => setVisibleCount(prev => prev + 3)}
              className="px-8 py-4 bg-white border-2 border-slate-100 text-slate-900 font-black text-[12px] uppercase tracking-widest rounded-xl hover:border-[#e84e1b] hover:text-[#e84e1b] transition-all cursor-pointer shadow-sm"
            >
              Load More Protocols
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
