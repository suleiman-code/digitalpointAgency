import React, { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function FreeAuditForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const formData = {
      name: (form.elements.namedItem('name') as HTMLInputElement).value,
      email: (form.elements.namedItem('email') as HTMLInputElement).value,
      url: (form.elements.namedItem('url') as HTMLInputElement).value,
      company: (form.elements.namedItem('company') as HTMLInputElement).value,
      goal: (form.elements.namedItem('goal') as HTMLTextAreaElement).value,
    };

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 5000);
      } else {
        alert("Submission failed. Please try again.");
      }
    } catch (err) {
      console.error(err);
      alert("Error submitting request.");
    }
  };

  return (
    <div className="mt-16 border-t border-slate-100 pt-12 pb-12 bg-white">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-black text-slate-900 tracking-tighter mb-4">
          Book <span className="text-secondary">Free Audit</span>
        </h2>
        <p className="text-slate-500 font-bold text-base mb-10">
          Let's discover how we can elevate your business.
        </p>

        {submitted ? (
          <div className="bg-emerald-50 text-emerald-600 p-8 rounded-sm border border-emerald-100 flex flex-col items-center justify-center gap-4 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4">
            <CheckCircle2 className="w-12 h-12" />
            <div className="font-black text-xl uppercase tracking-widest">Audit Requested Successfully</div>
            <p className="font-bold text-sm text-emerald-700/80">Our team will begin analysis and get back to you shortly.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-slate-50 p-6 md:p-10 rounded-sm shadow-sm border border-slate-100 max-w-2xl mx-auto text-left">
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="John Doe"
                    className="w-full bg-white border border-slate-200 rounded-sm px-4 py-4 text-sm font-bold text-slate-900 focus:outline-none focus:border-secondary focus:ring-secondary transition-all placeholder:text-slate-300"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Work Email</label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="john@company.com"
                    className="w-full bg-white border border-slate-200 rounded-sm px-4 py-4 text-sm font-bold text-slate-900 focus:outline-none focus:border-secondary focus:ring-secondary transition-all placeholder:text-slate-300"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Company Name</label>
                  <input
                    type="text"
                    name="company"
                    required
                    placeholder="Acme Corp"
                    className="w-full bg-white border border-slate-200 rounded-sm px-4 py-4 text-sm font-bold text-slate-900 focus:outline-none focus:border-secondary focus:ring-secondary transition-all placeholder:text-slate-300"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Company / Website URL (Optional)</label>
                  <input
                    type="url"
                    name="url"
                    placeholder="https://company.com"
                    className="w-full bg-white border border-slate-200 rounded-sm px-4 py-4 text-sm font-bold text-slate-900 focus:outline-none focus:border-secondary focus:ring-secondary transition-all placeholder:text-slate-300"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Message</label>
                <textarea
                  required
                  name="goal"
                  placeholder="Tell us about your current marketing goals..."
                  rows={4}
                  className="w-full bg-white border border-slate-200 rounded-sm px-4 py-4 text-sm font-bold text-slate-900 focus:outline-none focus:border-secondary focus:ring-secondary transition-all placeholder:text-slate-300 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-5 bg-secondary text-white font-black text-sm uppercase tracking-widest hover:bg-brand transition-all rounded-sm shadow-xl shadow-secondary/20 flex items-center justify-center gap-2 group mt-4 border-none cursor-pointer"
              >
                Submit Audit
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </form>
        )}
        {/* Direct Contact Options */}
        <div className="mt-12 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 border-t border-slate-50 pt-10">
          <div className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-secondary border border-slate-100 group-hover:bg-brand group-hover:text-white transition-all">
              <Mail className="w-4 h-4" />
            </div>
            <div className="text-left">
              <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Email Us</div>
              <a href="mailto:info@digitalpointllc.com" className="text-sm font-bold text-slate-900 hover:text-secondary transition-colors no-underline uppercase tracking-wide">
                info@digitalpointllc.com
              </a>
            </div>
          </div>

          <div className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-secondary border border-slate-100 group-hover:bg-brand group-hover:text-white transition-all">
              <Phone className="w-4 h-4" />
            </div>
            <div className="text-left">
              <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Call Us</div>
              <a href="tel:+12674523317" className="text-sm font-bold text-slate-900 hover:text-secondary transition-colors no-underline uppercase tracking-wide">
                +1 267 452 3317
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { Mail, Phone } from "lucide-react";
