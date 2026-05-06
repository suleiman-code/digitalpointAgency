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
    <footer className="bg-[#bde4e9] pt-12 sm:pt-16 md:pt-24 pb-8 sm:pb-10 border-t border-slate-200">
      <div className="container px-4 sm:px-6 mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 md:gap-12 lg:gap-16 mb-12 sm:mb-16 md:mb-20">

          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-8 sm:mb-10 md:mb-12 group cursor-default" onClick={onHomeClick} style={{ cursor: 'pointer' }}>
              <img src="/uploads/logo.png" alt="Digital Point" width={400} height={120} loading="lazy" decoding="async" className="h-16 sm:h-24 md:h-28 lg:h-36 max-w-full w-auto object-contain object-left transition-transform group-hover:scale-105 duration-500" />
            </div>
            <p className="text-[#1e293b] text-[12px] sm:text-[13px] md:text-[14px] lg:text-[15px] font-extrabold leading-relaxed max-w-sm mb-6 sm:mb-8 uppercase tracking-wide">
              ENGINEERING HIGH-PERFORMANCE MARKETING PROTOCOLS. THE ARCHITECTURAL BACKBONE OF MODERN DIGITAL GROWTH.
            </p>
          </div>

          {/* Navigation */}
          <div className="flex flex-col">
            <h4 className="text-[11px] sm:text-[12px] md:text-[13px] font-black uppercase tracking-[0.2em] sm:tracking-[0.3em] text-[#1e293b] mb-6 sm:mb-8 md:mb-10">Navigation</h4>
            <ul className="space-y-3 sm:space-y-5">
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
                  <span className="text-[13px] text-[#1e293b] font-black tracking-wide uppercase break-words">info@digitalpointllc.com</span>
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
        <div className="pt-8 sm:pt-10 md:pt-12 border-t border-[#a6d1d7] flex flex-col gap-6 sm:gap-8 md:flex-row md:justify-between md:items-center">
          <div className="text-[10px] sm:text-[11px] font-black text-[#1e293b]/60 uppercase tracking-[0.15em] sm:tracking-[0.2em] text-center md:text-left">
            © 2026 DIGITAL POINT MARKETING AGENCY. ALL RIGHTS RESERVED.
          </div>
          <div className="flex flex-wrap justify-center md:justify-end gap-4 sm:gap-6 md:gap-x-8">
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
        className="text-[11px] sm:text-[12px] md:text-[13px] text-[#1e293b] hover:text-[#e84e1b] transition-colors font-black flex items-center gap-2 sm:gap-3 group no-underline tracking-wide uppercase border-none bg-transparent cursor-pointer p-0"
      >
        <span className="w-1.5 h-1.5 bg-slate-400 group-hover:bg-[#e84e1b] transition-colors rounded-full" />
        {label}
      </button>
    </li>
  );
}

function BottomLink({ label, onClick }: { label: string; onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className="text-[9px] sm:text-[10px] md:text-[11px] font-black text-[#1e293b]/60 hover:text-[#e84e1b] transition-colors no-underline uppercase tracking-[0.15em] sm:tracking-[0.2em] border-none bg-transparent cursor-pointer p-0"
    >
      {label}
    </button>
  );
}
