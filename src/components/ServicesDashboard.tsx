import { useState, useEffect, useRef, useMemo } from "react";
import { ArrowLeft, CheckCircle2, Zap, Layout, Globe, BarChart3, Rocket, Target, Mail, Cpu, Search, Briefcase, TrendingUp, ShieldCheck, X, Maximize2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { services } from "./AgencyServicesList";
import { cn, sanitizeHtml, stripHtml, getRichContentParts, safeImageSrc, FALLBACK_SERVICE_IMAGE } from "../lib/utils";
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

const getServiceKey = (service: any) => String(service?.id ?? service?.title ?? "");

export default function ServicesDashboard({ onBack, activeServiceKey }: { onBack: () => void, activeServiceKey?: string | null }) {
  const [allServices, setAllServices] = useState<any[]>([]);
  const [selectedServiceKey, setSelectedServiceKey] = useState<string | null>(activeServiceKey || null);
  const [isViewingDetail, setIsViewingDetail] = useState(!!activeServiceKey);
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

  const selectedKey = selectedServiceKey || activeServiceKey;
  const activeServiceData = allServices.find(
    (service) => getServiceKey(service) === selectedKey || service.title === selectedKey
  );

  const serviceContentParts = useMemo(
    () =>
      activeServiceData
        ? getRichContentParts(activeServiceData)
        : { showExcerpt: false, excerptHtml: "", mainHtml: "" },
    [activeServiceData]
  );

  useEffect(() => {
    if (activeServiceKey) {
      setSelectedServiceKey(activeServiceKey);
      setIsViewingDetail(true);
      setTimeout(() => {
        scrollRefs.current[activeServiceKey]?.scrollIntoView({
          behavior: 'smooth',
          block: 'center'
        });
      }, 100);
    }
  }, [activeServiceKey]);

  return (
    <div className="site-pt-nav min-h-screen min-w-0 w-full overflow-x-hidden bg-slate-50 px-4 pb-12 sm:px-6 sm:pb-16">
      <AnimatePresence>
        {isViewingDetail && activeServiceData && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="fixed inset-0 z-[100] min-w-0 overflow-x-hidden overflow-y-auto overscroll-y-contain bg-white"
          >
            <button
              type="button"
              onClick={() => setIsViewingDetail(false)}
              className="group fixed left-4 top-[calc(var(--site-nav-height)+0.5rem)] z-[160] flex cursor-pointer items-center gap-2 rounded-full border border-slate-200/90 bg-white/95 px-3 py-2 text-[9px] font-bold uppercase tracking-widest text-slate-600 shadow-sm backdrop-blur-sm transition-colors hover:text-brand sm:left-8 sm:top-[calc(var(--site-nav-height)+0.75rem)] sm:text-[10px] md:text-xs"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <span className="hidden sm:inline">Return to Dashboard</span>
              <span className="sm:hidden">Back</span>
            </button>
            <div className="mx-auto w-full min-w-0 max-w-[min(100%,52rem)] box-border px-5 py-24 sm:px-6 sm:py-10 md:px-8 md:py-16 lg:py-20">

              <div className="relative mx-auto mb-10 max-w-full min-w-0 sm:mb-14 md:mb-20">
                <div
                  className="w-full h-[200px] sm:h-[280px] md:h-[350px] lg:h-[400px] rounded-lg sm:rounded-xl md:rounded-2xl overflow-hidden shadow-lg md:shadow-xl bg-slate-50 border border-slate-100 cursor-zoom-in relative group"
                  onClick={() => setIsFullscreenImage(true)}
                >
                  <img
                    src={safeImageSrc(activeServiceData.image, FALLBACK_SERVICE_IMAGE)}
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
                      src={safeImageSrc(activeServiceData.image, FALLBACK_SERVICE_IMAGE)}
                      alt={activeServiceData.title}
                      className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                      referrerPolicy="no-referrer"
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Content Below */}
              <div className="mx-auto w-full min-w-0 max-w-full px-1 py-6 sm:px-0 sm:py-8 md:py-12">
                <div className="mb-5 flex flex-wrap items-center gap-2 text-sm font-bold uppercase tracking-wide text-secondary sm:mb-5 sm:text-[11px] sm:tracking-widest md:text-xs">
                  <span className="break-words">{activeServiceData.category}</span>
                </div>

                <h1 className="mb-6 text-balance text-xl font-extrabold leading-snug text-slate-900 sm:mb-6 sm:text-2xl md:mb-8 md:text-3xl lg:text-4xl">
                  {activeServiceData.title}
                </h1>

                <div className="prose prose-slate article-rich-text blog-reading-prose w-full min-w-0 max-w-full overflow-x-auto text-base leading-relaxed sm:text-[15px] md:text-base">
                  {serviceContentParts.showExcerpt && (
                    <div
                      className="mb-6 border-l-4 border-secondary py-1 pl-4 pr-1 text-base font-semibold leading-relaxed text-slate-900 sm:mb-8 sm:pl-5 [&_*]:text-left"
                      dangerouslySetInnerHTML={{ __html: sanitizeHtml(serviceContentParts.excerptHtml) }}
                    />
                  )}
                  {serviceContentParts.mainHtml ? (
                    <div
                      className="space-y-4 text-base font-normal leading-[1.7] text-slate-800 sm:space-y-5 sm:text-[15px] md:text-base [&_.ql-editor]:p-0 [&_p]:my-4 [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-extrabold [&_h2]:sm:text-xl"
                      dangerouslySetInnerHTML={{ __html: sanitizeHtml(serviceContentParts.mainHtml) }}
                    />
                  ) : null}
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
                      <div className="mb-1 text-sm font-black uppercase tracking-wide text-slate-400 sm:text-[9px] sm:tracking-widest md:text-[10px]">{ stat.label}</div>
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
          type="button"
          onClick={onBack}
          className="group fixed left-4 top-[calc(var(--site-nav-height)+0.5rem)] z-[160] flex max-w-[calc(100vw-1.5rem)] cursor-pointer items-center gap-2 rounded-full border border-slate-200/90 bg-white/95 px-3 py-2 text-[9px] font-bold uppercase tracking-widest text-slate-600 shadow-sm backdrop-blur-sm transition-colors hover:text-brand sm:left-8 sm:top-[calc(var(--site-nav-height)+0.75rem)] sm:text-[10px] md:text-xs"
        >
          <ArrowLeft className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-x-1" />
          <span className="hidden min-w-0 truncate sm:inline">Digital Point Home</span>
          <span className="sm:hidden">Home</span>
        </button>
      )}

      <div className="mx-auto max-w-[1180px] min-w-0 overflow-x-hidden px-4 sm:px-5 md:px-6">
        <div className="mb-10 flex flex-col items-center justify-center gap-6 sm:mb-14">
          <div className="w-full max-w-2xl px-1 text-center sm:px-2">
            <h1 className="text-xl font-black tracking-tighter text-slate-900 sm:text-3xl md:text-5xl lg:text-6xl">
              Services <span className="text-secondary">Dashboard.</span>
            </h1>
            <p className="mt-4 text-base font-bold leading-relaxed text-slate-800 break-words px-1 sm:px-0">
              High-precision performance architecture. Select any protocol to
              view detailed technical specifications and scaling logic.
            </p>
          </div>
          <div className="flex w-full max-w-md flex-wrap items-center justify-center gap-3 px-2">
            <div className="flex min-w-0 items-center gap-3 rounded-sm border border-slate-200 bg-white px-4 py-3 shadow-sm">
              <div className="h-2 w-2 shrink-0 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-base font-black uppercase tracking-wide text-slate-900 sm:text-[10px] sm:tracking-widest">Growth Engine Online</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2 sm:gap-4 md:gap-5 lg:grid-cols-3 lg:gap-6">
          {allServices.map((service, idx) => {
            const Icon = iconMap[service.title] || Rocket;
            const serviceKey = getServiceKey(service);
            const isHighlighted = selectedServiceKey === serviceKey;

            return (
              <motion.div
                key={serviceKey || idx}
                ref={(el) => (scrollRefs.current[serviceKey] = el)}
                initial={{ opacity: 0, y: 20 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: isHighlighted ? 1.01 : 1,
                }}
                transition={{ delay: idx * 0.05 }}
                onClick={() => {
                  setSelectedServiceKey(serviceKey);
                  setIsViewingDetail(true);
                }}
                className={cn(
                  "group flex h-full cursor-pointer flex-col overflow-hidden rounded-xl border bg-white shadow-sm transition-all duration-300 hover:shadow-md",
                  isHighlighted ? "ring-2 ring-brand ring-offset-2 border-brand" : "border-slate-200"
                )}
              >
                <div className="relative aspect-[16/10] shrink-0 overflow-hidden border-b border-slate-100">
                  <img
                    src={safeImageSrc(service.image, FALLBACK_SERVICE_IMAGE)}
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

                <div className="flex shrink-0 flex-wrap items-start justify-between gap-2 border-b border-slate-100 bg-slate-50/50 p-3 sm:items-center sm:p-3.5">
                  <div className="flex min-w-0 flex-1 items-start gap-2 sm:items-center sm:gap-3">
                    <div className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border bg-white shadow-sm transition-colors sm:h-9 sm:w-9",
                      isHighlighted ? "border-brand text-brand" : "border-slate-200 text-slate-400 group-hover:text-brand"
                    )}>
                      <Icon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="line-clamp-2 break-words text-[13px] font-black leading-snug tracking-tight text-slate-900 md:text-sm lg:text-[15px]">{service.title}</h3>
                      <div className="mt-0.5 text-[9px] font-black uppercase tracking-widest text-secondary sm:text-[8px]">{service.category}</div>
                    </div>
                  </div>
                </div>
                <div className="flex min-h-0 flex-1 flex-col p-3 sm:p-3.5 min-w-0">
                  <p className="line-clamp-4 text-[11px] font-normal leading-relaxed text-slate-600 break-words hyphens-auto [overflow-wrap:anywhere] sm:line-clamp-3 sm:text-xs sm:leading-relaxed md:text-[13px]">
                    {stripHtml(service.desc || service.content || "") || "—"}
                  </p>
                </div>
                <div className="mt-auto shrink-0 border-t border-slate-100 bg-slate-50/80 p-3 sm:p-3.5">
                  <button type="button" className={cn(
                    "w-full min-h-[44px] rounded-lg py-2.5 text-xs font-black uppercase tracking-wide transition-all sm:min-h-0 sm:py-2 sm:text-[8px] sm:tracking-[0.15em] md:text-[9px] md:tracking-[0.2em]",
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
