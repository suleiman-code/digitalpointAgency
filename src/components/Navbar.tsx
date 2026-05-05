import { X, ArrowRight, Shield } from "lucide-react";
import { useState } from "react";
import { cn } from "../lib/utils";
import { motion, AnimatePresence } from "motion/react";

export default function Navbar({ onBlogClick, onHomeClick, onServicesClick, onAboutClick, onSectionClick, onAdminClick }: any) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-[100] h-20 bg-white/90 backdrop-blur-md border-b border-slate-100 flex items-center justify-between px-6 md:px-12">
        <div className="flex items-center gap-3 cursor-pointer shrink-0" onClick={onHomeClick}>
          <img
            src="/uploads/logo.png"
            alt="Digital Point"
            width={160}
            height={40}
            loading="lazy"
            decoding="async"
            className="h-12 md:h-[190px] w-auto object-contain transition-all duration-300"
          />
        </div>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-6 xl:gap-10 text-[12px] font-bold uppercase tracking-wider text-slate-600">
          <button onClick={onServicesClick} className="text-[12px] font-bold uppercase tracking-wider text-slate-600 hover:text-brand transition-colors border-none bg-transparent cursor-pointer whitespace-nowrap">Services</button>
          <button onClick={() => onSectionClick("process")} className="text-[12px] font-bold uppercase tracking-wider text-slate-600 hover:text-brand transition-colors border-none bg-transparent cursor-pointer whitespace-nowrap">Our Process</button>
          <button onClick={() => onSectionClick("results")} className="text-[12px] font-bold uppercase tracking-wider text-slate-600 hover:text-brand transition-colors border-none bg-transparent cursor-pointer whitespace-nowrap">Live Results</button>
          <button onClick={onBlogClick} className="text-[12px] font-bold uppercase tracking-wider text-slate-600 hover:text-brand transition-colors border-none bg-transparent cursor-pointer whitespace-nowrap">Blogs</button>
          <button onClick={onAboutClick} className="text-[12px] font-bold uppercase tracking-wider text-slate-600 hover:text-brand transition-colors border-none bg-transparent cursor-pointer whitespace-nowrap">About Us</button>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={onAdminClick}
            className="hidden lg:flex items-center gap-2 px-4 py-2 text-slate-500 hover:text-brand hover:bg-slate-50 transition-all rounded-full border border-slate-200 bg-white cursor-pointer shadow-sm group"
            title="Access Admin Control"
          >
            <Shield className="w-4 h-4 group-hover:scale-110 transition-transform" />
            <span className="text-[10px] font-black uppercase tracking-widest">Admin</span>
          </button>

          <button
            onClick={() => onSectionClick("contact")}
            className="hidden lg:flex items-center gap-2 px-5 py-2.5 text-[12px] font-black bg-secondary text-white uppercase tracking-wider hover:bg-brand transition-all rounded-[4px] whitespace-nowrap border-none cursor-pointer"
          >
            Free Audit
          </button>

          {!isOpen && (
            <button
              style={{ zIndex: 9999 }}
              className="lg:hidden p-3 text-slate-900 transition-all active:scale-95 flex items-center justify-center rounded-sm hover:bg-slate-100 border border-slate-200 touch-manipulation relative"
              onClick={(e) => {
                e.stopPropagation();
                setIsOpen(true);
              }}
              aria-label="Open menu"
            >
              <div className="flex flex-col justify-center items-center w-7 h-7 gap-1.5">
                <span className="w-full h-0.5 bg-slate-900 rounded-full" />
                <span className="w-full h-0.5 bg-slate-900 rounded-full" />
                <span className="w-full h-0.5 bg-slate-900 rounded-full" />
              </div>
            </button>
          )}
        </div>
      </nav>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ zIndex: 9998 }}
            className="fixed inset-0 lg:hidden bg-white flex flex-col p-8 pt-6 overflow-y-auto"
          >
            {/* Header in Menu */}
            <div className="flex items-center justify-between w-full mb-12">
              <img
                src="/uploads/logo.png"
                alt="Digital Point Logo"
                className="h-20 sm:h-24 md:h-32 w-auto object-contain"
              />
              <div className="flex items-center gap-3">
                <button
                  onClick={onAdminClick}
                  className="p-3 text-slate-400 hover:text-brand rounded-full border border-slate-100 bg-white shadow-sm flex items-center justify-center"
                >
                  <Shield className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-3 text-slate-900 hover:text-brand rounded-full border border-slate-100 bg-white shadow-sm flex items-center justify-center"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Navigation List */}
            <div className="flex flex-col space-y-2 mb-12">
              {[
                { label: "Services", action: () => onServicesClick() },
                { label: "Our Process", action: () => onSectionClick("process") },
                { label: "Live Results", action: () => onSectionClick("results") },
                { label: "Blogs", action: () => onBlogClick() },
                { label: "About Us", action: () => onAboutClick() },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="w-full"
                >
                  <button
                    onClick={() => {
                      item.action();
                      setIsOpen(false);
                    }}
                    className="group flex items-center justify-between w-full py-5 border-b border-slate-50 transition-all duration-300 bg-transparent border-none text-left cursor-pointer"
                  >
                    <span className="text-2xl font-black text-slate-900 group-hover:text-brand tracking-tighter uppercase">
                      {item.label}
                    </span>
                    <ArrowRight className="w-6 h-6 text-slate-200 group-hover:text-brand transition-colors" />
                  </button>
                </motion.div>
              ))}
            </div>

            {/* Footer Actions */}
            <div className="mt-auto pt-10">
              <button
                onClick={() => { onSectionClick("contact"); setIsOpen(false); }}
                className="flex items-center justify-center w-full py-6 bg-secondary text-white font-black text-lg uppercase tracking-[0.2em] rounded-sm shadow-2xl shadow-secondary/20 hover:bg-brand active:scale-[0.98] transition-all border-none cursor-pointer"
              >
                Free Audit
              </button>
              <p className="text-center mt-8 text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                Performance-Driven Systems Agency
              </p>
              <button
                onClick={() => {
                  onAdminClick();
                  setIsOpen(false);
                }}
                className="flex items-center justify-center gap-3 w-full mt-6 px-6 py-4 rounded-xl bg-slate-50 text-slate-900 border border-slate-100"
              >
                <Shield className="w-5 h-5 text-brand" />
                <span className="text-sm font-black uppercase tracking-widest">Studio Control</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
