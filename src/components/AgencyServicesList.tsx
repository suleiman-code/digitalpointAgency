import { useState, useEffect } from "react";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { cn, sanitizeHtml } from "../lib/utils";

export const services = [
  {
    title: "SEO Services",
    desc: "Data-driven organic growth strategies that dominate search rankings and capture high-intent traffic.",
    image: "/SEO.png",
    category: "Search Engine"
  },
  {
    title: "Web Solutions",
    desc: "Precision-engineered digital platforms and high-performance architecture designed for massive scale.",
    image: "/web.png",
    category: "Technical Growth"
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

export default function AgencyServicesList({ onServiceClick }: { onServiceClick?: (title: string) => void }) {
  const [allServices, setAllServices] = useState<any[]>(services);
  const [visibleCount, setVisibleCount] = useState(6); 
  const [activeTitle, setActiveTitle] = useState<string | null>(null);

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
    <div className="py-24 bg-[#f8fafc]">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Heading */}
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-[10px] font-black text-secondary uppercase tracking-[0.4em] mb-4 block"
          >
            Growth Protocols
          </motion.span>
          <h2 className="text-4xl md:text-6xl font-black text-slate-900 uppercase tracking-tighter leading-none">
            Our Core <span className="text-secondary">Specializations.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allServices.slice(0, visibleCount).map((service, idx) => {
            const isActive = activeTitle === service.title;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => {
                  setActiveTitle(service.title);
                  onServiceClick?.(service.title);
                }}
                className={cn(
                  "rounded-[2.5rem] overflow-hidden shadow-[0_10px_40px_-15px_rgba(0,0,0,0.08)] transition-all duration-700 flex flex-col h-full border cursor-pointer group bg-white",
                  isActive 
                    ? "ring-2 ring-[#e84e1b] ring-offset-4 border-[#e84e1b] shadow-2xl" 
                    : "border-slate-100 hover:border-[#e84e1b]/50 hover:shadow-xl"
                )}
              >
                {/* Image with Category Badge */}
                <div 
                  className="aspect-[4/3] overflow-hidden relative"
                  style={{
                    WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 25%)',
                    maskImage: 'linear-gradient(to right, transparent 0%, black 25%)'
                  }}
                >
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full text-[10px] font-bold text-slate-700 uppercase tracking-widest border border-slate-100">
                    {service.category || "Marketing"}
                  </div>
                </div>

                <div className="p-5 md:p-8 flex flex-col flex-grow">
                  <div className="text-[11px] font-black text-secondary uppercase tracking-widest mb-4">
                    {service.category || "Professional Service"}
                  </div>

                  <h3 className={cn(
                    "text-xl font-black mb-4 line-clamp-1 transition-colors",
                    isActive ? "text-[#e84e1b]" : "text-slate-900 group-hover:text-[#e84e1b]"
                  )}>
                    {service.title}
                  </h3>

                  <div 
                    className="text-[14px] text-slate-500 leading-relaxed mb-8 font-medium line-clamp-2"
                    style={{ wordBreak: 'normal', overflowWrap: 'break-word' }}
                    dangerouslySetInnerHTML={{ __html: sanitizeHtml(service.desc) }}
                  />

                  <div className="mt-auto pt-6 border-t border-slate-50 flex items-center justify-between">
                    <span className="text-[14px] font-black text-slate-900">Contact Us</span>
                    <div 
                      className={cn(
                        "px-4 md:px-6 py-2.5 font-black text-[11px] md:text-[12px] rounded-xl transition-all flex items-center gap-2",
                        isActive ? "bg-[#e84e1b] text-white" : "bg-blue-50 text-secondary group-hover:bg-[#e84e1b] group-hover:text-white"
                      )}
                    >
                      Details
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
