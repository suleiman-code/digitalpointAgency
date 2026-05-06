import { ArrowRight } from "lucide-react";
import { safeImageSrc, FALLBACK_SERVICE_IMAGE } from "../lib/utils";

const hero = {
  titlePart1: "Digital Point",
  titleHighlight: "SEO Infrastructure",
  titlePart2: "Solutions: Dominating Search Results",
  desc: "We overcome challenges and deliver innovation to serve clients and communities with advanced SEO & Digital capabilities.",
  image: "/SEO.png",
};

export default function Hero() {
  return (
    <section className="site-pt-nav relative flex min-h-[76vh] items-center overflow-hidden bg-mesh-hero pb-8 sm:min-h-[70vh] sm:pb-10 md:pb-14 lg:pb-16">
      <div className="pointer-events-none absolute inset-0 z-0 bg-dot-grid opacity-[0.35] md:opacity-[0.65]" aria-hidden />
      <div className="absolute inset-0 z-0 hidden sm:block">
        <div className="absolute top-[-8%] right-[-5%] h-[45%] w-[55%] rounded-full bg-secondary/10 blur-[100px] md:blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-8%] h-[40%] w-[45%] rounded-full bg-brand/10 blur-[90px] md:blur-[100px]" />
      </div>

      <div className="container relative z-10 mx-auto max-w-[1280px] w-full min-w-0 px-4 sm:px-6">
        <div className="grid w-full min-w-0 grid-cols-1 items-center gap-6 sm:gap-8 md:gap-10 lg:grid-cols-2 lg:gap-5 xl:gap-7">
          <div className="relative order-2 flex min-h-[220px] items-center sm:min-h-[260px] lg:order-1 lg:min-h-[280px] w-full min-w-0 max-w-xl">
            <div className="w-full">
              <p className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/70 px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.18em] text-slate-500 shadow-sm backdrop-blur-sm sm:mb-3 sm:gap-2 sm:px-3 sm:py-1 sm:text-[10px] sm:tracking-[0.2em]">
                <span className="h-1 w-1 shrink-0 rounded-full bg-secondary shadow-[0_0_6px_rgba(75,194,211,0.75)] sm:h-1.5 sm:w-1.5" aria-hidden />
                Performance marketing
              </p>

              <h1 className="text-balance text-2xl font-black leading-[1.12] tracking-tighter text-slate-900 sm:text-3xl md:text-4xl lg:text-[2.75rem] mb-3 sm:mb-4 break-words">
                {hero.titlePart1}{" "}
                <span className="bg-gradient-to-r from-secondary to-[#2ea3b3] bg-clip-text text-transparent">{hero.titleHighlight}</span>{" "}
                {hero.titlePart2}
              </h1>

              <p className="mb-6 max-w-lg text-[14px] font-medium leading-relaxed text-slate-600 md:mb-7 md:text-[15px] break-words hyphens-auto">
                {hero.desc}
              </p>

              <button
                type="button"
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                className="btn-primary border-none cursor-pointer"
              >
                Let&apos;s Talk
                <ArrowRight className="h-4 w-4 shrink-0 opacity-90" strokeWidth={2.5} />
              </button>
            </div>
          </div>

          <div className="relative order-1 flex min-h-[200px] w-full min-w-0 items-center justify-center sm:min-h-[240px] md:min-h-[300px] lg:order-2 lg:-ml-4 lg:justify-start xl:-ml-10">
            <div className="relative z-10 mx-auto w-full max-w-[540px] min-w-0 lg:mx-0">
              <div className="absolute -inset-2 rounded-[1.25rem] bg-gradient-to-br from-secondary/15 via-white/0 to-brand/10 blur-lg sm:-inset-4 sm:rounded-[1.5rem] sm:from-secondary/20 sm:to-brand/15 sm:blur-xl" aria-hidden />
              <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_25px_60px_-20px_rgba(15,23,42,0.18)] ring-1 ring-slate-900/5 aspect-[4/3] sm:rounded-3xl lg:[mask-image:linear-gradient(to_right,transparent_0%,black_8%)] lg:[-webkit-mask-image:linear-gradient(to_right,transparent_0%,black_8%)]">
                <img
                  src={safeImageSrc(hero.image, FALLBACK_SERVICE_IMAGE)}
                  alt={`${hero.titleHighlight} — ${hero.titlePart1} ${hero.titlePart2}`}
                  className="h-full w-full object-cover"
                  loading="eager"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
