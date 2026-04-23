import { useRef, useEffect, useState } from "react";
import { Quote, Star, Play } from "lucide-react";

export default function StatsTestimonials() {
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [stats, setStats] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [tRes, sRes] = await Promise.all([
          fetch('/api/testimonials'),
          fetch('/api/stats')
        ]);
        const tData = await tRes.json();
        const sData = await sRes.json();
        setTestimonials(tData.filter((t: any) => t.approved));
        setStats(sData);
      } catch (err) {
        console.error("Failed to fetch results:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="py-20 text-center text-slate-400 uppercase font-black tracking-widest">Loading Records...</div>;

  return (
    <section id="results" className="py-32 bg-slate-50 relative">
      <div className="container px-6 mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Left: Stats */}
          <div className="space-y-12">
            <div>
              <div className="text-brand text-[12px] font-bold uppercase tracking-widest mb-4">Performance Metrics</div>
              <h2 className="text-[32px] md:text-[52px] mb-6 tracking-tight text-slate-900 leading-[1.1]">Predictable Growth. <br />Measured ROI.</h2>
              <p className="text-lg text-slate-600 font-medium max-w-lg leading-relaxed">
                We engineer the marketing protocols that drive enterprise scaling. 
                Our focus is purely on high-margin revenue generation.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
              {stats.map(s => (
                <StatItem key={s.id} value={s.value} suffix={s.suffix} label={s.label} />
              ))}
            </div>
          </div>

          {/* Right: Testimonial Records */}
          <div className="space-y-6">
            {testimonials.map(t => (
              <div key={t.id} className="bg-white shadow-xl shadow-slate-200/40 rounded-lg p-8 border border-slate-100 group hover:border-brand/30 transition-all">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex gap-1">
                    {[1,2,3,4,5].map(i => <Star key={i} className="w-3.5 h-3.5 text-brand fill-brand" />)}
                  </div>
                  {t.video_url && (
                    <button className="flex items-center gap-2 text-[10px] font-bold text-brand uppercase tracking-widest hover:scale-105 transition-all">
                      <Play className="w-3 h-3 fill-brand" /> Play Video
                    </button>
                  )}
                </div>
                <p className="text-lg font-bold leading-snug mb-6 text-slate-800">
                  "{t.content}"
                </p>
                <div className="flex items-center gap-4 border-t border-slate-50 pt-6">
                  <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center font-bold text-brand border border-slate-100 uppercase">
                    {t.avatar || t.name.substring(0, 2)}
                  </div>
                  <div>
                    <div className="text-sm font-extrabold text-slate-900">{t.name}</div>
                    <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StatItem({ value, suffix = "", label }: { value: number, suffix?: string, label: string }) {
  return (
    <div className="space-y-1">
      <div className="text-4xl md:text-5xl font-extrabold text-brand tabular-nums">
        {value}{suffix}
      </div>
      <div className="text-[12px] font-bold text-slate-500 uppercase tracking-wider">
        {label}
      </div>
    </div>
  );
}
