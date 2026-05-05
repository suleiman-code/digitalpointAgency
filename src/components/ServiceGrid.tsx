import { Target, BarChart3, Megaphone } from "lucide-react";

const marketingPillars = [
  {
    title: "Vibrant Traffic",
    desc: "We deploy performance-driven advertising systems on Google, Meta, and LinkedIn that capture high-intent buyers.",
    icon: Megaphone,
    step: "01"
  },
  {
    title: "High Conversion",
    desc: "Our sales systems convert traffic into qualified leads using high-performance landing pages and automated CRM logic.",
    icon: Target,
    step: "02"
  },
  {
    title: "Predictable Scaling",
    desc: "Integrated data systems that provide clear ROI tracking and automated budget scaling for maximum revenue growth.",
    icon: BarChart3,
    step: "03"
  }
];

export default function ServiceGrid() {
  return (
    <section id="growth-framework" className="py-6 sm:py-8 md:py-12 lg:py-16 bg-white relative overflow-hidden">
      <div className="container px-4 sm:px-6 mx-auto">
        <div
          className="text-center mb-8 sm:mb-10 md:mb-12"
        >
          <div className="text-secondary text-[9px] sm:text-[10px] md:text-[12px] font-bold uppercase tracking-widest mb-2 sm:mb-3 md:mb-4">The Growth Framework</div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[52px] font-extrabold tracking-tight text-slate-900 leading-tight">How We Scale Your <span className="text-secondary">Revenue.</span></h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6 lg:gap-8">
          {marketingPillars.map((pillar, index) => (
            <div
              key={index}
              className="group p-5 sm:p-6 md:p-8 lg:p-10 bg-slate-50 rounded-lg border border-slate-100 hover:border-brand/40 transition-all duration-300 card-shadow-hover"
            >
              <div className="flex justify-between items-start mb-4 sm:mb-6 md:mb-8">
                <div className="w-10 sm:w-12 md:w-14 h-10 sm:h-12 md:h-14 bg-white border border-slate-200 flex items-center justify-center text-secondary rounded-md group-hover:bg-brand group-hover:text-white transition-colors">
                  <pillar.icon className="w-5 sm:w-6 md:w-7 h-5 sm:h-6 md:h-7" />
                </div>
                <span className="text-[10px] sm:text-[11px] md:text-[12px] font-bold text-slate-300 tracking-widest">0{index + 1}</span>
              </div>
              <h3 className="text-base sm:text-lg md:text-xl font-bold mb-2 sm:mb-3 md:mb-4 text-slate-900">{pillar.title}</h3>
              <p className="text-xs sm:text-sm md:text-base text-slate-600 leading-relaxed font-medium">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
