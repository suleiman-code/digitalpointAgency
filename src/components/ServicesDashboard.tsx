import { useState, useEffect, useRef } from "react";
import { ArrowLeft, CheckCircle2, Zap, Layout, Globe, BarChart3, Rocket, Target, Mail, Cpu, Search, Briefcase, TrendingUp, ShieldCheck, X, Maximize2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { services } from "./AgencyServicesList";
import { cn, sanitizeHtml, stripHtml } from "../lib/utils";
import FreeAuditForm from "./FreeAuditForm";

const iconMap: { [key: string]: any } = {
  "SEO Services": Search,
  "PPC/Paid Advertising": Target,
  "Social Media Marketing": Globe,
  "Content Marketing": BarChart3,
  "Web Design & Development": Layout,
  "Email & SMS Marketing": Mail,
  "AI Services": Cpu
};

export default function ServicesDashboard({ onBack, activeServiceTitle }: { onBack: () => void, activeServiceTitle?: string | null }) {
  const [allServices, setAllServices] = useState<any[]>([]);
  const [selectedService, setSelectedService] = useState<string | null>(activeServiceTitle || null);
  const [isViewingDetail, setIsViewingDetail] = useState(!!activeServiceTitle);
  const [isFullscreenImage, setIsFullscreenImage] = useState(false);
  const scrollRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await fetch("/api/services");
        const data = await res.json();
        if (data && data.length > 0) {
          setAllServices(data);
        } else {
          setAllServices(services);
        }
      } catch (e) {
        setAllServices(services);
      }
    };
    fetchServices();
  }, []);

  const activeServiceData = allServices.find(s => s.title === (selectedService || activeServiceTitle));

  useEffect(() => {
    if (activeServiceTitle) {
      setSelectedService(activeServiceTitle);
      setIsViewingDetail(true);
      setTimeout(() => {
        scrollRefs.current[activeServiceTitle]?.scrollIntoView({
          behavior: 'smooth',
          block: 'center'
        });
      }, 100);
    }
  }, [activeServiceTitle]);

  return (
    <div className="min-h-screen bg-slate-50 pt-20 sm:pt-24 pb-12 sm:pb-16 px-4 sm:px-6">
      <AnimatePresence>
        {isViewingDetail && activeServiceData && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="fixed inset-0 z-[100] bg-white overflow-y-auto"
          >
            <button
              onClick={() => setIsViewingDetail(false)}
              className="fixed top-6 sm:top-8 left-4 sm:left-8 flex items-center gap-2 text-slate-600 hover:text-orange-500 font-bold text-[9px] sm:text-[10px] md:text-xs uppercase tracking-widest transition-colors group border-none bg-transparent cursor-pointer z-50"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <span className="hidden sm:inline">Return to Dashboard</span>
              <span className="sm:hidden">Back</span>
            </button>
            <div className="max-w-[900px] w-full mx-auto px-3 sm:px-4 md:px-6 py-8 sm:py-10 md:py-16 lg:py-20 overflow-x-hidden">

              <div className="relative mb-12 sm:mb-16 md:mb-20 max-w-3xl mx-auto px-3 sm:px-4">
                <div
                  className="w-full h-[200px] sm:h-[280px] md:h-[350px] lg:h-[400px] rounded-lg sm:rounded-xl md:rounded-2xl overflow-hidden shadow-lg md:shadow-xl bg-slate-50 border border-slate-100 cursor-zoom-in relative group"
                  onClick={() => setIsFullscreenImage(true)}
                >
                  <img
                    src={activeServiceData.image}
                    alt={activeServiceData.title}
                    width={1600}
                    height={1000}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/20 transition-all duration-500 flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <div className="bg-white/90 backdrop-blur-sm p-2.5 sm:p-3 md:p-4 rounded-full shadow-2xl">
                      <Maximize2 className="w-4 sm:w-5 md:w-6 h-4 sm:h-5 md:h-6 text-slate-900" />
                    </div>
                  </div>
                </div>

                  <div className="absolute -bottom-4 sm:-bottom-6 left-4 sm:left-8 w-10 sm:w-12 md:w-14 h-10 sm:h-12 md:h-14 bg-slate-900 text-secondary flex items-center justify-center rounded-lg sm:rounded-xl shadow-2xl z-20 border-4 border-white">
                  {(() => {
                    const Icon = iconMap[activeServiceData.title] || Rocket;
                    return <Icon className="w-5 sm:w-6 md:w-7 h-5 sm:h-6 md:h-7" />;
                  })()}
                </div>
              </div>

              {/* Fullscreen Image Lightbox */}
              <AnimatePresence>
                {isFullscreenImage && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[200] bg-slate-950/95 flex items-center justify-center p-2 sm:p-4 md:p-8 lg:p-12 cursor-zoom-out"
                    onClick={() => setIsFullscreenImage(false)}
                  >
                    <button className="absolute top-4 sm:top-6 md:top-8 right-4 sm:right-6 md:right-8 text-white/50 hover:text-white transition-colors bg-transparent border-none cursor-pointer p-2">
                      <X className="w-6 sm:w-8 md:w-10 h-6 sm:h-8 md:h-10" />
                    </button>
                    <motion.img
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.9, opacity: 0 }}
                      src={activeServiceData.image}
                      alt={activeServiceData.title}
                      className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                      referrerPolicy="no-referrer"
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Content Below */}
              <div className="w-full mx-auto overflow-x-hidden px-3 sm:px-4 md:px-6 py-6 sm:py-8 md:py-12">
                <div className="flex items-center gap-1.5 sm:gap-2 md:gap-3 text-[7px] sm:text-[8px] md:text-[9px] lg:text-[10px] font-bold text-secondary uppercase tracking-widest mb-3 sm:mb-4 md:mb-6 flex-wrap">
                  <span>{activeServiceData.category}</span>
                </div>

                <h1 className="text-lg sm:text-xl md:text-2xl lg:text-4xl font-extrabold text-slate-900 mb-4 sm:mb-6 md:mb-8 leading-tight text-balance">
                  {activeServiceData.title}
                </h1>

                <div className="prose prose-slate w-full overflow-x-hidden">
                  <div 
                    className="text-[10px] sm:text-[11px] md:text-[12px] lg:text-[15px] text-black font-bold mb-4 sm:mb-6 md:mb-8 border-l-3 sm:border-l-4 border-secondary pl-2.5 sm:pl-4 md:pl-6 hyphenate w-full"
                    style={{ wordBreak: 'normal', overflowWrap: 'anywhere', maxWidth: '100%', lineHeight: '1.8' }}
                    dangerouslySetInnerHTML={{ __html: sanitizeHtml(activeServiceData.excerpt || activeServiceData.content || activeServiceData.desc || "") }}
                  />
                  <div 
                    className="text-[9px] sm:text-[10px] md:text-[11px] lg:text-[14px] text-slate-700 font-normal hyphenate w-full space-y-3 sm:space-y-4 md:space-y-5"
                    style={{ wordBreak: 'normal', overflowWrap: 'anywhere', maxWidth: '100%', lineHeight: '1.8' }}
                    dangerouslySetInnerHTML={{ __html: sanitizeHtml(activeServiceData.desc || activeServiceData.content || "") }}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6 mb-16 sm:mb-20 md:mb-24 mt-8 sm:mt-10 md:mt-12">
                  {[
                    { label: "Precision Target", val: 99.8, suffix: "%", icon: Target },
                    { label: "Active Revenue", val: 340, prefix: "+", suffix: "%", icon: TrendingUp },
                    { label: "System Uptime", val: "24/7", icon: Zap, pulse: true },
                    { label: "Protocol Security", val: "Tier 1", icon: ShieldCheck }
                  ].map((stat, i) => (
                    <div key={i} className="p-4 sm:p-5 md:p-6 bg-slate-50 border border-slate-100 rounded-lg sm:rounded-xl group/stat overflow-hidden relative">
                      <stat.icon className="w-4 sm:w-5 h-4 sm:h-5 text-[#e84e1b] mb-2 sm:mb-3" />
                      <div className="text-[8px] sm:text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{ stat.label}</div>
                      <div className="text-lg sm:text-xl md:text-2xl font-black text-slate-900 uppercase tracking-tighter flex items-baseline">
                        {typeof stat.val === 'number' ? (
                          <RealtimeCounter value={stat.val} prefix={stat.prefix} suffix={stat.suffix} />
                        ) : (
                          <span>{stat.val}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!isViewingDetail && (
        <button
          onClick={onBack}
          className="fixed top-32 left-8 flex items-center gap-2 text-slate-600 hover:text-orange-500 font-bold text-xs uppercase tracking-widest transition-colors group border-none bg-transparent cursor-pointer z-[150]"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Digital Point Home
        </button>
      )}

      <div className="max-w-[1400px] mx-auto overflow-x-hidden">
        <div className="flex flex-col items-center justify-center gap-6 mb-16">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter">
              Services <span className="text-secondary">Dashboard.</span>
            </h1>
            <p className="text-black font-bold mt-4 max-w-2xl">
              High-precision performance architecture. Select any protocol to
              view detailed technical specifications and scaling logic.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="px-5 py-3 bg-white border border-slate-200 rounded-sm shadow-sm flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest">Growth Engine Online</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6 lg:gap-8 lg:gap-10">
          {allServices.map((service, idx) => {
            const Icon = iconMap[service.title] || Rocket;
            const isHighlighted = selectedService === service.title;

            return (
              <motion.div
                key={idx}
                ref={(el) => (scrollRefs.current[service.title] = el)}
                initial={{ opacity: 0, y: 20 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: isHighlighted ? 1.02 : 1,
                }}
                transition={{ delay: idx * 0.05 }}
                onClick={() => {
                  setSelectedService(service.title);
                  setIsViewingDetail(true);
                }}
                className={cn(
                  "bg-white border rounded-sm overflow-hidden shadow-sm hover:shadow-lg transition-all duration-500 group flex flex-col cursor-pointer",
                  isHighlighted ? "ring-2 ring-brand ring-offset-2 border-brand" : "border-slate-200"
                )}
              >
                <div className="aspect-[16/10] overflow-hidden relative border-b border-slate-100">
                  <img
                    src={service.image}
                    alt={service.title}
                    width={1600}
                    height={1000}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-transparent transition-colors duration-500" />
                  {isHighlighted && (
                    <div className="absolute top-2 sm:top-3 right-2 sm:right-3 bg-brand text-white px-2 sm:px-2.5 py-1 rounded-full text-[8px] sm:text-[9px] font-black uppercase tracking-widest shadow-xl">
                      Focused Protocol
                    </div>
                  )}
                </div>

                <div className="p-3 sm:p-4 border-b border-slate-100 flex justify-between items-start sm:items-center bg-slate-50/50 gap-2">
                  <div className="flex items-start sm:items-center gap-2 sm:gap-3 flex-1 min-w-0">
                    <div className={cn(
                      "w-8 sm:w-10 h-8 sm:h-10 bg-white border rounded-sm flex items-center justify-center shadow-sm transition-colors flex-shrink-0",
                      isHighlighted ? "border-brand text-brand" : "border-slate-200 text-slate-400 group-hover:text-brand"
                    )}>
                      <Icon className="w-4 sm:w-5 h-4 sm:h-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-[12px] sm:text-[13px] md:text-[14px] lg:text-[15px] font-black text-slate-900 tracking-tight leading-tight line-clamp-1">{service.title}</h3>
                      <div className="text-[7px] sm:text-[8px] font-black text-secondary uppercase tracking-widest mt-0.5 sm:mt-1">{service.category}</div>
                    </div>
                  </div>
                </div>
                <div className="p-3 sm:p-4 flex-grow">
                  <div
                    className="text-[9px] sm:text-[10px] md:text-[11px] lg:text-[12px] text-slate-600 font-normal leading-4 sm:leading-5 mb-3 sm:mb-4 hyphenate no-word-cut whitespace-normal line-clamp-2"
                  >
                      {stripHtml(service.desc)}
                    </div>
                </div>
                <div className="p-3 sm:p-4 bg-slate-50/80 border-t border-slate-100">
                  <button className={cn(
                    "w-full py-2 sm:py-2.5 text-[8px] sm:text-[9px] font-black uppercase tracking-[0.15em] sm:tracking-[0.2em] transition-all rounded-sm",
                    isHighlighted ? "bg-brand text-white hover:bg-brand" : "bg-white border border-slate-200 text-slate-900 hover:bg-brand hover:text-white hover:border-brand"
                  )}>
                    {isHighlighted ? "Finalize Strategy" : `View ${service.title.split(' ')[0]} Specs`}
                  </button>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>

      <FreeAuditForm />
    </div>
  );
}

function RealtimeCounter({ value, prefix = "", suffix = "" }: { value: number, prefix?: string, suffix?: string }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    const duration = 2000;
    const stepTime = 20;
    const steps = duration / stepTime;
    const increment = end / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setDisplayValue(end);
        clearInterval(timer);
      } else {
        setDisplayValue(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [value]);

  useEffect(() => {
    const interval = setInterval(() => {
      const fluctuation = (Math.random() - 0.5) * 0.2;
      setDisplayValue(prev => {
        const newValue = prev + fluctuation;
        if (Math.abs(newValue - value) > 2) return value;
        return newValue;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, [value]);

  return (
    <span>
      {prefix}{displayValue.toLocaleString(undefined, { minimumFractionDigits: displayValue % 1 === 0 ? 0 : 1, maximumFractionDigits: 1 })}{suffix}
    </span>
  );
}
