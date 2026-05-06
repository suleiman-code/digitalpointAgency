import { Search, PenTool, TrendingUp, CheckCircle2 } from "lucide-react";
import { safeImageSrc, FALLBACK_BLOG_IMAGE } from "../lib/utils";
import { motion } from "motion/react";

const steps = [
  {
    title: "System Audit",
    tagline: "Deep Performance Analysis",
    description: "We perform an exhaustive 360° deep-dive into your existing analytics, funnel architecture, and historical data to identify hidden revenue leaks and high-impact growth opportunities.",
    icon: Search,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200",
    features: ["Funnel Bottleneck ID", "Data Integrity Check", "Competitor Benchmarking"]
  },
  {
    title: "Protocol Engineering",
    tagline: "Custom Infrastructure Deployment",
    description: "Our engineers architect and deploy a proprietary growth ecosystem. This includes technical funnel builds, automated CRM logic, and cross-channel attribution systems designed for massive scale.",
    icon: PenTool,
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200",
    features: ["Automated Funnel Logic", "High-Performance Assets", "CRM/API Integrations"]
  },
  {
    title: "Growth Acceleration",
    tagline: "Predictable Scaling Matrix",
    description: "Once the foundation is solid, we ignite the scaling engine. We deploy high-precision advertising capital across global networks, utilizing real-time data to maximize your market share and ROI.",
    icon: TrendingUp,
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=1200",
    features: ["Multi-Channel Ad Spend", "Real-Time ROI Tracking", "Recursive Optimization"]
  },
];

export default function Process() {
  return (
    <section id="process" className="py-16 sm:py-24 md:py-32 bg-white overflow-hidden relative">
      <div className="container px-4 sm:px-6 mx-auto">
        <div className="max-w-4xl mx-auto text-center mb-16 sm:mb-24 md:mb-32">
          <div className="text-secondary text-[10px] sm:text-[12px] font-black uppercase tracking-[0.2em] sm:tracking-[0.3em] mb-3 sm:mb-6">The Performance Lab</div>
          <h2 className="text-2xl sm:text-4xl md:text-[64px] font-black leading-[1.1] text-slate-900 tracking-tighter mb-4 sm:mb-8">
            Our Scaling <span className="text-secondary">Protocol.</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-slate-500 font-bold leading-relaxed max-w-2xl mx-auto">
            A methodical, three-stage engineering process designed exclusively for 
            high-impact business growth and high-performance revenue scaling.
          </p>
        </div>

        <div className="space-y-16 sm:space-y-24 md:space-y-40">
          {steps.map((step, index) => (
            <ProcessStep key={index} step={step} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProcessStep({ step, index }: any) {
  const isEven = index % 2 === 0;
  const Icon = step.icon;

  return (
    <div className={`flex flex-col gap-10 sm:gap-12 md:gap-16 lg:gap-24 ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center`}>
      {/* Image Container */}
      <div className="w-full lg:w-1/2 relative group">
        <div className="absolute -inset-2 sm:-inset-3 md:-inset-4 bg-secondary/5 rounded-sm transform group-hover:scale-105 transition-transform duration-700 -rotate-1" />
        <div className="relative overflow-hidden rounded-sm shadow-lg sm:shadow-2xl border border-slate-100">
          <img 
            src={safeImageSrc(step.image, FALLBACK_BLOG_IMAGE)} 
            alt={step.title}
            className="w-full aspect-[4/3] object-cover transform group-hover:scale-110 transition-transform duration-[2s]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-transparent transition-colors duration-500" />
          
          {/* Step Number Badge */}
          <div className="absolute top-4 sm:top-6 left-4 sm:left-6 bg-secondary text-white w-10 sm:w-14 h-10 sm:h-14 flex items-center justify-center font-black text-base sm:text-xl shadow-lg sm:shadow-xl rounded-sm">
            0{index + 1}
          </div>
        </div>
      </div>

      {/* Content Container */}
      <div className="w-full lg:w-1/2">
        <div className="space-y-8">
          <div>
            <div className="flex items-center gap-3 text-secondary mb-4">
              <Icon className="w-6 h-6" />
              <span className="text-sm font-black uppercase tracking-[0.2em]">{step.tagline}</span>
            </div>
            <h3 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tighter mb-6">{step.title}</h3>
            <p className="text-lg text-slate-600 font-bold leading-relaxed mb-10">
              {step.description}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 pt-8 border-t border-slate-50">
            {step.features.map((feature: string, i: number) => (
              <div key={i} className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-secondary" />
                <span className="text-xs font-black text-slate-900 uppercase tracking-widest">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
