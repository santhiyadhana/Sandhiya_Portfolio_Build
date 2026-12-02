import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { education, personalInfo } from '../data/portfolio';

export default function About() {
  return (
    <section
      id="about"
      className="relative bg-obsidian text-cream py-28 border-b border-cream/10 overflow-hidden"
    >
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-white/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-4 flex justify-center"
          >
            <div className="relative w-72 sm:w-80 h-72 sm:h-80 rounded-full p-2 border-2 border-terracotta/40">
              <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-cream/20">
                <img
                  src="/assets/terracotta_landscape.png"
                  alt="Santhiya Ravichandar"
                  className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-transparent to-transparent pointer-events-none" />
              </div>
              <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-terracotta flex items-center justify-center text-xs font-bold shadow-md">
                SR
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="flex items-center gap-3">
              <span className="w-6 h-[2px] bg-terracotta" />
              <span className="text-[0.7rem] font-bold uppercase tracking-[0.25em] text-terracotta">
                ABOUT ME
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
              I&apos;m Santhiya Ravichandar, a full-stack engineer and business systems scholar.
            </h2>

            <p className="text-xs sm:text-sm text-silver leading-relaxed font-normal">
              {personalInfo.summary}
            </p>

            <div className="space-y-3 pt-2">
              {education.map((edu) => (
                <div
                  key={edu.institution}
                  className="p-4 rounded-2xl bg-obsidian-card border border-white/10 space-y-1"
                >
                  <div className="flex justify-between items-center text-xs font-bold text-white">
                    <span>{edu.degree}</span>
                    <span className="text-terracotta font-mono">{edu.grade}</span>
                  </div>
                  <div className="text-[11px] text-silver">
                    {edu.institution} ({edu.period})
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <a
                href="#experience"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 hover:border-terracotta hover:text-terracotta text-xs font-extrabold tracking-widest uppercase transition-all"
              >
                <span>EXPLORE MY EXPERIENCE</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:col-span-3 space-y-8 border-l border-white/10 pl-0 lg:pl-8"
          >
            <div className="space-y-1">
              <div className="text-4xl sm:text-5xl font-black text-white font-mono tracking-tight">
                8.54<span className="text-terracotta">+</span>
              </div>
              <div className="text-xs font-extrabold tracking-widest text-silver uppercase">
                DIPLOMA CGPA (DISTINCTION)
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-4xl sm:text-5xl font-black text-white font-mono tracking-tight">
                8<span className="text-terracotta">+</span>
              </div>
              <div className="text-xs font-extrabold tracking-widest text-silver uppercase">
                INDUSTRY CERTIFICATIONS
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-4xl sm:text-5xl font-black text-white font-mono tracking-tight">
                1,225
              </div>
              <div className="text-xs font-extrabold tracking-widest text-silver uppercase">
                CP MAX RATING (TOP 98.72%)
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
