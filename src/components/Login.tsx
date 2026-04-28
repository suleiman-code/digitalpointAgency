import React, { useState } from "react";
import { Lock, ShieldCheck, Mail, LogIn, Eye, EyeOff, HelpCircle, ArrowLeft, ShieldAlert, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { supabase } from "../lib/supabase";

type AuthMode = 'login' | 'forgot';

export default function Login({ onLogin, onBack }: { onLogin: () => void, onBack: () => void }) {
  const [mode, setMode] = useState<AuthMode>('login');
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'error' | 'success', text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      if (mode === 'login') {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        onLogin();
      } else if (mode === 'forgot') {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (error) throw error;
        setMessage({ type: 'success', text: 'Recovery instructions sent to administrator email.' });
      }
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message || 'Authorization failed. Protocol denied.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center p-6 font-sans relative overflow-hidden">
      {/* Spotlight Background Effect */}
      <div className="absolute inset-0 z-0">
        {/* Central Spotlight */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100%] h-[100%] bg-secondary/10 rounded-full blur-[160px] opacity-60" />
        
        {/* Subtle Brand Accents */}
        <div className="absolute top-0 right-0 w-[40%] h-[40%] bg-secondary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[40%] h-[40%] bg-brand/5 rounded-full blur-[120px]" />
        
        {/* Grainy Texture for Premium Look */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-[0.05] pointer-events-none" />
        
        {/* Deep Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#020617]/80 via-transparent to-[#020617]/80" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-lg relative z-10"
      >
        <div className="bg-white/[0.03] backdrop-blur-2xl border border-white/10 p-8 md:p-12 rounded-[40px] shadow-[0_0_100px_-20px_rgba(75,194,211,0.15)] relative overflow-hidden group">
          {/* Internal Glow */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 blur-3xl rounded-full" />
          
          {/* Logo & Header */}
          <div className="flex flex-col items-center mb-12">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="mb-8"
            >
              <img 
                src="/uploads/logo.png" 
                alt="Digital Point Logo" 
                className="h-[120px] md:h-[150px] w-auto object-contain drop-shadow-[0_0_20px_rgba(75,194,211,0.3)]"
              />
            </motion.div>
            
            <div className="text-center space-y-3">
              <h1 className="text-3xl md:text-4xl font-black text-white tracking-tighter uppercase leading-none">
                {mode === 'login' ? "Admin Terminal" : "Recovery Mode"}
              </h1>
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 bg-secondary/10 rounded-full border border-secondary/20 shadow-inner">
                <Sparkles className="w-3.5 h-3.5 text-secondary animate-pulse" />
                <p className="text-secondary text-[10px] font-black uppercase tracking-[0.25em]">
                  Secure Authorization Layer
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-4">Administrator Email</label>
              <div className="relative group">
                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-secondary transition-colors" />
                <input
                  type="email"
                  placeholder="admin@digitalpoint.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/[0.05] border border-white/10 rounded-2xl py-5 pl-14 pr-6 text-white font-bold placeholder:text-slate-600 focus:outline-none focus:border-secondary/40 focus:bg-white/[0.08] transition-all duration-300 shadow-inner"
                  required
                />
              </div>
            </div>

            {mode === 'login' && (
              <div className="space-y-2">
                <div className="flex justify-between items-center px-4">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Secure Password</label>
                </div>
                <div className="relative group">
                  <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-secondary transition-colors" />
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-white/[0.05] border border-white/10 rounded-2xl py-5 pl-14 pr-14 text-white font-bold placeholder:text-slate-600 focus:outline-none focus:border-secondary/40 focus:bg-white/[0.08] transition-all duration-300 shadow-inner"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors border-none bg-transparent cursor-pointer p-1"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>
            )}

            <AnimatePresence mode="wait">
              {message && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className={`flex items-center gap-3 p-5 rounded-2xl border ${
                    message.type === 'error' 
                      ? 'bg-red-500/10 border-red-500/20 text-red-400' 
                      : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                  }`}
                >
                  <ShieldAlert className="w-5 h-5 shrink-0" />
                  <span className="text-[11px] font-bold uppercase tracking-wider leading-relaxed">{message.text}</span>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex justify-center">
              <button
                type="submit"
                disabled={loading}
                className="group relative overflow-hidden rounded-full p-px font-black uppercase tracking-[0.2em] text-white shadow-lg transition-all active:scale-[0.98] disabled:opacity-50 cursor-pointer border-none"
              >
                <div className="absolute inset-0 bg-secondary transition-all group-hover:bg-brand transition-all duration-300" />
                <div className="relative flex items-center justify-center gap-3 py-2.5 px-10 bg-transparent text-[10px]">
                  {loading ? "Verifying..." : mode === 'login' ? "Login" : "Request Reset"}
                  {!loading && (mode === 'login' ? <LogIn className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" /> : <HelpCircle className="w-3.5 h-3.5" />)}
                </div>
              </button>
            </div>
          </form>

          {/* Footer Actions */}
          <div className="mt-12 space-y-8 flex flex-col items-center">
            {mode === 'login' ? (
              <button
                onClick={() => { setMode('forgot'); setMessage(null); }}
                className="text-slate-500 hover:text-secondary text-[10px] font-black uppercase tracking-[0.2em] transition-colors border-none bg-transparent cursor-pointer flex items-center gap-2"
              >
                Reset Access Protocol
              </button>
            ) : (
              <button
                onClick={() => { setMode('login'); setMessage(null); }}
                className="flex items-center gap-2 text-slate-500 hover:text-white text-[10px] font-black uppercase tracking-[0.2em] transition-colors border-none bg-transparent cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" /> Return to Terminal
              </button>
            )}

            <div className="w-full pt-8 border-t border-white/5 flex justify-center">
              <button
                onClick={onBack}
                className="flex items-center gap-2 text-slate-600 hover:text-brand text-[9px] font-black uppercase tracking-[0.25em] transition-all border-none bg-transparent cursor-pointer"
              >
                <ArrowLeft className="w-3 h-3" /> Return Home
              </button>
            </div>
          </div>
        </div>

        {/* Security Tag */}
        <div className="mt-10 text-center space-y-2">
          <p className="text-[10px] text-slate-600 font-black uppercase tracking-[0.4em]">
            Classified Digital Point Infrastructure
          </p>
          <div className="flex items-center justify-center gap-2 opacity-30">
            <ShieldCheck className="w-3 h-3 text-secondary" />
            <div className="w-1.5 h-1.5 rounded-full bg-slate-800" />
            <div className="w-1.5 h-1.5 rounded-full bg-slate-800" />
            <div className="w-1.5 h-1.5 rounded-full bg-slate-800" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
