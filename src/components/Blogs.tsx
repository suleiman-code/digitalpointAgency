import { useState, useEffect, useRef } from "react";
import { ArrowRight, Calendar, User, ArrowLeft, Bookmark } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";
import FreeAuditForm from "./FreeAuditForm";

export const blogPosts = [
  {
    id: 1,
    title: "How Automated Funnels are Redefining ROAS in 2026",
    excerpt: "Discover the architectural changes that are allowing enterprise agencies to maintain high conversion rates despite market saturation.",
    author: "James Chen",
    date: "April 15, 2026",
    category: "Strategy",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 2,
    title: "The Shift to Privacy-First Marketing Infrastructure",
    excerpt: "Navigating the new landscape of client data management while scaling performance-driven advertising campaigns.",
    author: "Sarah Meyer",
    date: "April 10, 2026",
    category: "Technical",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 3,
    title: "Why Your CRM is the Bottleneck to Your Agency's Growth",
    excerpt: "Identifying the data leakage points in standard CRM setups and how to re-engineer them for maximum efficiency.",
    author: "Marcus Vance",
    date: "April 5, 2026",
    category: "Systems",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 4,
    title: "The Alchemy of High-Ticket LinkedIn Outbound",
    excerpt: "Turning cold connections into high-value enterprise contracts through algorithmic messaging protocols.",
    author: "Elena Rossi",
    date: "April 1, 2026",
    category: "Strategy",
    image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 5,
    title: "AI-Driven Attribution: Beyond the Last Click",
    excerpt: "How machine learning is finally solving the multi-touch attribution puzzle for complex B2B sales cycles.",
    author: "David Park",
    date: "March 28, 2026",
    category: "Technical",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 6,
    title: "Scaling to $10M: The Systems-First Approach",
    excerpt: "A blueprint for agency founders on building the infrastructure that supports aggressive revenue targets.",
    author: "James Chen",
    date: "March 20, 2026",
    category: "Growth",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 7,
    title: "Conversion Psychology in the Age of Instant Gratification",
    excerpt: "Decoding the new buyer behavior and how to adjust your landing page architecture for 2026 attention spans.",
    author: "Sarah Meyer",
    date: "March 15, 2026",
    category: "Strategy",
    image: "https://images.unsplash.com/photo-1552581234-26160f608093?auto=format&fit=crop&q=80&w=800"
  }
];

