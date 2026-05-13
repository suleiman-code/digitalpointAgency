import React, { useState } from "react";
import { Send, Mail, MapPin, Phone } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    companyName: "",
    url: "",
    message: ""
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...formData, source: "contact" }),
      });

      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", companyName: "", url: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error("Submission error:", error);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-12 sm:py-16 md:py-24 lg:py-32 bg-white relative overflow-hidden">
      <div className="container px-4 sm:px-6 mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-20">
          <div>
            <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl mb-4 sm:mb-6 md:mb-8 tracking-tighter font-extrabold text-slate-900 leading-tight">Ready to <span className="text-secondary">Scale?</span></h2>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-slate-500 mb-6 sm:mb-8 md:mb-12 font-medium max-w-lg leading-relaxed">
              Book your free audit today. Our team will identify
              the specific systems needed to capture your next market segment.
            </p>

            <div className="space-y-4 sm:space-y-6 md:space-y-8">
              <ContactInfoItem icon={Mail} label="Performance Inquiry" value="info@digitalpointllc.com" />
              <ContactInfoItem icon={Phone} label="Priority Support" value="+1 267 452 3317" />
              <ContactInfoItem icon={MapPin} label="Agency HQ" value="325 CHESTNUT ST SUITE 876 #232, PHILADELPHIA, PA 19106" />
            </div>
          </div>

          <div className="bg-slate-50 p-4 sm:p-6 md:p-8 lg:p-10 rounded-lg border border-slate-100 shadow-sm">
            <form className="space-y-4 sm:space-y-5 md:space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <FormInput 
                  id="contact-name"
                  label="Full Name" 
                  placeholder="John Doe" 
                  type="text" 
                  value={formData.name}
                  onChange={(val: string) => setFormData({ ...formData, name: val })}
                />
                <FormInput 
                  id="contact-email"
                  label="Work Email" 
                  placeholder="john@company.com" 
                  type="email" 
                  value={formData.email}
                  onChange={(val: string) => setFormData({ ...formData, email: val })}
                />
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <FormInput 
                  id="contact-company"
                  label="Company Name" 
                  placeholder="Acme Corp" 
                  type="text" 
                  value={formData.companyName}
                  onChange={(val: string) => setFormData({ ...formData, companyName: val })}
                  required={true}
                />
                <FormInput 
                  id="contact-url"
                  label="Company / Website URL" 
                  placeholder="https://company.com (Optional)" 
                  type="text" 
                  value={formData.url}
                  onChange={(val: string) => setFormData({ ...formData, url: val })}
                  required={false}
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="contact-message" className="text-[11px] sm:text-[12px] font-bold text-slate-500 uppercase tracking-wider">Message</label>
                <textarea
                  id="contact-message"
                  placeholder="Tell us about your current marketing goals..."
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-white border border-slate-200 rounded-[4px] px-3 sm:px-4 py-3 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-secondary transition-colors resize-none"
                  required
                />
              </div>

              <button 
                disabled={status === "loading"}
                className="inline-flex items-center justify-center gap-3 rounded-xl border-none bg-gradient-to-br from-secondary to-[#3aa8b8] py-3.5 px-8 font-black text-[11px] uppercase tracking-wider text-white shadow-lg shadow-secondary/25 transition-all hover:from-brand hover:to-[#c73d15] hover:shadow-xl hover:shadow-brand/20 disabled:opacity-50 disabled:hover:from-secondary disabled:hover:to-[#3aa8b8] cursor-pointer group active:scale-[0.99] sm:text-xs"
              >
                {status === "loading" ? "Processing..." : status === "success" ? "Protocol Initiated!" : "Submit Audit"}
                <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
              {status === "error" && <p className="text-red-500 text-xs font-bold text-center mt-2 uppercase">System Error. Please try again.</p>}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactInfoItem({ icon: Icon, label, value }: any) {
  const isEmail = value.includes('@');
  const isPhone = value.includes('+');
  const link = isEmail ? `mailto:${value}` : isPhone ? `tel:${value.replace(/\s/g, '')}` : null;

  return (
    <div className="flex items-center gap-4 sm:gap-6 group">
      <div className="w-10 sm:w-12 h-10 sm:h-12 bg-slate-50 rounded-full flex items-center justify-center text-secondary border border-slate-100 group-hover:bg-brand group-hover:text-white transition-all shrink-0">
        <Icon className="w-4 sm:w-5 h-4 sm:h-5" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-wider">{label}</div>
        {link ? (
          <a href={link} className="text-base sm:text-lg font-bold text-slate-900 hover:text-brand transition-colors no-underline break-words">
            {value}
          </a>
        ) : (
          <div className="text-base sm:text-lg font-bold text-slate-900 break-words">{value}</div>
        )}
      </div>
    </div>
  );
}

function FormInput({ id, label, placeholder, type, value, onChange, required = true }: any) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="text-[11px] sm:text-[12px] font-bold text-slate-500 uppercase tracking-wider">{label}</label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="w-full bg-white border border-slate-200 rounded-[4px] px-3 sm:px-4 py-3 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-secondary transition-colors"
      />
    </div>
  );
}
