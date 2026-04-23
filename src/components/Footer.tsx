import { ArrowRight, Instagram, Twitter, Linkedin, Github } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-20 bg-slate-50 border-t border-slate-100 pb-12">
      <div className="container px-6 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 lg:col-span-2">
            <div className="flex items-center gap-4 mb-8">
              <div className="flex flex-col">
                <span className="text-xl font-black tracking-tight text-slate-900 uppercase">DIGITAL<span className="text-brand">POINT</span></span>
              </div>
            </div>
            <p className="max-w-md text-slate-500 text-lg font-medium leading-relaxed">
              We engineer the marketing protocols that scale your revenue.
              The enterprise-grade backbone for ambitious digital brands.
            </p>
          </div>

          <div>
            <h4 className="text-[12px] font-bold uppercase tracking-widest text-slate-900 mb-6">Menu</h4>
            <ul className="space-y-4">
              <li><a href="#services" className="text-slate-500 hover:text-brand transition-colors text-sm font-medium">Marketing Systems</a></li>
              <li><a href="#process" className="text-slate-500 hover:text-brand transition-colors text-sm font-medium">Our Process</a></li>
              <li><a href="#results" className="text-slate-500 hover:text-brand transition-colors text-sm font-medium">Live Results</a></li>
              <li><a href="#contact" className="text-slate-500 hover:text-brand transition-colors text-sm font-medium">Book Audit</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[12px] font-bold uppercase tracking-widest text-slate-900 mb-6">Stay Connected</h4>
            <div className="flex gap-4 mb-8">
              <a href="#" className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:bg-brand hover:text-white transition-all shadow-sm">
                <Twitter className="w-5 h-5 text-slate-600" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:bg-brand hover:text-white transition-all shadow-sm">
                <Linkedin className="w-5 h-5 text-slate-600" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:bg-brand hover:text-white transition-all shadow-sm">
                <Github className="w-5 h-5 text-slate-600" />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-slate-200 text-sm font-medium text-slate-400">
          <p>© 2026 Digital Point Systems Group. All rights reserved.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-slate-600 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-600 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
