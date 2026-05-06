import { useState, useEffect, useRef, useMemo } from "react";
import { ArrowRight, Calendar, User, ArrowLeft, Bookmark, X, Maximize2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn, sanitizeHtml, stripHtml, getRichContentParts, safeImageSrc, FALLBACK_BLOG_IMAGE } from "../lib/utils";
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

  const blogContentParts = useMemo(
    () =>
      activePost
        ? getRichContentParts(activePost)
        : { showExcerpt: false, excerptHtml: "", mainHtml: "" },
    [activePost]
  );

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
    <div className="site-pt-nav min-h-screen min-w-0 overflow-x-hidden bg-slate-50 pb-12 md:pb-16">
      <AnimatePresence>
        {isReading && activePost && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="blog-reader-shell fixed inset-0 z-[100] min-w-0 overflow-x-hidden overflow-y-auto overscroll-y-contain bg-white"
          >
            <button
              type="button"
              onClick={() => setIsReading(false)}
              className="group fixed left-4 top-[calc(var(--site-nav-height)+0.5rem)] z-[160] flex cursor-pointer items-center gap-2 rounded-full border border-slate-200/90 bg-white/95 px-3 py-2 text-[9px] font-bold uppercase tracking-widest text-slate-600 shadow-sm backdrop-blur-sm transition-colors hover:text-brand sm:left-8 sm:top-[calc(var(--site-nav-height)+0.75rem)] sm:text-[10px] md:text-xs"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <span className="hidden sm:inline">Back to Insights</span>
              <span className="sm:hidden">Back</span>
            </button>
            <div className="mx-auto box-border w-full min-w-0 max-w-[min(100%,52rem)] px-5 py-24 sm:px-8 sm:py-12 md:px-10 md:py-16 lg:py-20">

              <div className="relative mx-auto mb-10 max-w-full min-w-0 sm:mb-14 md:mb-20">
                <div
                  className="w-full h-[200px] sm:h-[280px] md:h-[350px] lg:h-[400px] rounded-lg sm:rounded-xl md:rounded-2xl overflow-hidden shadow-lg md:shadow-xl bg-slate-50 border border-slate-100 cursor-zoom-in relative group"
                  onClick={() => setIsFullscreenImage(true)}
                >
                  <img
                    src={safeImageSrc(activePost.image, FALLBACK_BLOG_IMAGE)}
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
                      src={safeImageSrc(activePost.image, FALLBACK_BLOG_IMAGE)}
                      alt={activePost.title}
                      className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                      referrerPolicy="no-referrer"
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              <article className="blog-reader-article mx-auto w-full min-w-0 max-w-[42rem] px-0 py-8 sm:py-10 md:py-12">
                <div className="mb-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-[11px] font-bold uppercase tracking-[0.14em] text-secondary sm:mb-10 sm:text-xs">
                  <span className="break-words">{activePost.category}</span>
                  <span className="hidden h-1 w-1 shrink-0 rounded-full bg-slate-300 sm:inline-block" aria-hidden />
                  <span className="text-slate-500">{activePost.date}</span>
                  <span className="hidden h-1 w-1 shrink-0 rounded-full bg-slate-300 sm:inline-block" aria-hidden />
                  <span className="break-words text-slate-600 normal-case tracking-normal">By {activePost.author}</span>
                </div>

                <h1 className="mb-10 text-balance text-2xl font-extrabold leading-[1.15] tracking-tight text-[#111827] sm:mb-12 sm:text-3xl md:text-[2.125rem] md:leading-[1.2] lg:text-4xl">
                  {activePost.title}
                </h1>

                <div className="prose prose-slate article-rich-text blog-reading-prose w-full min-w-0 max-w-full overflow-x-auto">
                  {blogContentParts.showExcerpt && (
                    <div
                      className="blog-reader-lead mb-10 border-l-[3px] border-secondary py-1 pl-5 pr-2 text-[1.0625rem] font-medium leading-[1.65] text-[#374151] sm:mb-12 sm:pl-6 sm:text-lg [&_*]:text-left [&_p]:mb-0"
                      dangerouslySetInnerHTML={{ __html: sanitizeHtml(blogContentParts.excerptHtml) }}
                    />
                  )}
                  {blogContentParts.mainHtml ? (
                    <div
                      className="[&_.ql-editor]:p-0"
                      dangerouslySetInnerHTML={{ __html: sanitizeHtml(blogContentParts.mainHtml) }}
                    />
                  ) : null}
                </div>
              </article>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!isReading && (
        <button
          type="button"
          onClick={onBack}
          className="group fixed left-4 top-[calc(var(--site-nav-height)+0.5rem)] z-[160] flex cursor-pointer items-center gap-2 rounded-full border border-slate-200/90 bg-white/95 px-3 py-2 text-[9px] font-bold uppercase tracking-widest text-slate-600 shadow-sm backdrop-blur-sm transition-colors hover:text-brand sm:left-8 sm:top-[calc(var(--site-nav-height)+0.75rem)] sm:text-[10px] md:text-xs"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          <span className="hidden sm:inline">Digital Point Home</span>
          <span className="sm:hidden">Home</span>
        </button>
      )}

      <div className="mx-auto min-w-0 max-w-[1180px] overflow-x-hidden px-4 sm:px-5 md:px-6">
        <div className="mb-10 sm:mb-12 md:mb-14">
          <div className="text-secondary text-[9px] sm:text-[10px] md:text-[12px] font-bold uppercase tracking-widest mb-2 sm:mb-3 md:mb-4 text-center">Insights & Protocol</div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-extrabold tracking-tight text-slate-900 mb-4 sm:mb-5 md:mb-6 text-center">The nexus <span className="text-secondary">Insights.</span></h1>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-3 overflow-x-hidden sm:grid-cols-2 sm:gap-4 md:gap-5 lg:grid-cols-3 lg:gap-6">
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
                  "group flex h-full cursor-pointer flex-col overflow-hidden rounded-xl border bg-white shadow-sm transition-all duration-300 hover:shadow-md",
                  isActive ? "ring-2 ring-brand ring-offset-2 border-brand" : "border-sky-100"
                )}
              >
                <div className="relative aspect-[16/9] shrink-0 overflow-hidden border-b border-slate-100">
                  <img 
                    src={safeImageSrc(post.image, FALLBACK_BLOG_IMAGE)} 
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

                <div className="flex shrink-0 items-start justify-between gap-2 border-b border-slate-100 bg-slate-50/50 p-3 sm:items-center sm:p-3.5">
                  <div className="flex min-w-0 flex-1 items-start gap-2 sm:items-center sm:gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white shadow-sm sm:h-9 sm:w-9">
                      <Bookmark className="h-3.5 w-3.5 text-slate-400 sm:h-4 sm:w-4" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="line-clamp-2 break-words text-[13px] font-black leading-snug tracking-tight text-slate-900 md:text-sm lg:text-[15px]">{post.title}</h3>
                      <div className="mt-0.5 text-[9px] font-black uppercase tracking-widest text-secondary sm:text-[8px]">{post.category}</div>
                    </div>
                  </div>
                </div>
                <div className="flex min-h-0 flex-1 flex-col p-3 sm:p-3.5">
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="mb-2 text-[8px] font-black uppercase tracking-widest text-secondary sm:mb-3 sm:text-[9px]"
                  >
                    {post.category || "Professional Article"}
                  </motion.div>

                  <div className="mb-3 flex-1 text-[11px] leading-relaxed text-slate-600 break-words hyphens-auto line-clamp-4 [overflow-wrap:anywhere] sm:mb-4 sm:line-clamp-3 sm:text-xs sm:leading-relaxed md:text-[13px]">
                    {stripHtml(post.excerpt || post.desc || post.content || "")}
                  </div>

                  <div className="mt-auto flex shrink-0 items-center justify-between gap-2 border-t border-slate-50 pt-3 sm:pt-3.5">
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