export default function Blogs({ onBack, activeId }: { onBack: () => void, activeId?: number | null }) {
  const [allPosts, setAllPosts] = useState<any[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(activeId || null);
  const [isReading, setIsReading] = useState(false);
  const scrollRefs = useRef<{ [key: number]: HTMLElement | null }>({});

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await fetch("/api/blogs");
        const data = await res.json();
        if (data && data.length > 0) {
          setAllPosts(data);
        } else {
          setAllPosts(blogPosts); // Fallback to static
        }
      } catch (e) {
        setAllPosts(blogPosts);
      }
    };
    fetchBlogs();
  }, []);

  const activePost = allPosts.find(p => p.id === (selectedId || activeId));

  useEffect(() => {
    if (activeId !== null && activeId !== undefined && activeId !== 0) {
      setSelectedId(activeId);
      setTimeout(() => {
        scrollRefs.current[activeId]?.scrollIntoView({
          behavior: 'smooth',
          block: 'center'
        });
      }, 150);
    }
  }, [activeId]);

  return (
    <div className="pt-20 md:pt-24 pb-12 md:pb-16 bg-white">
      {/* Article Detail Overlay */}
      <AnimatePresence>
        {isReading && activePost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-white overflow-y-auto"
          >
            <div className="max-w-4xl mx-auto px-6 py-20">
              <button
                onClick={() => setIsReading(false)}
                className="flex items-center gap-2 text-slate-500 hover:text-brand font-bold text-xs uppercase tracking-widest mb-12 transition-colors group border-none bg-transparent cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                Back to Insights
              </button>

              <div className="flex items-center gap-4 text-[11px] font-bold text-brand uppercase tracking-widest mb-6">
                <span>{activePost.category}</span>
                <span className="w-1 h-1 rounded-full bg-slate-300" />
                <span>{activePost.date}</span>
              </div>

              <h1 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter mb-12 leading-tight">
                {activePost.title}
              </h1>

              <div className="aspect-[21/9] rounded-sm overflow-hidden mb-16">
                <img
                  src={activePost.image}
                  alt={activePost.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="prose prose-slate prose-lg max-w-none">
                <div 
                  className="text-xl text-black font-bold leading-relaxed mb-12 border-l-4 border-brand pl-8 prose prose-lg max-w-none"
                  dangerouslySetInnerHTML={{ __html: activePost.excerpt }}
                />

                <div className="space-y-8 text-black leading-relaxed font-medium">
                  <p>
                    In the rapidly evolving landscape of 2026, the architecture of marketing has shifted from
                    manual oversight to algorithmic precision. Our internal audit of 500+ enterprise campaigns
                    reveals a consistent pattern: those who rely on "manual touchpoints" are seeing a 40%
                    decline in efficient scaling.
                  </p>

                  <h3 className="text-2xl font-black text-slate-900 tracking-tight">The Precision Protocol</h3>
                  <p>
                    Data engineering is no longer a support function—it is the engine. By implementing
                    end-to-end attribution models that account for cross-device signal loss, we've enabled
                    brands to capture up to 25% more verifiable ROI than previous standard setups.
                  </p>

                  <div className="bg-slate-50 p-10 rounded-sm border border-slate-100 italic font-bold text-slate-900 text-lg">
                    "The difference between growth and dominance is the speed at which you turn raw
                    signals into actionable scaling logic."
                  </div>

                  <p>
                    As we look toward the next fiscal quarter, the focus must shift to "Privacy-First Persistence."
                    Brands that prioritize first-party data ownership will be the only ones left standing
                    when the final signal-tracking dependencies are removed.
                  </p>
                </div>

                <div className="mt-20 pt-12 border-t border-slate-100 flex items-center gap-6">
                  <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-xl font-bold text-slate-600">
                    {activePost.author.charAt(0)}
                  </div>
                  <div>
                    <div className="text-[10px] font-black text-brand uppercase tracking-widest mb-1">Lead Strategist</div>
                    <div className="text-xl font-black text-slate-900">{activePost.author}</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="container px-6 mx-auto">
        <div className="mb-16">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-slate-500 hover:text-brand font-bold text-xs uppercase tracking-widest mb-6 transition-colors group border-none bg-transparent cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Digital Point Home
          </button>
          <div className="text-brand text-[12px] font-bold uppercase tracking-widest mb-4">Insights & Protocol</div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-6">The nexus <span className="text-brand">Insights.</span></h1>
          <p className="text-xl text-black max-w-2xl font-medium">
            Systematic deep-dives into the architecture of high-growth marketing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-10">
          {allPosts.map((post) => {
            const isHighlighted = selectedId === post.id;

            return (
              <article
                key={post.id}
                ref={(el) => (scrollRefs.current[post.id] = el)}
                onClick={() => {
                  setSelectedId(post.id);
                  setIsReading(true);
                }}
                className={cn(
                  "group bg-white border rounded-lg overflow-hidden transition-all duration-500 flex flex-col h-full cursor-pointer",
                  isHighlighted
                    ? "border-brand ring-2 ring-brand ring-offset-4 shadow-2xl scale-[1.02]"
                    : "border-slate-100 card-shadow-hover"
                )}
              >
                <div className="aspect-[16/9] overflow-hidden relative">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {isHighlighted && (
                    <div className="absolute top-4 right-4 bg-brand text-white px-3 py-1 rounded-sm text-[10px] font-black uppercase tracking-widest flex items-center gap-1 shadow-xl">
                      <Bookmark className="w-3 h-3" /> Reading Now
                    </div>
                  )}
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex items-center gap-4 text-[11px] font-bold text-black uppercase tracking-wider mb-4">
                    <span className="text-brand">{post.category}</span>
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {post.date}</span>
                  </div>
                  <h2 className={cn(
                    "text-2xl font-bold mb-4 transition-colors",
                    isHighlighted ? "text-brand" : "text-slate-900 group-hover:text-brand"
                  )}>
                    {post.title}
                  </h2>
                  <div 
                    className="text-black text-sm leading-relaxed mb-8 font-medium prose prose-sm max-w-none line-clamp-3"
                    dangerouslySetInnerHTML={{ __html: post.excerpt }}
                  />
                  <div className="mt-auto pt-6 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-600">
                        {post.author.charAt(0)}
                      </div>
                      <span className="text-xs font-bold text-slate-700">{post.author}</span>
                    </div>
                    <button className={cn(
                      "flex items-center gap-1 text-[11px] font-bold uppercase tracking-widest group/btn transition-colors border-none bg-transparent cursor-pointer",
                      isHighlighted ? "text-brand" : "text-slate-400 group-hover:text-brand"
                    )}>
                      {isHighlighted ? "Active Insight" : "Read More"}
                      <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <FreeAuditForm />
    </div>
  );
}
