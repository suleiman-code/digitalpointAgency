import React, { useState } from "react";
import { Lock, ShieldCheck, Mail, LogIn, Eye, EyeOff, HelpCircle, ArrowLeft, ShieldAlert } from "lucide-react";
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
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        
        // Optional: Add specific admin check here if needed
        // For now, successful login is considered admin since signup is disabled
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
    <div className="min-h-screen bg-[#0a0c14] flex items-center justify-center p-6 font-sans">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-secondary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/5 rounded-full blur-[120px]" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03]" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="bg-slate-900/40 backdrop-blur-3xl border border-white/5 p-10 rounded-3xl shadow-2xl">
          {/* Admin Lock Header */}
          <div className="flex flex-col items-center mb-10">
            <div className="relative mb-8">
              <div className="w-20 h-20 bg-gradient-to-tr from-secondary to-secondary/60 rounded-2xl flex items-center justify-center shadow-2xl shadow-secondary/20 rotate-3 group-hover:rotate-0 transition-transform">
                <ShieldCheck className="w-10 h-10 text-white" />
              </div>
              <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-slate-900 border border-white/10 rounded-full flex items-center justify-center shadow-xl">
                <Lock className="w-3 h-3 text-secondary" />
              </div>
            </div>
            
            <h1 className="text-2xl font-black text-white tracking-tighter uppercase mb-2">
              {mode === 'login' ? "Admin Terminal" : "Recovery Mode"}
            </h1>
            <div className="flex items-center gap-2 px-3 py-1 bg-secondary/10 rounded-full border border-secondary/20">
              <div className="w-1.5 h-1.5 bg-secondary rounded-full animate-pulse" />
              <p className="text-secondary text-[8px] font-black uppercase tracking-[0.2em]">
                Secure Authorization Layer
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 text-left">
            <div className="space-y-1.5">
              <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-1">Administrator Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600" />
                <input
                  type="email"
                  placeholder="admin@digitalpoint.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/[0.03] border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white font-bold placeholder:text-slate-700 focus:outline-none focus:border-secondary/50 focus:bg-white/[0.05] transition-all"
                  required
                />
              </div>
            </div>

            {mode === 'login' && (
              <div className="space-y-1.5">
                <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-1">Secure Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600" />
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-white/[0.03] border border-white/10 rounded-xl py-4 pl-12 pr-12 text-white font-bold placeholder:text-slate-700 focus:outline-none focus:border-secondary/50 focus:bg-white/[0.05] transition-all"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-600 hover:text-slate-400 transition-colors border-none bg-transparent cursor-pointer p-1"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            )}

            <AnimatePresence mode="wait">
              {message && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex items-center gap-3 p-4 rounded-xl border ${
                    message.type === 'error' 
                      ? 'bg-red-500/10 border-red-500/20 text-red-400' 
                      : 'bg-green-500/10 border-green-500/20 text-green-400'
                  }`}
                >
                  <ShieldAlert className="w-4 h-4 shrink-0" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">{message.text}</span>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-secondary hover:bg-secondary/90 active:scale-[0.98] disabled:opacity-50 text-white py-5 rounded-xl font-black text-xs uppercase tracking-[0.3em] transition-all flex items-center justify-center gap-3 border-none cursor-pointer shadow-xl shadow-secondary/10 mt-2"
            >
              {loading ? "Verifying..." : mode === 'login' ? "Login" : "Request Reset"}
              {!loading && (mode === 'login' ? <LogIn className="w-4 h-4" /> : <HelpCircle className="w-4 h-4" />)}
            </button>
          </form>

          {/* Controls */}
          <div className="mt-10 flex flex-col items-center gap-6">
            {mode === 'login' ? (
              <button
                onClick={() => { setMode('forgot'); setMessage(null); }}
                className="text-slate-500 hover:text-white text-[9px] font-black uppercase tracking-[0.2em] transition-colors border-none bg-transparent cursor-pointer"
              >
                Forget Password
              </button>
            ) : (
              <button
                onClick={() => { setMode('login'); setMessage(null); }}
                className="flex items-center gap-2 text-slate-500 hover:text-white text-[9px] font-black uppercase tracking-[0.2em] transition-colors border-none bg-transparent cursor-pointer"
              >
                <ArrowLeft className="w-3 h-3" /> Return to Terminal
              </button>
            )}

            <div className="w-full pt-6 border-t border-white/5 flex justify-center">
              <button
                onClick={onBack}
                className="text-slate-600 hover:text-secondary text-[9px] font-black uppercase tracking-[0.2em] transition-colors border-none bg-transparent cursor-pointer"
              >
                Return Home
              </button>
            </div>
          </div>
        </div>

        {/* Security Footer */}
        <p className="mt-8 text-center text-[8px] text-slate-700 font-black uppercase tracking-[0.3em]">
          Classified Digital Point Infrastructure <br />
          Unauthorized access is strictly monitored
        </p>
      </motion.div>
    </div>
  );
}
