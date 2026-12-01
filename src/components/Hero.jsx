import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { personalInfo } from '../data/portfolio';

export default function Hero({ openResume }) {
  return (
    <section
      id="home"
      className="relative bg-[#F4EFEA] pt-36 pb-24 min-h-screen flex items-center overflow-hidden border-b border-[#1A1918]/10"
    >
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <svg className="w-full h-full" viewBox="0 0 1200 800" fill="none">
          <circle
            cx="900"
            cy="350"
            r="350"
            stroke="#C85A32"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <circle cx="900" cy="350" r="280" stroke="#1A1918" strokeWidth="0.8" />
          <line
            x1="100"
            y1="100"
            x2="1100"
            y2="700"
            stroke="#C85A32"
            strokeWidth="0.5"
            strokeDasharray="8 8"
          />
          <circle cx="900" cy="70" r="4" fill="#C85A32" />
          <circle cx="620" cy="350" r="4" fill="#C85A32" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-8"
          >
            <div className="flex items-center gap-3">
              <span className="w-8 h-[2px] bg-[#C85A32]" />
              <span className="tracked-subheading text-[#C85A32]">
                FULL-STACK ENGINEERING THAT
              </span>
            </div>

            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black tracking-tight text-[#1A1918] leading-[0.88] uppercase">
              BUILDS <br />
              <span className="text-[#1A1918]">SYSTEMS</span>
              <span className="text-[#C85A32]">.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#52504D] max-w-xl leading-relaxed font-normal">
              I build scalable Java Spring Boot microservices, Python Django web applications, and dynamic React interfaces that solve complex business challenges.
            </p>

            <div className="flex flex-wrap items-center gap-6 pt-4">
              <a href="#work" className="group flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#1A1918] text-white flex items-center justify-center group-hover:bg-[#C85A32] group-hover:scale-110 transition-all duration-300 shadow-md">
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                </div>
                <span className="text-xs font-black tracking-widest uppercase text-[#1A1918] border-b-2 border-[#1A1918] group-hover:border-[#C85A32] group-hover:text-[#C85A32] transition-colors py-0.5">
                  VIEW MY WORK
                </span>
              </a>

              <button
                onClick={openResume}
                className="px-6 py-3 rounded-full border border-[#1A1918]/20 hover:border-[#C85A32] text-xs font-extrabold tracking-widest uppercase text-[#1A1918] hover:text-[#C85A32] transition-all"
              >
                VIEW RESUME
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center relative"
          >
            <div className="relative w-80 sm:w-96 lg:w-[440px] aspect-square flex items-center justify-center">
              <div className="absolute w-[360px] sm:w-[400px] h-[360px] sm:h-[400px] rounded-full bg-[#C85A32] shadow-2xl" />
              <div className="absolute w-[440px] h-[440px] rounded-full border border-[#C85A32]/40 pointer-events-none animate-spin-slow" />
              <div className="absolute top-6 left-4 w-6 h-6 rounded-full bg-[#1A1918] border-2 border-[#F4EFEA]" />
              <div className="absolute bottom-12 right-2 w-8 h-8 rounded-full bg-[#D99F53] border-2 border-[#F4EFEA]" />

              <div className="relative w-[340px] sm:w-[380px] h-[340px] sm:h-[380px] rounded-full overflow-hidden border-4 border-[#F4EFEA] shadow-2xl">
                <img
                  src="/assets/terracotta_portrait.png"
                  alt={personalInfo.name}
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1918]/30 via-transparent to-transparent pointer-events-none" />
              </div>

              <div className="absolute -right-10 top-1/2 -translate-y-1/2 hidden xl:flex flex-col items-center gap-4 text-[10px] font-black tracking-widest uppercase text-[#7A7875] rotate-90 origin-center whitespace-nowrap">
                <span>ENGINEER</span>
                <span>•</span>
                <span>DEVELOP</span>
                <span>•</span>
                <span>INNOVATE</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
