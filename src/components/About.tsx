import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Heart, Globe, BarChart3, Rocket, MapPin, Phone, Mail } from 'lucide-react';
import FreeAuditForm from './FreeAuditForm';

interface AboutProps {
  onBack: () => void;
}

export default function About({ onBack }: AboutProps) {
  const stats = [
    { label: "Revenue Managed", value: "$50M+", icon: BarChart3 },
    { label: "Growth Protocols", value: "150+", icon: Rocket },
    { label: "Global Markets", value: "12+", icon: Globe },
    { label: "Partner Retention", value: "98%", icon: Heart }
  ];

  return (
    <div className="site-pt-nav min-h-screen bg-white pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-slate-400 hover:text-brand transition-colors mb-8 sm:mb-12 font-black text-[9px] sm:text-xs md:text-xs uppercase tracking-widest border-none bg-transparent cursor-pointer"
        >
          <ArrowLeft className="w-3 sm:w-4 h-3 sm:h-4" /> Return to Hub
        </button>

        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 md:gap-16 items-center mb-12 sm:mb-16 md:mb-20">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-left"
          >
            <span className="text-[9px] sm:text-[10px] md:text-[11px] font-black text-brand uppercase tracking-[0.2em] sm:tracking-[0.3em] mb-3 sm:mb-4 block">Digital Growth Studio</span>
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-slate-900 uppercase tracking-tighter leading-[0.9] mb-6 sm:mb-8">
              Engineered for <br /> <span className="text-secondary">Market</span> Domination.
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-slate-600 font-medium leading-relaxed mb-6 sm:mb-8 md:mb-10 max-w-xl">
              We deploy a high-performance suite of growth protocols engineered to command authority across the digital landscape:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 sm:gap-x-8 gap-y-2 sm:gap-y-3 mb-8 sm:mb-10 md:mb-12 max-w-xl">
              {[
                "SEO Services",
                "PPC/Paid Advertising",
                "Social Media Marketing",
                "Content Marketing",
                "Web Design & Development",
                "Email & SMS Marketing",
                "AI Services"
              ].map((service, i) => (
                <div key={i} className="flex items-center gap-2 sm:gap-3">
                  <div className="w-1 sm:w-1.5 h-1 sm:h-1.5 rounded-full bg-brand flex-shrink-0" />
                  <span className="text-xs sm:text-sm font-black text-slate-800 uppercase tracking-wide">{service}</span>
                </div>
              ))}
            </div>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-xl">
              Our architectural approach ensures surgical execution across every specialized discipline, transforming your digital presence into a revenue engine.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            <div
              className="aspect-square bg-slate-100 rounded-sm overflow-hidden relative shadow-2xl"
              style={{
                WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)',
                maskImage: 'linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)',
                WebkitMaskComposite: 'source-in',
                maskComposite: 'intersect'
              }}
            >
              <motion.img
                initial={{ scale: 1.1 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 1.5 }}
                src="/SEO.png"
                alt="SEO Strategy Visualization"
                className="w-full h-full object-cover transition-all duration-700"
              />
              <div className="absolute inset-0 bg-secondary/5 mix-blend-overlay" />
            </div>
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="absolute -top-10 -right-10 bg-slate-900 p-8 shadow-2xl rounded-sm hidden sm:block border-4 border-white"
            >
              <div className="text-4xl font-black text-secondary mb-1">99.9%</div>
              <div className="text-[10px] font-black text-white/70 uppercase tracking-widest">Efficiency Rating</div>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-slate-50 p-8 rounded-sm border border-slate-100 text-center"
            >
              <stat.icon className="w-8 h-8 text-brand mx-auto mb-4" />
              <div className="text-3xl font-black text-slate-900 mb-1">{stat.value}</div>
              <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Connect Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16 border-y border-slate-100 py-12">
          <div className="flex items-center gap-6 group">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-brand border border-slate-100 group-hover:bg-brand group-hover:text-white transition-all shrink-0">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Performance Inquiry</div>
              <a href="mailto:info@digitalpointllc.com" className="text-lg font-black text-slate-900 hover:text-brand transition-colors no-underline">info@digitalpointllc.com</a>
            </div>
          </div>

          <div className="flex items-center gap-6 group">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-brand border border-slate-100 group-hover:bg-brand group-hover:text-white transition-all shrink-0">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Priority Support</div>
              <a href="tel:+12674523317" className="text-lg font-black text-slate-900 hover:text-brand transition-colors no-underline">+1 267 452 3317</a>
            </div>
          </div>

          <div className="flex items-center gap-6 group">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-brand border border-slate-100 group-hover:bg-brand group-hover:text-white transition-all shrink-0">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Agency HQ</div>
              <div className="text-sm font-black text-slate-900 uppercase leading-tight">325 CHESTNUT ST SUITE 876 #232, PHILADELPHIA, PA 19106</div>
            </div>
          </div>
        </div>

        {/* Free Audit Section */}
        <div className="mb-20">
          <FreeAuditForm />
        </div>
      </div>
    </div>
  );
}
