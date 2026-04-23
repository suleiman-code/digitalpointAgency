const clients = [
  "TECHNOCORE", "LUMINA", "AXIS", "VERTEX", "OMNICRON", 
  "SPECTRA", "NEVADA", "QUANTUM", "NEXUS", "ORIZON"
];

export default function Marquee() {
  return (
    <div className="py-20 bg-white border-y border-slate-100 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-10">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.3em]">Trusted by Forward-Thinking Global Brands</span>
        </div>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-30 grayscale saturate-0">
          {clients.map((client, i) => (
            <span 
              key={i} 
              className="text-2xl md:text-3xl font-extrabold tracking-tighter text-slate-900"
            >
              {client}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
