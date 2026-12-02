import { motion } from 'framer-motion';
import { CodeXml, Layers, Lightbulb, Send } from 'lucide-react';

const proficiencySkills = [
  { name: 'JAVA 11 & SPRING BOOT', level: 90 },
  { name: 'PYTHON & DJANGO', level: 85 },
  { name: 'REACT.JS & FRONTEND', level: 85 },
  { name: 'DATA STRUCTURES & ADS', level: 88 },
  { name: 'SQL & DATABASE DESIGN', level: 84 },
];

const pipelineSteps = [
  { title: 'IDEATION', icon: <Lightbulb className="w-4 h-4 text-gold" /> },
  { title: 'ARCHITECTURE', icon: <Layers className="w-4 h-4 text-gold" /> },
  { title: 'DEVELOPMENT', icon: <CodeXml className="w-4 h-4 text-gold" /> },
  { title: 'DEPLOYMENT', icon: <Send className="w-4 h-4 text-gold" /> },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative bg-obsidian text-cream py-28 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="flex items-center gap-3">
              <span className="w-6 h-[2px] bg-terracotta" />
              <span className="text-[0.7rem] font-bold uppercase tracking-[0.25em] text-terracotta">
                SKILLS &amp; PROFICIENCY
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-white uppercase tracking-tight">
              ENGINEERING TECHNICAL PROFICIENCY
            </h2>

            <div className="space-y-5 pt-2">
              {proficiencySkills.map((skill) => (
                <div key={skill.name} className="space-y-2">
                  <div className="flex justify-between items-center text-xs font-extrabold tracking-wider text-white">
                    <span>{skill.name}</span>
                    <span className="font-mono text-gold">{skill.level}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2 }}
                      className="h-full bg-gold rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-6 space-y-8"
          >
            <p className="text-xs sm:text-sm text-silver leading-relaxed font-normal">
              Years of academic coursework and hands-on internship experience across full-stack systems—merging technical precision with robust software design patterns.
            </p>

            <div className="grid grid-cols-4 gap-2 pt-2 border-t border-b border-white/10 py-6 text-center">
              {pipelineSteps.map((step) => (
                <div key={step.title} className="space-y-2 flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center bg-white/5">
                    {step.icon}
                  </div>
                  <span className="text-[9px] font-black tracking-widest text-silver uppercase">
                    {step.title}
                  </span>
                </div>
              ))}
            </div>

            <div className="relative h-44 rounded-2xl overflow-hidden border border-white/10 bg-obsidian-card">
              <img
                src="/assets/terracotta_landscape.png"
                alt="Architectural Portal"
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 text-xs font-mono text-gold font-bold">
                SYSTEM PIPELINE • VERIFIED CODE
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
