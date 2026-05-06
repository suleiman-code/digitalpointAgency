import React from 'react';
import { ArrowLeft, Shield, Lock, Eye, FileText } from 'lucide-react';

export default function Privacy({ onBack }: { onBack: () => void }) {
  return (
    <div className="site-pt-nav min-h-screen bg-white px-4 pb-20 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-400 hover:text-brand transition-colors mb-12 font-black text-xs uppercase tracking-widest border-none bg-transparent cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Return to Hub
        </button>

        <div className="mb-16">
          <div className="w-12 h-12 bg-slate-900 text-brand flex items-center justify-center rounded-sm mb-6">
            <Shield className="w-6 h-6" />
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 uppercase tracking-tighter leading-none mb-4">
            Privacy & Security <br /> <span className="text-brand">Protocols.</span>
          </h1>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">Version 2.0 | Last Updated: April 2026</p>
        </div>

        <div className="prose prose-slate max-w-none space-y-12">
          <section>
            <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight flex items-center gap-3 mb-6">
              <Lock className="w-5 h-5 text-brand" /> 01. Data Protection
            </h2>
            <p className="text-slate-600 leading-relaxed font-medium">
              At Digital Point, we treat client data as a high-security asset. All information processed through our systems is encrypted using industry-standard AES-256 protocols. We do not sell, lease, or trade your data to third-party entities.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight flex items-center gap-3 mb-6">
              <Eye className="w-5 h-5 text-brand" /> 02. Information Collection
            </h2>
            <p className="text-slate-600 leading-relaxed font-medium">
              We collect information strictly necessary for performance optimization and client communication. This includes:
            </p>
            <ul className="list-disc pl-6 mt-4 space-y-2 text-slate-600 font-medium">
              <li>Corporate identification and contact parameters.</li>
              <li>Marketing performance metrics and historical data.</li>
              <li>System access logs and behavioral analytics.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight flex items-center gap-3 mb-6">
              <FileText className="w-5 h-5 text-brand" /> 03. Usage Protocols
            </h2>
            <p className="text-slate-600 leading-relaxed font-medium">
              Collected data is utilized exclusively for:
            </p>
            <ul className="list-disc pl-6 mt-4 space-y-2 text-slate-600 font-medium">
              <li>Architecting custom growth strategies.</li>
              <li>Executing and monitoring advertising campaigns.</li>
              <li>Technical support and infrastructure maintenance.</li>
            </ul>
          </section>

          <div className="p-8 bg-slate-50 border border-slate-100 rounded-sm mt-16">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-4 text-left">Compliance Standards</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Our operations are fully compliant with GDPR, CCPA, and global digital safety standards. For specific data requests or deletion inquiries, please contact our Security Hub at info@digitalpointllc.com.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
