import React from 'react';
import { ArrowLeft, Gavel, Scale, AlertTriangle, CheckSquare } from 'lucide-react';

export default function Terms({ onBack }: { onBack: () => void }) {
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
            <Gavel className="w-6 h-6" />
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 uppercase tracking-tighter leading-none mb-4">
            Protocol Terms <br /> <span className="text-brand">& Conditions.</span>
          </h1>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">Strategic Agreement | Last Updated: April 2026</p>
        </div>

        <div className="prose prose-slate max-w-none space-y-12">
          <section>
            <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight flex items-center gap-3 mb-6">
              <Scale className="w-5 h-5 text-brand" /> 01. Engagement Terms
            </h2>
            <p className="text-slate-600 leading-relaxed font-medium">
              By accessing the Digital Point platform or engaging our services, you agree to comply with our strategic operational standards. We reserve the right to refuse service to entities that do not meet our performance compatibility requirements.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight flex items-center gap-3 mb-6">
              <CheckSquare className="w-5 h-5 text-brand" /> 02. Performance Disclaimer
            </h2>
            <p className="text-slate-600 leading-relaxed font-medium">
              While we use high-performance algorithmic models to drive ROI, digital marketing is subject to external market volatility. Digital Point does not guarantee specific revenue outcomes unless explicitly stated in a signed Strategic Partnership Agreement.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight flex items-center gap-3 mb-6">
              <AlertTriangle className="w-5 h-5 text-brand" /> 03. Intellectual Property
            </h2>
            <p className="text-slate-600 leading-relaxed font-medium">
              All proprietary systems, custom software, and strategic frameworks developed by Digital Point remain the exclusive intellectual property of the agency. Clients are granted a non-exclusive license to use these assets for the duration of the engagement.
            </p>
          </section>

          <div className="p-8 bg-slate-50 border border-slate-100 rounded-sm mt-16">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-4 text-left">Legal Jurisdiction</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              These terms are governed by global commercial laws. Any disputes arising from the use of our infrastructure or services shall be settled through professional arbitration. For full partnership contracts, please request our Master Service Agreement.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
