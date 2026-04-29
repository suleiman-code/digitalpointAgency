import React, { useRef, useEffect, useState } from "react";
import { Quote, Star, Play, MessageSquarePlus } from "lucide-react";
import { cn } from "../lib/utils";
import FeedbackModal from "./FeedbackModal";

export default function StatsTestimonials() {
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [stats, setStats] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFeedbackModalOpen, setIsFeedbackModalOpen] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log("Fetching testimonials from API...");
        const [tRes, sRes] = await Promise.all([
          fetch('/api/testimonials'),
          fetch('/api/stats')
        ]);
        const tData = await tRes.json();
        const sData = await sRes.json();
        console.log(`Retrieved ${tData.length} total testimonials. Filtering for approved ones...`);
        const approvedOnly = tData.filter((t: any) => t.approved);
        console.log(`${approvedOnly.length} testimonials are approved and will be displayed.`);
        setTestimonials(approvedOnly);
        setStats(sData);
      } catch (err) {
        console.error("Failed to fetch results:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const refreshTestimonials = async () => {
    try {
      const tRes = await fetch('/api/testimonials');
      const tData = await tRes.json();
      setTestimonials(tData.filter((t: any) => t.approved));
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="py-20 text-center text-slate-400 uppercase font-black tracking-widest">Loading Records...</div>;

  return (
    <section id="results" className="py-20 bg-slate-50 relative">
      {/* Top Right Floating Button */}
      <div className="absolute top-8 right-6 md:top-12 md:right-12 z-20">
        <button 
          onClick={() => setIsFeedbackModalOpen(true)}
          className="group relative inline-flex items-center justify-center gap-2 px-4 py-2 bg-secondary text-white font-black uppercase tracking-[0.2em] text-[8px] rounded-full overflow-hidden shadow-lg hover:bg-brand transition-all cursor-pointer border-none active:scale-95"
        >
          <MessageSquarePlus className="w-3 h-3 relative z-10 transition-transform group-hover:scale-110" /> 
          <span className="relative z-10 hidden sm:inline">Share Your Experience</span>
          <span className="relative z-10 sm:hidden">Feedback</span>
        </button>
      </div>

      <div className="container px-6 mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Left: Stats */}
          <div className="space-y-12">
            <div>
              <div className="text-secondary text-[12px] font-bold uppercase tracking-widest mb-4">Performance Metrics</div>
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
              <div key={t.id} className="bg-white shadow-xl shadow-slate-200/40 rounded-lg p-8 border border-slate-100 group hover:border-secondary/30 transition-all">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex gap-1">
                    {[1,2,3,4,5].map(i => (
                      <Star key={i} className={cn("w-3.5 h-3.5", i <= (t.rating || 5) ? "text-secondary fill-secondary" : "text-slate-200 fill-slate-200")} />
                    ))}
                  </div>
                  {t.video_url && (
                    <button className="flex items-center gap-2 text-[10px] font-bold text-secondary uppercase tracking-widest hover:scale-105 transition-all bg-transparent border-none cursor-pointer">
                      <Play className="w-3 h-3 fill-secondary" /> Play Video
                    </button>
                  )}
                </div>
                <p className="text-lg font-bold leading-snug mb-6 text-slate-800">
                  "{t.content}"
                </p>
                <div className="flex items-center gap-4 border-t border-slate-50 pt-6">
                  <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center font-bold text-secondary border border-slate-100 uppercase">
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
      
      <FeedbackModal 
        isOpen={isFeedbackModalOpen}
        onClose={() => setIsFeedbackModalOpen(false)}
        onSubmitSuccess={refreshTestimonials}
      />
    </section>
  );
}


function StatItem({ value, suffix = "", label }: { key?: React.Key, value: number, suffix?: string, label: string }) {
  return (
    <div className="space-y-1">
      <div className="text-4xl md:text-5xl font-extrabold text-secondary tabular-nums">
        {value}{suffix}
      </div>
      <div className="text-[12px] font-bold text-slate-500 uppercase tracking-wider">
        {label}
      </div>
    </div>
  );
}
