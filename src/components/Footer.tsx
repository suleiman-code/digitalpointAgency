import { ArrowRight, Instagram, Twitter, Linkedin, Github, Mail, MapPin, Phone } from "lucide-react";

export default function Footer({ onHomeClick, onAboutClick, onServicesClick, onBlogClick, onSectionClick }: any) {
  return (
    <footer className="relative bg-slate-950 pt-12 pb-12 overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand/50 to-transparent" />
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/5 rounded-full blur-[120px]" />

      <div className="container px-6 mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 mb-24">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <div className="mb-4 group cursor-pointer" onClick={onHomeClick}>
              <img 
                src="/uploads/logo.png" 
                alt="Digital Point Logo" 
                className="h-[94px] md:h-[158px] w-auto object-contain brightness-0 invert transition-all"
              />
            </div>
            <p className="text-slate-400 text-lg font-medium leading-relaxed max-w-sm mb-10">
              Engineering high-performance marketing protocols for global enterprise brands. 
              The architectural backbone of modern digital growth.
            </p>
            <div className="flex gap-4">
              {[
                { Icon: Twitter, href: "#" },
                { Icon: Linkedin, href: "#" },
                { Icon: Github, href: "#" },
                { Icon: Instagram, href: "#" }
              ].map((social, i) => (
                <a 
                  key={i} 
                  href={social.href}
                  className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-brand hover:border-brand hover:scale-110 transition-all duration-300 group"
                >
                  <social.Icon className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-white text-[10px] font-black uppercase tracking-[0.3em] mb-8">Navigation</h4>
            <ul className="space-y-4">
              {[
                { label: "Systems Dashboard", action: onServicesClick },
                { label: "Growth Protocols", action: () => onSectionClick("process") },
                { label: "Live Statistics", action: () => onSectionClick("results") },
                { label: "Insights & Logs", action: onBlogClick },
                { label: "About Our Agency", action: onAboutClick }
              ].map((link, i) => (
                <li key={i}>
                  <button 
                    onClick={link.action} 
                    className="text-slate-500 hover:text-brand transition-colors text-sm font-bold uppercase tracking-wider flex items-center gap-2 group border-none bg-transparent cursor-pointer text-left"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-800 group-hover:bg-brand transition-colors" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-2">
            <h4 className="text-white text-[10px] font-black uppercase tracking-[0.3em] mb-8">Direct Access</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                <div className="text-sm font-bold text-slate-400 break-all">command@digitalpoint.systems</div>
              </li>
              <li className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                <div className="text-sm font-bold text-slate-400 leading-relaxed uppercase tracking-wider">Global Operations Hub <br />Digital Corridor</div>
              </li>
            </ul>
          </div>

          {/* Call to Action */}
          <div className="lg:col-span-3">
            <div className="p-8 bg-white/5 border border-white/10 rounded-sm relative overflow-hidden group hover:border-brand/50 transition-colors">
              <div className="relative z-10">
                <h4 className="text-white text-xl font-black tracking-tight mb-4 leading-tight">Ready to scale your protocol?</h4>
                <p className="text-slate-500 text-[11px] font-bold uppercase tracking-widest mb-6">Initiate a free systems audit today.</p>
                <button className="flex items-center gap-2 text-brand font-black text-xs uppercase tracking-[0.2em] group/btn hover:gap-4 transition-all">
                  Request Audit <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand/5 blur-[40px] -mr-16 -mt-16 group-hover:bg-brand/10 transition-colors" />
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <p className="text-[10px] font-black text-slate-600 uppercase tracking-[0.3em]">
              © 2026 DIGITAL POINT SYSTEMS GROUP. ALL SYSTEMS OPERATIONAL.
            </p>
          </div>
          <div className="flex gap-10">
            <a href="#" className="text-[10px] font-black text-slate-600 hover:text-brand uppercase tracking-[0.2em] transition-colors">Privacy Security</a>
            <a href="#" className="text-[10px] font-black text-slate-600 hover:text-brand uppercase tracking-[0.2em] transition-colors">Protocol Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
