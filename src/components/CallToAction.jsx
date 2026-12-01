import { ArrowRight } from 'lucide-react';

export default function CallToAction() {
  return (
    <section className="relative bg-[#C85A32] text-white py-20 overflow-hidden">
      <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full border border-white/20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-2 text-center lg:text-left">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight leading-tight">
              HAVE A PROJECT OR ROLE IN MIND?
            </h2>
            <p className="text-xs sm:text-sm text-white/80 max-w-xl font-normal">
              Let&apos;s engineer reliable software solutions, Java Spring Boot microservices, and dynamic web systems.
            </p>
          </div>

          <a
            href="#contact"
            className="px-8 py-4 rounded-full bg-[#1A1918] hover:bg-black text-white text-xs font-black tracking-widest uppercase transition-all duration-300 shadow-2xl hover:scale-105 flex items-center gap-3 shrink-0"
          >
            <span>GET IN TOUCH</span>
            <ArrowRight className="w-4 h-4 text-[#C85A32]" />
          </a>
        </div>
      </div>
    </section>
  );
}
