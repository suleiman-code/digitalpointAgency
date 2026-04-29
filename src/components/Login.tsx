import React, { useState } from "react";
import { Lock, Mail, LogIn, Eye, EyeOff, HelpCircle, ArrowLeft, ShieldAlert } from "lucide-react";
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
      setMessage({ type: 'error', text: err.message || 'Authorization failed.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center p-6 font-sans relative overflow-hidden">
      {/* Light Aesthetic Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-brand/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[50%] h-[50%] bg-secondary/5 rounded-full blur-[120px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-[420px] relative z-10"
      >
        {/* Compact Clean Card */}
        <div className="bg-white border border-slate-200/60 p-8 md:p-10 rounded-[32px] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.05)] relative overflow-hidden">
          
          {/* Header & Logo */}
          <div className="flex flex-col items-center mb-8">
            <img 
              src="/uploads/logo.png" 
              alt="Digital Point Logo" 
              className="h-[80px] w-auto object-contain mb-6"
            />
            <div className="text-center">
              <h1 className="text-2xl font-black text-brand tracking-tighter uppercase mb-1">
                {mode === 'login' ? "Admin" : "Recovery"} <span className="text-secondary">Hub.</span>
              </h1>
              <p className="text-slate-400 text-[9px] font-black uppercase tracking-[0.2em]">
                Secure Agency Infrastructure
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email Field */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider ml-1">Email Identifier</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-brand transition-colors" />
                <input
                  type="email"
                  placeholder="admin@digitalpoint.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3 pl-11 pr-4 text-slate-900 font-bold placeholder:text-slate-400 focus:outline-none focus:border-brand/50 focus:bg-white transition-all text-sm"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            {mode === 'login' && (
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider ml-1">Security Key</label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-brand transition-colors" />
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3 pl-11 pr-11 text-slate-900 font-bold placeholder:text-slate-400 focus:outline-none focus:border-brand/50 focus:bg-white transition-all text-sm"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors border-none bg-transparent cursor-pointer p-1"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            )}

            {/* Notifications */}
            <AnimatePresence mode="wait">
              {message && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className={`flex items-center gap-3 p-3.5 rounded-xl border ${
                    message.type === 'error' 
                      ? 'bg-red-50 border-red-100 text-red-600' 
                      : 'bg-emerald-50 border-emerald-100 text-emerald-600'
                  }`}
                >
                  <ShieldAlert className="w-4 h-4 shrink-0" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">{message.text}</span>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex justify-center">
              <button
                type="submit"
                disabled={loading}
                className="px-8 py-2.5 bg-secondary text-white font-black uppercase tracking-[0.2em] text-[9px] rounded-xl hover:bg-secondary/90 active:bg-brand transition-colors shadow-md shadow-secondary/10 disabled:opacity-50 cursor-pointer border-none mt-2"
              >
                {loading ? "Verifying..." : mode === 'login' ? "Access Terminal" : "Reset Access"}
              </button>
            </div>
          </form>

          {/* Compact Footer Actions */}
          <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col items-center gap-3">
            <button
              onClick={() => mode === 'login' ? setMode('forgot') : setMode('login')}
              className="text-slate-500 hover:text-brand text-[10px] font-bold uppercase tracking-wider transition-colors border-none bg-transparent cursor-pointer"
            >
              {mode === 'login' ? "Forgot Security Key?" : "Back to Login"}
            </button>
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-slate-400 hover:text-slate-900 text-[10px] font-bold uppercase tracking-wider transition-all border-none bg-transparent cursor-pointer"
            >
              <ArrowLeft className="w-3 h-3" /> Return Home
            </button>
          </div>
        </div>

        {/* Branding Footer */}
        <p className="mt-8 text-center text-[9px] text-slate-400 font-bold uppercase tracking-[0.4em]">
          Digital Point Systems © 2026
        </p>
      </motion.div>
    </div>
  );
}
