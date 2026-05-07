import { X, ArrowRight, Shield, ArrowLeft } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const navLinkClass =
  "rounded-md px-2 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-600 transition-colors hover:bg-slate-100 hover:text-brand md:px-2.5 md:py-1.5 xl:text-[11px]";

export default function Navbar({ onBlogClick, onHomeClick, onServicesClick, onAboutClick, onSectionClick, onAdminClick, onFreeAuditClick, currentPage }: any) {
  const [isOpen, setIsOpen] = useState(false);
  const isHome = currentPage === "home";

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-[100] min-w-0 border-b border-slate-100 bg-white/95 backdrop-blur-sm shadow-xs">
        <div className="flex min-h-14 w-full max-w-none items-center px-3 sm:px-4 md:px-5 lg:px-6 xl:px-8">
          <div className="grid w-full min-w-0 grid-cols-[1fr_auto] items-center gap-2 sm:gap-3 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:gap-4 xl:gap-5">
            {/* Logo + Back indicator */}
            <div className="flex min-w-0 justify-start items-center gap-2">
              {!isHome && (
                <motion.div
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center shrink-0"
                >
                  <ArrowLeft className="w-3.5 h-3.5 text-slate-400" />
                </motion.div>
              )}
              <button
                type="button"
                onClick={onHomeClick}
                className="flex min-w-0 items-center border-none bg-transparent p-0 text-left cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 rounded-md"
                aria-label="Digital Point Home"
              >
                <img
                  src="/uploads/logo.png"
                  alt="Digital Point"
                  width={720}
                  height={192}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  className="h-20 md:h-28 w-auto max-w-full shrink-0 object-contain object-left transition-opacity hover:opacity-90"
                />
              </button>
            </div>

            {/* Desktop links — visually centered */}
            <nav
              aria-label="Primary"
              className="hidden min-w-0 items-center justify-center gap-0.5 lg:flex xl:gap-1"
            >
              <button type="button" onClick={onServicesClick} className={`${navLinkClass} border-none bg-transparent cursor-pointer whitespace-nowrap`}>
                Services
              </button>
              <button type="button" onClick={() => onSectionClick("process")} className={`${navLinkClass} border-none bg-transparent cursor-pointer whitespace-nowrap`}>
                Our Process
              </button>
              <button type="button" onClick={() => onSectionClick("results")} className={`${navLinkClass} border-none bg-transparent cursor-pointer whitespace-nowrap`}>
                Live Results
              </button>
              <button type="button" onClick={onBlogClick} className={`${navLinkClass} border-none bg-transparent cursor-pointer whitespace-nowrap`}>
                Blogs
              </button>
              <button type="button" onClick={onAboutClick} className={`${navLinkClass} border-none bg-transparent cursor-pointer whitespace-nowrap`}>
                About Us
              </button>
            </nav>

            {/* Actions */}
            <div className="flex shrink-0 items-center justify-end gap-1.5 sm:gap-2 lg:gap-3">
              <button
                type="button"
                onClick={onAdminClick}
                className="hidden lg:inline-flex items-center gap-1 rounded-full border border-slate-200/90 bg-white px-2.5 py-1 text-slate-500 shadow-sm transition-all hover:border-secondary/40 hover:bg-slate-50 hover:text-brand cursor-pointer group"
                title="Access Admin Control"
              >
                <Shield className="h-3 w-3 transition-transform group-hover:scale-110 sm:h-3.5 sm:w-3.5" aria-hidden />
                <span className="text-[8px] font-black uppercase tracking-[0.14em] xl:text-[9px]">Admin</span>
              </button>

              <button
                type="button"
                onClick={() => onFreeAuditClick ? onFreeAuditClick() : onSectionClick("contact")}
                className="hidden lg:inline-flex items-center gap-1.5 rounded-full border-none bg-gradient-to-br from-secondary to-[#35a0b0] px-3.5 py-1.5 text-[9px] font-black uppercase tracking-[0.1em] text-white shadow-md shadow-secondary/25 transition-all hover:from-brand hover:to-[#c73d15] hover:shadow-lg hover:shadow-brand/20 cursor-pointer whitespace-nowrap active:scale-[0.98] xl:px-4 xl:text-[10px]"
              >
                Free Audit
              </button>

              {!isOpen && (
                <button
                  type="button"
                  style={{ zIndex: 9999 }}
                  className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200/90 bg-white text-slate-900 shadow-sm transition-all hover:border-slate-300 hover:bg-slate-50 active:scale-95 lg:hidden touch-manipulation"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsOpen(true);
                  }}
                  aria-label="Open menu"
                  aria-expanded={isOpen}
                >
                  <span className="flex w-5 flex-col gap-1.5">
                    <span className="h-0.5 w-full rounded-full bg-slate-800" />
                    <span className="h-0.5 w-full rounded-full bg-slate-800" />
                    <span className="h-0.5 w-full rounded-full bg-slate-800" />
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ zIndex: 9998 }}
            className="fixed inset-0 flex flex-col overflow-y-auto bg-white p-4 pt-4 lg:hidden"
          >
            <div className="mb-8 flex w-full items-center justify-between gap-3">
              <img src="/uploads/logo.png" alt="Digital Point Logo" width={720} height={192} className="h-20 md:h-28 w-auto object-contain" />
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={onAdminClick}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-100 bg-white text-slate-400 shadow-sm transition-colors hover:border-secondary/30 hover:text-brand"
                  aria-label="Admin"
                >
                  <Shield className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-100 bg-white text-slate-900 shadow-sm transition-colors hover:text-brand"
                  aria-label="Close menu"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
            </div>

            <div className="mb-8 flex flex-col divide-y divide-slate-100">
              {[
                { label: "Services", action: () => onServicesClick() },
                { label: "Our Process", action: () => onSectionClick("process") },
                { label: "Live Results", action: () => onSectionClick("results") },
                { label: "Blogs", action: () => onBlogClick() },
                { label: "About Us", action: () => onAboutClick() },
              ].map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04 }}
                  className="w-full"
                >
                  <button
                    type="button"
                    onClick={() => {
                      item.action();
                      setIsOpen(false);
                    }}
                    className="group flex w-full cursor-pointer items-center justify-between border-none bg-transparent py-3 text-left transition-colors hover:bg-slate-50/60"
                  >
                    <span className="text-lg font-black uppercase tracking-tight text-slate-900 transition-colors group-hover:text-brand">
                      {item.label}
                    </span>
                    <ArrowRight className="h-4 w-4 text-slate-300 transition-colors group-hover:text-brand" aria-hidden />
                  </button>
                </motion.div>
              ))}
            </div>

            <div className="mt-auto space-y-3 pb-4 pt-4">
              <button
                type="button"
                onClick={() => {
                  if (onFreeAuditClick) onFreeAuditClick(); else onSectionClick("contact");
                  setIsOpen(false);
                }}
                className="flex w-full cursor-pointer items-center justify-center rounded-lg border-none bg-gradient-to-br from-secondary to-[#35a0b0] py-4 text-xs font-black uppercase tracking-[0.12em] text-white shadow-lg shadow-secondary/25 transition-all hover:from-brand hover:to-[#c73d15] active:scale-[0.99]"
              >
                Free Audit
              </button>
              <p className="text-center text-[9px] font-bold uppercase tracking-[0.15em] text-slate-400">
                Performance-Driven Systems Agency
              </p>
              <button
                type="button"
                onClick={() => {
                  onAdminClick();
                  setIsOpen(false);
                }}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-slate-100 bg-slate-50 px-4 py-3 text-slate-900 transition-colors hover:border-slate-200 hover:bg-slate-100"
              >
                <Shield className="h-4 w-4 text-brand" aria-hidden />
                <span className="text-xs font-black uppercase tracking-[0.15em]">Admin Access</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
