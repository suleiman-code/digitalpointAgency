import { useState, useEffect, useRef } from "react";
import { ArrowLeft, CheckCircle2, Zap, Layout, Globe, BarChart3, Rocket, Target, Mail, Cpu, Search, Briefcase, TrendingUp, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { services } from "./AgencyServicesList";
import { cn } from "../lib/utils";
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
  const [isViewingDetail, setIsViewingDetail] = useState(false);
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
      // Wait for layout and scroll into view
      setTimeout(() => {
        scrollRefs.current[activeServiceTitle]?.scrollIntoView({
          behavior: 'smooth',
          block: 'center'
        });
      }, 100);
    }
  }, [activeServiceTitle]);

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-16 px-6">
      {/* Protocol Intelligence Overlay */}
      <AnimatePresence>
        {isViewingDetail && activeServiceData && (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            className="fixed inset-0 z-[100] bg-white overflow-y-auto"
          >
            <div className="max-w-[1400px] mx-auto px-6 py-20 flex flex-col lg:flex-row gap-20">
              <div className="lg:w-1/2">
                <button
                  onClick={() => setIsViewingDetail(false)}
                  className="flex items-center gap-2 text-slate-500 hover:text-brand font-bold text-xs uppercase tracking-widest mb-12 transition-colors group border-none bg-transparent cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                  Return to Dashboard
                </button>

                <div className="w-20 h-20 bg-slate-900 text-brand flex items-center justify-center rounded-sm mb-12 shadow-2xl">
                  {(() => {
                    const Icon = iconMap[activeServiceData.title] || Rocket;
                    return <Icon className="w-10 h-10" />;
                  })()}
                </div>

                <div className="text-brand text-[12px] font-black uppercase tracking-[0.3em] mb-4">Module Specifications</div>
                <h1 className="text-4xl md:text-7xl font-black text-slate-900 tracking-tighter mb-8 leading-tight">
                  {activeServiceData.title} <span className="text-brand">Protocol.</span>
                </h1>

                <p className="text-xl text-black font-bold leading-relaxed mb-12 max-w-xl">
                  {activeServiceData.desc}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-16">
                  {[
                    { label: "Precision Target", val: 99.8, suffix: "%", icon: Target },
                    { label: "Active Revenue", val: 340, prefix: "+", suffix: "%", icon: TrendingUp },
                    { label: "System Uptime", val: "24/7", icon: Zap, pulse: true },
                    { label: "Protocol Security", val: "Tier 1", icon: ShieldCheck }
                  ].map((stat, i) => (
                    <div key={i} className="p-8 bg-slate-50 border border-slate-100 rounded-sm group/stat overflow-hidden relative">
                      <stat.icon className={`w-6 h-6 text-brand mb-4 ${stat.pulse ? 'animate-pulse' : ''}`} />
                      <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{stat.label}</div>
                      <div className="text-3xl font-black text-slate-900 uppercase tracking-tighter flex items-baseline">
                        {typeof stat.val === 'number' ? (
                          <RealtimeCounter value={stat.val} prefix={stat.prefix} suffix={stat.suffix} />
                        ) : (
                          <span>{stat.val}</span>
                        )}
                      </div>
                      {stat.pulse && (
                        <div className="absolute top-0 right-0 p-4">
                          <div className="flex gap-1">
                            <div className="w-1 h-3 bg-brand/20 rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                            <div className="w-1 h-4 bg-brand/40 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                            <div className="w-1 h-2 bg-brand/10 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>


              </div>

              <div className="lg:w-1/2 space-y-12">
                <div className="aspect-[4/5] rounded-sm overflow-hidden shadow-2xl">
                  <img
                    src={activeServiceData.image}
                    alt={activeServiceData.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="p-12 bg-slate-900 text-white rounded-sm relative overflow-hidden">
                  <div className="relative z-10">
                    <h3 className="text-2xl font-black tracking-tight mb-6 flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-brand animate-ping" />
                      Live Technical Status
                    </h3>
                    <div className="space-y-6">
                      {[
                        "Algorithmic Content Engineering Active",
                        "Data-Driven Distribution Multipliers",
                        "Real-time ROI Response Systems",
                        "Automated Scaling Infrastructure"
                      ].map((log, i) => (
                        <div key={i} className="flex items-center gap-4 text-xs font-bold text-slate-400 uppercase tracking-widest">
                          <CheckCircle2 className="w-5 h-5 text-brand" />
                          {log}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="absolute top-0 right-0 w-64 h-64 bg-brand/10 blur-[100px] -mr-32 -mt-32" />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-slate-500 hover:text-brand font-bold text-xs uppercase tracking-widest mb-6 transition-colors group border-none bg-transparent cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              Digital Point Home
            </button>
            <h1 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter">
              Services <span className="text-brand">Dashboard.</span>
            </h1>
            <p className="text-black font-bold mt-4 max-w-xl">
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

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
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
                  "bg-white border rounded-sm overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 group flex flex-col cursor-pointer",
                  isHighlighted ? "ring-2 ring-brand ring-offset-2 border-brand" : "border-slate-200"
                )}
              >
                {/* Synced Service Image */}
                <div className="aspect-[21/9] overflow-hidden relative border-b border-slate-100">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-transparent transition-colors duration-500" />
                  {isHighlighted && (
                    <div className="absolute top-4 right-4 bg-brand text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-xl">
                      Focused Protocol
                    </div>
                  )}
                </div>

                <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "w-12 h-12 bg-white border rounded-sm flex items-center justify-center shadow-sm transition-colors",
                      isHighlighted ? "border-brand text-brand" : "border-slate-200 text-slate-400 group-hover:text-brand"
                    )}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-black text-slate-900 tracking-tight">{service.title}</h3>
                      <div className="text-[8px] font-black text-brand uppercase tracking-widest mt-1">{service.category}</div>
                    </div>
                  </div>
                </div>
                <div className="p-8 flex-grow">
                  <p className="text-sm text-black font-bold leading-relaxed mb-6">
                    {service.desc}
                  </p>
                  <div className="space-y-4">
                    {["Protocol Verified", "Active Scaling", "High ROI Optimized"].map((status, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <CheckCircle2 className={cn("w-4 h-4", isHighlighted ? "text-brand" : "text-emerald-500")} />
                        <span className="text-[10px] font-black text-slate-800 uppercase tracking-wider">{status}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="p-6 bg-slate-50/80 border-t border-slate-100">
                  <button className={cn(
                    "w-full py-4 text-[10px] font-black uppercase tracking-[0.2em] transition-all rounded-sm",
                    isHighlighted ? "bg-brand text-white" : "bg-white border border-slate-200 text-slate-900 hover:bg-brand hover:text-white hover:border-brand"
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

  // Minor fluctuations to make it feel "realtime"
  useEffect(() => {
    const interval = setInterval(() => {
      const fluctuation = (Math.random() - 0.5) * 0.2;
      setDisplayValue(prev => {
        const newValue = prev + fluctuation;
        // Keep it close to the target value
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
