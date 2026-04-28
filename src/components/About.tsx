import React from 'react';
import { motion } from 'motion/react';
import { Target, Users, Shield, Zap, ArrowLeft, Trophy, Heart, Globe } from 'lucide-react';

interface AboutProps {
  onBack: () => void;
}

export default function About({ onBack }: AboutProps) {
  const stats = [
    { label: "Successful Projects", value: "250+", icon: Trophy },
    { label: "Expert Personnel", value: "45+", icon: Users },
    { label: "Global Reach", value: "12+", icon: Globe },
    { label: "Happy Partners", value: "100%", icon: Heart }
  ];

  const values = [
    {
      title: "Data-Driven Precision",
      desc: "We don't guess. Every strategy is backed by deep analytics and performance metrics to ensure maximum ROI.",
      icon: Target,
      color: "text-secondary"
    },
    {
      title: "Enterprise Security",
      desc: "Your data and reputation are protected by our advanced security protocols and ethical marketing standards.",
      icon: Shield,
      color: "text-blue-500"
    },
    {
      title: "Rapid Execution",
      desc: "In the digital age, speed is everything. We deploy high-performance systems with lightning fast turnaround.",
      icon: Zap,
      color: "text-amber-500"
    }
  ];

  return (
    <div className="min-h-screen bg-white pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-400 hover:text-secondary transition-colors mb-8 font-black text-xs uppercase tracking-widest border-none bg-transparent cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Return to Hub
        </button>

        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-left"
          >
            <span className="text-[10px] font-black text-secondary uppercase tracking-[0.3em] mb-4 block">Our Origin Story</span>
            <h1 className="text-5xl sm:text-7xl font-black text-slate-900 uppercase tracking-tighter leading-[0.9] mb-8">
              Architecting <br /> <span className="text-secondary">Digital</span> Superiority.
            </h1>
            <p className="text-lg text-slate-600 font-medium leading-relaxed mb-8 max-w-xl">
              Founded in 2018, Digital Point emerged as a response to the chaotic landscape of traditional marketing. We saw a need for a more technical, surgical approach to digital growth.
            </p>
            <p className="text-slate-500 leading-relaxed mb-12 max-w-xl">
              Today, we are a high-performance agency that combines software engineering principles with advanced psychology to build marketing systems that don't just "advertise"—they dominate.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            <div className="aspect-square bg-slate-100 rounded-sm overflow-hidden relative shadow-2xl">
              <motion.img 
                initial={{ scale: 1.1 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 1.5 }}
                src="/about.png" 
                alt="Our Team"
                className="w-full h-full object-cover transition-all duration-700"
              />
              <div className="absolute inset-0 bg-secondary/10 mix-blend-overlay" />
            </div>
            {/* Floating Monitoring Badge */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="absolute -top-10 -right-10 bg-secondary p-8 shadow-2xl rounded-sm hidden sm:block"
            >
              <div className="text-4xl font-black text-white mb-1">24/7</div>
              <div className="text-[10px] font-black text-white/70 uppercase tracking-widest">System Monitoring</div>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-32">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-slate-50 p-8 rounded-sm border border-slate-100 text-center"
            >
              <stat.icon className="w-8 h-8 text-secondary mx-auto mb-4" />
              <div className="text-3xl font-black text-slate-900 mb-1">{stat.value}</div>
              <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Values Section */}
        <div className="bg-secondary/10 rounded-sm p-12 sm:p-20 text-center relative overflow-hidden mb-32 border border-secondary/20">
          <div className="relative z-10">
            <span className="text-[10px] font-black text-secondary uppercase tracking-[0.3em] mb-4 block">Our Core DNA</span>
            <h2 className="text-4xl sm:text-6xl font-black text-slate-900 uppercase tracking-tighter mb-16">Principles that Drive Growth</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {values.map((val, i) => (
                <div key={i} className="space-y-6 text-center md:text-left">
                <motion.div
                  whileHover={{ y: -10 }}
                  className={`w-16 h-16 ${val.color} bg-white/5 rounded-sm flex items-center justify-center mx-auto md:mx-0 transition-transform`}
                >
                  <val.icon className="w-8 h-8" />
                </motion.div>
                  <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">{val.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed font-medium">
                    {val.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
          {/* Abstract Background Element */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-secondary/5 -skew-x-12 translate-x-1/2" />
        </div>

        {/* Mission Statement */}
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 uppercase tracking-tighter leading-none mb-8">
            Mission: To accelerate the digital transformation of world-changing brands.
          </h2>
          <p className="text-slate-500 font-medium leading-relaxed">
            We don't just provide services; we build partnerships based on radical transparency and measurable success. Our goal is to make every brand we touch the undisputed leader in its category.
          </p>
        </div>
      </div>
    </div>
  );
}
