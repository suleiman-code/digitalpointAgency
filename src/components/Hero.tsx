import { useEffect, useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { safeImageSrc, FALLBACK_SERVICE_IMAGE } from "../lib/utils";

type HeroSlide = {
  title: string;
  image: string;
  fallbackImage?: string;
  tag: string;
  titlePart1: string;
  titleHighlight: string;
  titlePart2: string;
  desc: string;
};

const fixedSlides: HeroSlide[] = [
  {
    title: "Web Development",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&q=80&w=1200",
    tag: "Web Systems",
    titlePart1: "Digital Point",
    titleHighlight: "Web Development",
    titlePart2: "Solutions: Conversion-Focused Platforms",
    desc: "We design and build high-performance websites that load fast, convert visitors, and scale with your business goals.",
  },
  {
    title: "SEO Services",
    image: "https://images.unsplash.com/photo-1562577309-4932fdd64cd1?auto=format&fit=crop&q=80&w=1200",
    tag: "Search Growth",
    titlePart1: "Digital Point",
    titleHighlight: "SEO Infrastructure",
    titlePart2: "Solutions: Dominating Search Results",
    desc: "We execute technical SEO, content architecture, and ranking strategies that consistently drive high-intent organic traffic.",
  },
  {
    title: "Paid Advertisement",
    image: "https://images.unsplash.com/photo-1533750349088-cd871a92f312?auto=format&fit=crop&q=80&w=1200",
    tag: "Paid Performance",
    titlePart1: "Digital Point",
    titleHighlight: "Paid Advertising",
    titlePart2: "Solutions: Maximum ROAS",
    desc: "We run data-backed ad campaigns across Meta and Google to capture demand, lower acquisition cost, and grow revenue.",
  },
  {
    title: "Email Marketing",
    image: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?auto=format&fit=crop&q=80&w=1200",
    tag: "Retention Engine",
    titlePart1: "Digital Point",
    titleHighlight: "Email Automation",
    titlePart2: "Solutions: Lifecycle Revenue Flows",
    desc: "We build automated email journeys that recover leads, nurture trust, and convert subscribers into repeat customers.",
  },
  {
    title: "Social Media",
    image: "https://images.unsplash.com/photo-1611162616475-46b635cb6868?auto=format&fit=crop&q=80&w=1200",
    tag: "Social Authority",
    titlePart1: "Digital Point",
    titleHighlight: "Social Media",
    titlePart2: "Solutions: Audience Expansion",
    desc: "We craft brand-led social strategies that increase engagement, strengthen positioning, and generate qualified inquiries.",
  },
];

export default function Hero() {
  const [slides] = useState<HeroSlide[]>(fixedSlides);
  const [activeSlide, setActiveSlide] = useState(0);
  const [failedSlides, setFailedSlides] = useState<Record<number, boolean>>({});

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [slides.length]);

  const currentSlide = useMemo(() => {
    if (slides.length === 0) return fixedSlides[0];
    return slides[activeSlide] ?? slides[0];
  }, [activeSlide, slides]);

  const currentSlideSrc = useMemo(() => {
    const hasFailed = failedSlides[activeSlide];
    if (hasFailed) {
      return safeImageSrc(currentSlide.fallbackImage || FALLBACK_SERVICE_IMAGE, FALLBACK_SERVICE_IMAGE);
    }
    return safeImageSrc(currentSlide.image, currentSlide.fallbackImage || FALLBACK_SERVICE_IMAGE);
  }, [activeSlide, currentSlide, failedSlides]);

  return (
    <section className="site-pt-nav relative flex min-h-[76vh] items-center overflow-hidden bg-mesh-hero pb-8 sm:min-h-[70vh] sm:pb-10 md:pb-14 lg:pb-16">
      <div className="pointer-events-none absolute inset-0 z-0 bg-dot-grid opacity-[0.35] md:opacity-[0.65]" aria-hidden />
      <div className="absolute inset-0 z-0 hidden sm:block">
        <div className="absolute top-[-8%] right-[-5%] h-[45%] w-[55%] rounded-full bg-secondary/10 blur-[100px] md:blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-8%] h-[40%] w-[45%] rounded-full bg-brand/10 blur-[90px] md:blur-[100px]" />
      </div>

      <div className="container relative z-10 mx-auto max-w-[1280px] w-full min-w-0 px-4 sm:px-6">
        <div className="grid w-full min-w-0 grid-cols-1 items-center gap-6 sm:gap-8 md:gap-10 lg:grid-cols-2 lg:gap-5 xl:gap-7">
          <div className="relative order-2 flex min-h-[220px] items-center sm:min-h-[260px] lg:order-1 lg:min-h-[280px] w-full min-w-0 max-w-xl">
            <div className="w-full">
              <div className="grid">
                <AnimatePresence initial={false}>
                  <motion.div
                    key={`copy-${activeSlide}`}
                    className="col-start-1 row-start-1"
                    initial={{ opacity: 0, y: 18, filter: "blur(4px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -18, filter: "blur(3px)" }}
                    transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/70 px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.18em] text-slate-500 shadow-sm backdrop-blur-sm sm:mb-3 sm:gap-2 sm:px-3 sm:py-1 sm:text-[10px] sm:tracking-[0.2em]">
                      <span className="h-1 w-1 shrink-0 rounded-full bg-secondary shadow-[0_0_6px_rgba(75,194,211,0.75)] sm:h-1.5 sm:w-1.5" aria-hidden />
                      {currentSlide.tag}
                    </p>

                    <h1 className="text-balance text-2xl font-black leading-[1.12] tracking-tighter text-slate-900 sm:text-3xl md:text-4xl lg:text-[2.75rem] mb-3 sm:mb-4 break-words">
                      {currentSlide.titlePart1}{" "}
                      <span className="bg-gradient-to-r from-secondary to-[#2ea3b3] bg-clip-text text-transparent">{currentSlide.titleHighlight}</span>{" "}
                      {currentSlide.titlePart2}
                    </h1>

                    <p
                      className="mb-6 max-w-lg text-[14px] font-medium leading-relaxed text-slate-600 md:mb-7 md:text-[15px] break-words hyphens-auto"
                    >
                      {currentSlide.desc}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <button
                type="button"
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                className="btn-primary border-none cursor-pointer"
              >
                Let&apos;s Talk
                <ArrowRight className="h-4 w-4 shrink-0 opacity-90" strokeWidth={2.5} />
              </button>
            </div>
          </div>

          <div className="relative order-1 flex min-h-[200px] w-full min-w-0 items-center justify-center sm:min-h-[240px] md:min-h-[300px] lg:order-2 lg:-ml-4 lg:justify-start xl:-ml-10">
            <div className="relative z-10 mx-auto w-full max-w-[540px] min-w-0 lg:mx-0">
              <div className="absolute -inset-2 rounded-[1.25rem] bg-gradient-to-br from-secondary/15 via-white/0 to-brand/10 blur-lg sm:-inset-4 sm:rounded-[1.5rem] sm:from-secondary/20 sm:to-brand/15 sm:blur-xl" aria-hidden />
              <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_25px_60px_-20px_rgba(15,23,42,0.18)] ring-1 ring-slate-900/5 aspect-[4/3] sm:rounded-3xl lg:[mask-image:linear-gradient(to_right,transparent_0%,black_8%)] lg:[-webkit-mask-image:linear-gradient(to_right,transparent_0%,black_8%)]">
                <AnimatePresence initial={false}>
                  <motion.div
                    key={`${activeSlide}-${currentSlide.image}`}
                    className="absolute inset-0"
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1.08 }}
                    exit={{ opacity: 0, scale: 1.1 }}
                    transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <img
                      src={currentSlideSrc}
                      alt={`${currentSlide.title} — Digital Point`}
                      className="h-full w-full object-cover"
                      loading="eager"
                      decoding="async"
                      onError={() => {
                        setFailedSlides((prev) => ({ ...prev, [activeSlide]: true }));
                      }}
                    />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-slate-950/60 to-transparent p-3 sm:p-4">
                      <p className="truncate text-[10px] sm:text-xs font-black uppercase tracking-[0.16em] text-white/95 pointer-events-none">
                        {currentSlide.title}
                      </p>
                      <div className="flex items-center gap-1.5">
                        {slides.slice(0, 6).map((slide, idx) => (
                          <button
                            key={`${slide.title}-${idx}`}
                            type="button"
                            onClick={() => setActiveSlide(idx)}
                            className={`h-1.5 rounded-full transition-all ${idx === activeSlide ? "w-6 bg-white" : "w-2 bg-white/45"}`}
                            aria-label={`Show ${slide.title}`}
                          />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
