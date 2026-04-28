import { ArrowRight, Instagram, Twitter, Linkedin, Github, Mail, MapPin, Phone } from "lucide-react";

export default function Footer({ onHomeClick, onAboutClick, onServicesClick, onBlogClick, onSectionClick, onAdminClick, onPrivacyClick, onTermsClick }: any) {
  return (
    <footer className="relative bg-secondary/40 backdrop-blur-md pt-12 pb-8 overflow-hidden">
      {/* Top Border Line */}
      <div className="absolute top-0 left-0 w-full h-px bg-slate-900/10" />
      
      <div className="container px-6 mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 mb-8">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="mb-4 group cursor-pointer" onClick={onHomeClick}>
              <div className="group-hover:scale-105 transition-transform duration-500">
                <img 
                  src="/uploads/logo.png" 
                  alt="Digital Point Logo" 
                  className="h-[94px] md:h-[158px] w-auto object-contain transition-all"
                />
              </div>
            </div>
            <p className="text-slate-800 text-lg font-bold leading-relaxed max-w-sm mb-10 uppercase tracking-wide opacity-80">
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
                  className="w-12 h-12 rounded-full bg-slate-900/10 border border-slate-900/20 flex items-center justify-center hover:bg-brand hover:border-brand hover:scale-110 transition-all duration-300 group"
                >
                  <social.Icon className="w-5 h-5 text-slate-800 group-hover:text-white transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-4">
            <h4 className="text-slate-900 text-[11px] font-black uppercase tracking-[0.4em] mb-8">Navigation</h4>
            <ul className="space-y-4">
              {[
                { label: "Systems Dashboard", action: onServicesClick },
                { label: "Growth Protocols", action: () => onSectionClick("process") },
                { label: "Live Statistics", action: () => onSectionClick("results") },
                { label: "Insights & Logs", action: onBlogClick },
                { label: "About Our Agency", action: onAboutClick },
                { label: "Admin Control", action: onAdminClick }
              ].map((link, i) => (
                <li key={i}>
                  <button 
                    onClick={link.action} 
                    className="text-slate-800 hover:text-brand transition-colors text-sm font-black uppercase tracking-wider flex items-center gap-3 group border-none bg-transparent cursor-pointer text-left"
                  >
                    <span className="w-2 h-2 rounded-full bg-slate-900/20 group-hover:bg-brand transition-all" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-4">
            <h4 className="text-slate-900 text-[11px] font-black uppercase tracking-[0.4em] mb-8">Direct Access</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-slate-900 shrink-0 mt-0.5" />
                <div className="text-sm font-black text-slate-800 break-all">command@digitalpoint.systems</div>
              </li>
              <li className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-slate-900 shrink-0 mt-0.5" />
                <div className="text-sm font-black text-slate-800 leading-relaxed uppercase tracking-wider">Global Operations Hub <br />Digital Corridor</div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-900/10 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
            <p className="text-[10px] font-black text-slate-800 uppercase tracking-[0.3em] opacity-80">
              © 2026 DIGITAL POINT SYSTEMS GROUP. ALL SYSTEMS OPERATIONAL.
            </p>
          </div>
          <div className="flex gap-10">
            <button onClick={onPrivacyClick} className="text-[10px] font-black text-slate-800 hover:text-brand uppercase tracking-[0.2em] transition-colors opacity-80 border-none bg-transparent cursor-pointer">Privacy Security</button>
            <button onClick={onTermsClick} className="text-[10px] font-black text-slate-800 hover:text-brand uppercase tracking-[0.2em] transition-colors opacity-80 border-none bg-transparent cursor-pointer">Protocol Terms</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
