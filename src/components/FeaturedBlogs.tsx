import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { ArrowRight, Calendar, ChevronDown, User } from "lucide-react";
import { blogPosts } from "./Blogs";
import { cn, sanitizeHtml, stripHtml, safeImageSrc, FALLBACK_BLOG_IMAGE } from "../lib/utils";

// Re-importing icons to ensure they exist
import { Star, ArrowRight as ArrowIcon, User as UserIcon } from "lucide-react";

export default function FeaturedBlogs({ onBlogClick }: { onBlogClick: (id: number) => void }) {
  const [allBlogs, setAllBlogs] = useState<any[]>(blogPosts);
  const [visibleCount, setVisibleCount] = useState(3);
  const [activeId, setActiveId] = useState<number | null>(null);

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
          setAllBlogs(sorted);
        } else {
          setAllBlogs(blogPosts);
        }
      } catch (e) {
        setAllBlogs(blogPosts);
      }
    };
    fetchBlogs();
  }, []);

  const visibleBlogs = allBlogs.slice(0, visibleCount);

  return (
    <section id="insights" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-white relative overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center mb-10 sm:mb-12 md:mb-16">
          <div className="text-secondary text-[10px] sm:text-[12px] font-black uppercase tracking-[0.2em] sm:tracking-[0.3em] mb-3 sm:mb-4">Latest Intelligence</div>
          <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tighter leading-tight mb-4 sm:mb-6 md:mb-8">
            Strategic Knowledge <span className="text-secondary">Hub.</span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg lg:text-lg text-slate-600 font-medium max-w-2xl mx-auto">
            Deep-dives into the technical architecture of high-performance marketing
            systems and enterprise scaling protocols.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {visibleBlogs.map((post, idx) => {
            const isActive = activeId === post.id;
            return (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: (idx % 3) * 0.1 }}
                viewport={{ once: true }}
                onClick={() => {
                  setActiveId(post.id);
                  onBlogClick(post.id);
                }}
                className={cn(
                  "rounded-[2rem] overflow-hidden shadow-[0_10px_30px_-15px_rgba(0,0,0,0.1)] transition-all duration-500 flex flex-col h-full border cursor-pointer group bg-white",
                  isActive 
                    ? "ring-2 ring-[#e84e1b] ring-offset-2 sm:ring-offset-4 border-[#e84e1b] shadow-xl" 
                    : "border-slate-100 hover:border-[#e84e1b]/50 hover:shadow-lg"
                )}
              >
                <div className="aspect-[16/9] overflow-hidden relative border-b border-slate-100">
                  <img 
                    src={safeImageSrc(post.image, FALLBACK_BLOG_IMAGE)} 
                    alt={post.title} 
                    width={1600}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <motion.div 
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: (idx % 3) * 0.1 + 0.3 }}
                    className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full text-[10px] font-bold text-slate-700 uppercase tracking-widest border border-slate-100"
                  >
                    {post.category || "Insight"}
                  </motion.div>
                </div>

                <div className="p-4 md:p-5 flex flex-col flex-grow">
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: (idx % 3) * 0.1 + 0.4 }}
                    className="text-[11px] font-black text-secondary uppercase tracking-widest mb-4"
                  >
                    {post.category || "Professional Article"}
                  </motion.div>

                  <h3 className={cn(
                    "text-[14px] md:text-[15px] font-black mb-2.5 line-clamp-2 transition-colors leading-tight",
                    isActive ? "text-[#e84e1b]" : "text-slate-900 group-hover:text-[#e84e1b]"
                  )}>
                    {post.title}
                  </h3>

                  <div 
                    className="text-[11px] md:text-[12px] text-slate-500 leading-5 mb-4 font-normal hyphenate no-word-cut whitespace-normal line-clamp-2"
                  >
                    {stripHtml(post.excerpt || post.desc || post.content || "")}
                  </div>

                  <div className="mt-auto pt-4 border-t border-slate-50 flex items-center justify-between">
                    <span className="text-[12px] font-black text-slate-900 flex items-center gap-2">
                      <UserIcon className="w-3.5 h-3.5 text-slate-400" />
                      {post.author}
                    </span>
                    <div 
                      className={cn(
                        "px-3 md:px-4 py-2 font-black text-[10px] rounded-xl transition-all flex items-center gap-2",
                        isActive ? "bg-[#e84e1b] text-white" : "bg-blue-50 text-secondary group-hover:bg-[#e84e1b] group-hover:text-white"
                      )}
                    >
                      Details
                      <ArrowIcon className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {visibleCount < allBlogs.length && (
          <div className="mt-16 flex justify-center">
            <button
              onClick={() => setVisibleCount(prev => prev + 3)}
              className="px-8 py-4 bg-white border-2 border-slate-100 text-slate-900 font-black text-[12px] uppercase tracking-widest rounded-xl hover:border-[#e84e1b] hover:text-[#e84e1b] transition-all cursor-pointer shadow-sm"
            >
              Load More Protocols
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
