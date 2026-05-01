import { useState, useEffect, useRef } from "react";
import { ArrowRight, Calendar, User, ArrowLeft, Bookmark, X, Maximize2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn, sanitizeHtml, stripHtml } from "../lib/utils";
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
  }
];

export default function Blogs({ onBack, activeId }: { onBack: () => void, activeId?: number | null }) {
  const [allPosts, setAllPosts] = useState<any[]>(blogPosts);
  const [selectedId, setSelectedId] = useState<number | null>(activeId || null);
  const [isReading, setIsReading] = useState(!!activeId);
  const [isFullscreenImage, setIsFullscreenImage] = useState(false);
  const scrollRefs = useRef<{ [key: number]: HTMLElement | null }>({});

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await fetch("/api/blogs");
        const data = await res.json();
        if (data && data.length > 0) {
          const sorted = [...data].sort((a, b) => {
            if (a.is_pinned && !b.is_pinned) return -1;
            if (!a.is_pinned && b.is_pinned) return 1;
            return 0;
          });
          setAllPosts(sorted);
        } else {
          setAllPosts(blogPosts);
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
      setIsReading(true);
      setTimeout(() => {
        scrollRefs.current[activeId]?.scrollIntoView({
          behavior: 'smooth',
          block: 'center'
        });
      }, 150);
    }
  }, [activeId]);

  return (
    <div className="pt-20 md:pt-24 pb-12 md:pb-16 bg-slate-50 min-h-screen">
      <AnimatePresence>
        {isReading && activePost && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="fixed inset-0 z-[100] bg-white overflow-y-auto"
          >
            <div className="max-w-[1000px] mx-auto px-4 py-8 md:px-6 md:py-20">
              <button
                onClick={() => setIsReading(false)}
                className="flex items-center gap-2 text-slate-500 hover:text-brand font-bold text-xs uppercase tracking-widest mb-12 transition-colors group border-none bg-transparent cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                Back to Insights
              </button>

              <div className="relative mb-20 max-w-3xl mx-auto">
                <div
                  className="w-full h-[250px] md:h-[400px] rounded-2xl overflow-hidden shadow-xl bg-slate-50 border border-slate-100 cursor-zoom-in relative group"
                  onClick={() => setIsFullscreenImage(true)}
                >
                  <img
                    src={activePost.image}
                    alt={activePost.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/20 transition-all duration-500 flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <div className="bg-white/90 backdrop-blur-sm p-4 rounded-full shadow-2xl">
                      <Maximize2 className="w-6 h-6 text-slate-900" />
                    </div>
                  </div>
                </div>
              </div>

              <AnimatePresence>
                {isFullscreenImage && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[200] bg-slate-950/95 flex items-center justify-center p-4 md:p-12 cursor-zoom-out"
                    onClick={() => setIsFullscreenImage(false)}
                  >
                    <button className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors bg-transparent border-none cursor-pointer">
                      <X className="w-10 h-10" />
                    </button>
                    <motion.img
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.9, opacity: 0 }}
                      src={activePost.image}
                      alt={activePost.title}
                      className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                      referrerPolicy="no-referrer"
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="max-w-3xl mx-auto">
                <div className="flex items-center gap-4 text-[11px] font-bold text-secondary uppercase tracking-widest mb-6">
                  <span>{activePost.category}</span>
                  <span className="w-1 h-1 rounded-full bg-slate-300" />
                  <span>{activePost.date}</span>
                  <span className="w-1 h-1 rounded-full bg-slate-300" />
                  <span className="text-slate-500">By {activePost.author}</span>
                </div>

                <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-12 leading-tight">
                  {activePost.title}
                </h1>

                <div className="prose prose-slate max-w-none overflow-hidden">
                  <div 
                    className="text-[14px] text-black font-bold leading-relaxed mb-12 border-l-4 border-secondary pl-8"
                    style={{ wordBreak: 'normal', overflowWrap: 'break-word' }}
                    dangerouslySetInnerHTML={{ __html: sanitizeHtml(activePost.excerpt) }}
                  />
                  <div 
                    className="text-[14px] text-slate-700 leading-relaxed font-medium"
                    style={{ wordBreak: 'normal', overflowWrap: 'break-word' }}
                    dangerouslySetInnerHTML={{ __html: sanitizeHtml(activePost.desc || activePost.content || "") }}
                  />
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
          <div className="text-secondary text-[12px] font-bold uppercase tracking-widest mb-4">Insights & Protocol</div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-6">The nexus <span className="text-secondary">Insights.</span></h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allPosts.map((post) => {
            const isActive = selectedId === post.id;
            return (
              <article
                key={post.id}
                ref={(el) => (scrollRefs.current[post.id] = el)}
                onClick={() => {
                  setSelectedId(post.id);
                  setIsReading(true);
                }}
                className={cn(
                  "rounded-[2.5rem] overflow-hidden shadow-[0_10px_30px_-15px_rgba(0,0,0,0.1)] transition-all duration-500 flex flex-col h-full border cursor-pointer group bg-white",
                  isActive 
                    ? "ring-2 ring-brand ring-offset-4 border-brand shadow-xl" 
                    : "border-sky-100 hover:border-brand shadow-sm hover:shadow-lg"
                )}
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <motion.div 
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                    className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full text-[10px] font-bold text-slate-700 uppercase tracking-widest border border-slate-100"
                  >
                    {post.category || "Insight"}
                  </motion.div>
                </div>

                <div className="p-5 md:p-8 flex flex-col flex-grow">
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="text-[11px] font-black text-secondary uppercase tracking-widest mb-4"
                  >
                    {post.category || "Professional Article"}
                  </motion.div>

                  <h2 className={cn(
                    "text-lg font-extrabold mb-4 line-clamp-2 transition-colors",
                    isActive ? "text-brand" : "text-slate-900 group-hover:text-brand"
                  )}>
                    {post.title}
                  </h2>

                  <div 
                    className="text-[14px] text-slate-500 leading-relaxed mb-8 font-normal line-clamp-3 no-word-cut"
                  >
                    {stripHtml(post.excerpt || post.desc || post.content || "")}
                  </div>

                  <div className="mt-auto pt-6 border-t border-slate-50 flex items-center justify-between">
                    <span className="text-[14px] font-black text-slate-900 flex items-center gap-2">
                      <User className="w-4 h-4 text-slate-400" />
                      {post.author}
                    </span>
                    <div 
                      className={cn(
                        "px-4 md:px-6 py-2.5 font-black text-[11px] md:text-[12px] rounded-xl transition-all flex items-center gap-2",
                        isActive ? "bg-brand text-white" : "bg-sky-50 text-sky-600 group-hover:bg-brand group-hover:text-white"
                      )}
                    >
                      Details
                      <ArrowRight className="w-4 h-4" />
                    </div>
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
