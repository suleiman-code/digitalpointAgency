import { Mail, Phone, MapPin } from "lucide-react";

interface FooterProps {
  onHomeClick?: () => void;
  onAboutClick?: () => void;
  onServicesClick?: () => void;
  onBlogClick?: () => void;
  onSectionClick?: (id: string) => void;
  onAdminClick?: () => void;
  onPrivacyClick?: () => void;
  onTermsClick?: () => void;
}

export default function Footer({
  onHomeClick,
  onAboutClick,
  onServicesClick,
  onBlogClick,
  onSectionClick,
  onAdminClick,
  onPrivacyClick,
  onTermsClick
}: FooterProps) {
  return (
    <footer className="bg-[#bde4e9] pt-24 pb-12 border-t border-slate-200">
      <div className="container px-6 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16 mb-20">
          
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-12 group cursor-default" onClick={onHomeClick} style={{ cursor: 'pointer' }}>
              <img src="/uploads/logo.png" alt="Digital Point" className="h-24 md:h-32 w-auto object-contain transition-transform group-hover:scale-105 duration-500" />
            </div>
            <p className="text-[#1e293b] text-[14px] md:text-[15px] font-extrabold leading-relaxed max-w-sm mb-8 uppercase tracking-wide">
              ENGINEERING HIGH-PERFORMANCE MARKETING PROTOCOLS FOR GLOBAL ENTERPRISE BRANDS. THE ARCHITECTURAL BACKBONE OF MODERN DIGITAL GROWTH.
            </p>
          </div>

          {/* Navigation */}
          <div className="flex flex-col">
            <h4 className="text-[13px] font-black uppercase tracking-[0.3em] text-[#1e293b] mb-10">Navigation</h4>
            <ul className="space-y-5">
              <FooterLink label="SYSTEMS DASHBOARD" onClick={onServicesClick} />
              <FooterLink label="GROWTH PROTOCOLS" onClick={() => onSectionClick?.('process')} />
              <FooterLink label="LIVE STATISTICS" onClick={() => onSectionClick?.('results')} />
              <FooterLink label="INSIGHTS & LOGS" onClick={onBlogClick} />
              <FooterLink label="ABOUT OUR AGENCY" onClick={onAboutClick} />
              <FooterLink label="ADMIN CONTROL" onClick={onAdminClick} />
            </ul>
          </div>

          {/* Direct Access */}
          <div className="flex flex-col">
            <h4 className="text-[13px] font-black uppercase tracking-[0.3em] text-[#1e293b] mb-10">Direct Access</h4>
            <ul className="space-y-8">
              <li className="flex items-center gap-4 group">
                <a href="mailto:info@digitalpointllc.com" className="flex items-center gap-4 text-inherit no-underline group-hover:text-[#e84e1b] transition-colors">
                  <div className="text-[#1e293b] group-hover:text-[#e84e1b] transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <span className="text-[13px] text-[#1e293b] font-black tracking-wide uppercase">info@digitalpointllc.com</span>
                </a>
              </li>
              <li className="flex items-center gap-4 group">
                <a href="tel:+12674523317" className="flex items-center gap-4 text-inherit no-underline group-hover:text-[#e84e1b] transition-colors">
                  <div className="text-[#1e293b] group-hover:text-[#e84e1b] transition-colors">
                    <Phone className="w-5 h-5" />
                  </div>
                  <span className="text-[13px] text-[#1e293b] font-black tracking-wide uppercase">+1 267 452 3317</span>
                </a>
              </li>
              <li className="flex items-start gap-4 group">
                <div className="text-[#1e293b] mt-1">
                  <MapPin className="w-5 h-5" />
                </div>
                <span className="text-[13px] text-[#1e293b] font-black tracking-wide uppercase leading-relaxed">
                  325 CHESTNUT ST SUITE 876 #232,<br />
                  PHILADELPHIA, PA 19106
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-[#a6d1d7] flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-[11px] font-black text-[#1e293b]/60 uppercase tracking-[0.2em] text-center md:text-left">
            © 2026 DIGITAL POINT MARKETING AGENCY. ALL RIGHTS RESERVED.
          </div>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
            <BottomLink label="PRIVACY POLICY" onClick={onPrivacyClick} />
            <BottomLink label="TERMS OF SERVICE" onClick={onTermsClick} />
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ label, onClick }: { label: string; onClick?: () => void }) {
  return (
    <li>
      <button 
        onClick={onClick}
        className="text-[13px] text-[#1e293b] hover:text-[#e84e1b] transition-colors font-black flex items-center gap-3 group no-underline tracking-wide uppercase border-none bg-transparent cursor-pointer p-0"
      >
        <span className="w-2 h-2 bg-slate-400 group-hover:bg-[#e84e1b] transition-colors rounded-full" />
        {label}
      </button>
    </li>
  );
}

function BottomLink({ label, onClick }: { label: string; onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className="text-[11px] font-black text-[#1e293b]/60 hover:text-[#e84e1b] transition-colors no-underline uppercase tracking-[0.2em] border-none bg-transparent cursor-pointer p-0"
    >
      {label}
    </button>
  );
}
