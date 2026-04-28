import { useState, useEffect } from "react";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { cn, sanitizeHtml } from "../lib/utils";

export const services = [
  {
    title: "SEO Services",
    desc: "Data-driven organic growth strategies that dominate search rankings and capture high-intent traffic.",
    image: "https://images.unsplash.com/photo-1571721795195-a2ca2d3370a9?auto=format&fit=crop&q=80&w=800",
    category: "Search Engine"
  },
  {
    title: "PPC/Paid Advertising",
    desc: "Precision-engineered ad campaigns that maximize conversion velocity and minimize acquisition costs.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
    category: "Paid Growth"
  },
  {
    title: "Social Media Marketing",
    desc: "Algorithmic distribution of high-impact creative that builds massive brand equity and engagement.",
    image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=800",
    category: "Social Logic"
  }
];

export default function AgencyServicesList({ onServiceClick }: { onServiceClick?: (title: string) => void }) {
  const [allServices, setAllServices] = useState<any[]>([]);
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
    <div className="py-20 bg-[#f8fafc]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allServices.slice(0, visibleCount).map((service, idx) => {
            const isActive = activeTitle === service.title;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                onClick={() => {
                  setActiveTitle(service.title);
                  onServiceClick?.(service.title);
                }}
                className={cn(
                  "rounded-[2rem] overflow-hidden shadow-[0_10px_30px_-15px_rgba(0,0,0,0.1)] transition-all duration-500 flex flex-col h-full border cursor-pointer group bg-white",
                  isActive 
                    ? "ring-2 ring-[#e84e1b] ring-offset-4 border-[#e84e1b] shadow-xl" 
                    : "border-slate-100 hover:border-[#e84e1b]/50 hover:shadow-lg"
                )}
              >
                {/* Image with Category Badge */}
                <div className="aspect-[4/3] overflow-hidden relative">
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

                <div className="p-8 flex flex-col flex-grow">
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
                    className="text-[12px] text-slate-500 leading-relaxed mb-8 font-medium line-clamp-2"
                    dangerouslySetInnerHTML={{ __html: sanitizeHtml(service.desc) }}
                  />

                  <div className="mt-auto pt-6 border-t border-slate-50 flex items-center justify-between">
                    <span className="text-[14px] font-black text-slate-900">Contact Us</span>
                    <div 
                      className={cn(
                        "px-6 py-2.5 font-black text-[12px] rounded-xl transition-all flex items-center gap-2",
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
