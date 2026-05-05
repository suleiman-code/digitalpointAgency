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
            <button
              onClick={() => setIsReading(false)}
              className="fixed top-6 sm:top-8 left-4 sm:left-8 flex items-center gap-2 text-slate-600 hover:text-orange-500 font-bold text-[9px] sm:text-[10px] md:text-xs uppercase tracking-widest transition-colors group border-none bg-transparent cursor-pointer z-50"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <span className="hidden sm:inline">Back to Insights</span>
              <span className="sm:hidden">Back</span>
            </button>
            <div className="max-w-[900px] w-full mx-auto px-3 sm:px-4 md:px-6 py-8 sm:py-10 md:py-16 lg:py-20 overflow-x-hidden">

              <div className="relative mb-12 sm:mb-16 md:mb-20 max-w-3xl mx-auto px-3 sm:px-4">
                <div
                  className="w-full h-[200px] sm:h-[280px] md:h-[350px] lg:h-[400px] rounded-lg sm:rounded-xl md:rounded-2xl overflow-hidden shadow-lg md:shadow-xl bg-slate-50 border border-slate-100 cursor-zoom-in relative group"
                  onClick={() => setIsFullscreenImage(true)}
                >
                  <img
                    src={activePost.image}
                    alt={activePost.title}
                    width={1600}
                    height={900}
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
              </div>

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
                      src={activePost.image}
                      alt={activePost.title}
                      className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                      referrerPolicy="no-referrer"
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="w-full mx-auto overflow-x-hidden px-3 sm:px-4 md:px-6 py-6 sm:py-8 md:py-12">
                <div className="flex items-center gap-1.5 sm:gap-2 md:gap-3 text-[7px] sm:text-[8px] md:text-[9px] lg:text-[10px] font-bold text-secondary uppercase tracking-widest mb-3 sm:mb-4 md:mb-6 flex-wrap">
                  <span>{activePost.category}</span>
                  <span className="w-0.5 h-0.5 sm:w-1 sm:h-1 rounded-full bg-slate-300" />
                  <span>{activePost.date}</span>
                  <span className="w-0.5 h-0.5 sm:w-1 sm:h-1 rounded-full bg-slate-300" />
                  <span className="text-slate-500">By {activePost.author}</span>
                </div>

                <h1 className="text-lg sm:text-xl md:text-2xl lg:text-4xl font-extrabold text-slate-900 mb-4 sm:mb-6 md:mb-8 leading-tight text-balance">
                  {activePost.title}
                </h1>

                <div className="prose prose-slate w-full overflow-x-hidden">
                  <div 
                    className="text-[10px] sm:text-[11px] md:text-[12px] lg:text-[15px] text-black font-bold mb-4 sm:mb-6 md:mb-8 border-l-3 sm:border-l-4 border-secondary pl-2.5 sm:pl-4 md:pl-6 hyphenate w-full"
                    style={{ wordBreak: 'normal', overflowWrap: 'anywhere', maxWidth: '100%', lineHeight: '1.8' }}
                    dangerouslySetInnerHTML={{ __html: sanitizeHtml(activePost.excerpt) }}
                  />
                  <div 
                    className="text-[9px] sm:text-[10px] md:text-[11px] lg:text-[14px] text-slate-700 font-normal hyphenate w-full space-y-3 sm:space-y-4 md:space-y-5"
                    style={{ wordBreak: 'normal', overflowWrap: 'anywhere', maxWidth: '100%', lineHeight: '1.8' }}
                    dangerouslySetInnerHTML={{ __html: sanitizeHtml(activePost.desc || activePost.content || "") }}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={onBack}
        className="fixed top-32 left-8 flex items-center gap-2 text-slate-600 hover:text-orange-500 font-bold text-xs uppercase tracking-widest transition-colors group border-none bg-transparent cursor-pointer z-50"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        Digital Point Home
      </button>

      <div className="container px-6 mx-auto overflow-x-hidden">
        <div className="mb-12 sm:mb-14 md:mb-16">
          <div className="text-secondary text-[9px] sm:text-[10px] md:text-[12px] font-bold uppercase tracking-widest mb-2 sm:mb-3 md:mb-4 text-center">Insights & Protocol</div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-extrabold tracking-tight text-slate-900 mb-4 sm:mb-5 md:mb-6 text-center">The nexus <span className="text-secondary">Insights.</span></h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-8 overflow-x-hidden">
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
                  "bg-white border rounded-sm overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 group flex flex-col cursor-pointer",
                  isActive ? "ring-2 ring-brand ring-offset-2 border-brand" : "border-sky-100"
                )}
              >
                <div className="aspect-[16/9] overflow-hidden relative border-b border-slate-100">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    width={1600}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <motion.div 
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                    className="absolute top-2 sm:top-4 left-2 sm:left-4 bg-white/90 backdrop-blur-md px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-[8px] sm:text-[10px] font-bold text-slate-700 uppercase tracking-widest border border-slate-100"
                  >
                    {post.category || "Insight"}
                  </motion.div>
                </div>

                <div className="p-3 sm:p-4 border-b border-slate-100 flex justify-between items-start sm:items-center bg-slate-50/50 gap-2">
                  <div className="flex items-start sm:items-center gap-2 sm:gap-3 flex-1 min-w-0">
                    <div className="w-7 sm:w-10 h-7 sm:h-10 bg-white border rounded-sm flex items-center justify-center shadow-sm flex-shrink-0">
                      <Bookmark className="w-3 sm:w-4 h-3 sm:h-4 text-slate-400" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-[12px] sm:text-[13px] md:text-[14px] font-black text-slate-900 tracking-tight leading-tight line-clamp-1">{post.title}</h3>
                      <div className="text-[7px] sm:text-[8px] font-black text-secondary uppercase tracking-widest mt-0.5 sm:mt-1">{post.category}</div>
                    </div>
                  </div>
                </div>
                <div className="p-3 sm:p-4 flex flex-col flex-grow">
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="text-[8px] sm:text-[9px] md:text-[10px] lg:text-[11px] font-black text-secondary uppercase tracking-widest mb-3 sm:mb-4"
                  >
                    {post.category || "Professional Article"}
                  </motion.div>

                  
                  <div className="text-[9px] sm:text-[10px] md:text-[11px] text-slate-500 leading-4 sm:leading-5 mb-3 sm:mb-4 hyphenate no-word-cut whitespace-normal line-clamp-2">
                    {stripHtml(post.excerpt || post.desc || post.content || "")}
                  </div>


                  <div className="mt-auto pt-3 sm:pt-4 border-t border-slate-50 flex items-center justify-between gap-2">
                    <span className="text-[9px] sm:text-[10px] md:text-[11px] lg:text-[12px] font-black text-slate-900 flex items-center gap-1.5 sm:gap-2 min-w-0">
                      <User className="w-3 sm:w-3.5 h-3 sm:h-3.5 text-slate-400 flex-shrink-0" />
                      <span className="truncate">{post.author}</span>
                    </span>
                    <div 
                      className={cn(
                        "px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 font-black text-[8px] sm:text-[9px] rounded-lg sm:rounded-xl transition-all flex items-center gap-1 flex-shrink-0",
                        isActive ? "bg-brand text-white" : "bg-sky-50 text-sky-600 group-hover:bg-brand group-hover:text-white"
                      )}
                    >
                      Details
                      <ArrowRight className="w-3 sm:w-4 h-3 sm:h-4" />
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
