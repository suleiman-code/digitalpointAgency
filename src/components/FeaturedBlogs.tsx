import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { ArrowRight, Calendar, ChevronDown, Bookmark } from "lucide-react";
import { blogPosts } from "./Blogs";
import { cn } from "../lib/utils";

export default function FeaturedBlogs({ onBlogClick }: { onBlogClick: (id: number) => void }) {
  const [allBlogs, setAllBlogs] = useState<any[]>([]);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await fetch("/api/blogs");
        const data = await res.json();
        if (data && data.length > 0) {
          setAllBlogs(data);
        } else {
          setAllBlogs(blogPosts);
        }
      } catch (e) {
        setAllBlogs(blogPosts);
      }
    };
    fetchBlogs();
  }, []);

  const visibleBlogs = showAll ? allBlogs : allBlogs.slice(0, 6);

  return (
    <section id="insights" className="py-16 md:py-24 lg:py-32 bg-white relative overflow-hidden">
      <div className="container px-4 sm:px-6 mx-auto">
        <div className="max-w-4xl mx-auto text-center mb-12 md:mb-20 lg:mb-24">
          <div className="text-brand text-[10px] sm:text-[12px] font-black uppercase tracking-[0.3em] mb-3 sm:mb-4">Latest Intelligence</div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[56px] font-black text-slate-900 tracking-tighter leading-tight mb-4 sm:mb-6 lg:mb-8">
            Strategic Knowledge <span className="text-brand">Hub.</span>
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-slate-500 font-bold max-w-2xl mx-auto px-2">
            Deep-dives into the technical architecture of high-performance marketing
            systems and enterprise scaling protocols.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-12">
          {visibleBlogs.map((post, idx) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: (idx % 3) * 0.1 }}
              viewport={{ once: true }}
              onClick={() => onBlogClick(post.id)}
              className="group bg-white border border-slate-100 rounded-sm overflow-hidden card-shadow-hover flex flex-col h-full cursor-pointer transition-all duration-500 hover:border-brand/30"
            >
              <div className="aspect-[16/9] overflow-hidden relative">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-transparent transition-colors duration-500" />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-sm text-[9px] font-black uppercase tracking-widest text-slate-900 border border-slate-100 flex items-center gap-2">
                  <Bookmark className="w-3 h-3 text-brand" />
                  {post.category}
                </div>
              </div>
              <div className="p-6 sm:p-8 lg:p-10 flex flex-col flex-grow">
                <div className="flex items-center gap-4 text-[10px] font-bold text-slate-400 border-b border-slate-50 pb-4 mb-4 sm:mb-6 uppercase tracking-wider">
                  <span className="flex items-center gap-2"><Calendar className="w-3 h-3 text-brand" /> {post.date}</span>
                </div>
                <h3 className="text-base sm:text-lg lg:text-xl font-bold text-slate-900 mb-4 sm:mb-6 group-hover:text-brand transition-colors leading-tight">
                  {post.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed mb-6 sm:mb-10 font-medium line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="mt-auto pr-4 sm:pr-6 flex items-center justify-between group/read">
                  <span className="text-[10px] font-black uppercase tracking-widest text-brand group-hover/read:tracking-[0.15em] transition-all flex items-center gap-2">
                    Access Insight
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 sm:mt-12 lg:mt-16 flex flex-col items-center">
          {!showAll && blogPosts.length > 6 && (
            <button
              onClick={() => setShowAll(true)}
              className="flex items-center gap-3 px-8 sm:px-10 lg:px-12 py-4 sm:py-5 bg-white border-2 border-slate-900 text-slate-900 font-black text-xs sm:text-sm uppercase tracking-widest hover:bg-slate-900 hover:text-white transition-all group"
            >
              VIEW MORE BLOGS
              <ChevronDown className="w-4 sm:w-5 h-4 sm:h-5 group-hover:translate-y-1 transition-transform" />
            </button>
          )}

          {showAll && (
            <div className="w-full mt-12 sm:mt-16 lg:mt-20 p-6 sm:p-8 lg:p-12 bg-slate-50 rounded-sm border-2 border-dashed border-slate-200 text-center">
              <h3 className="text-xl font-black text-slate-900 mb-2">Want Custom Insights?</h3>
              <p className="text-slate-500 font-bold text-sm mb-8">Our strategy team releases deep-dives weekly for select partners.</p>
              <button 
                onClick={() => onBlogClick(0)}
                className="px-10 py-5 bg-brand text-white font-black text-sm uppercase tracking-widest hover:bg-slate-900 transition-all rounded-sm"
              >
                Join Private Protocol
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
