import { motion } from 'framer-motion';
import { CircleCheck } from 'lucide-react';
import { experiences } from '../data/portfolio';

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative bg-obsidian text-cream py-28 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
          <div className="flex items-center justify-center gap-3">
            <span className="w-6 h-[2px] bg-terracotta" />
            <span className="text-[0.7rem] font-bold uppercase tracking-[0.25em] text-terracotta">
              CAREER HISTORY
            </span>
            <span className="w-6 h-[2px] bg-terracotta" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
            WORK &amp; INTERNSHIP EXPERIENCE
          </h2>
        </div>

        <div className="space-y-8 max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company + exp.role}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="p-8 rounded-3xl bg-obsidian-card border border-white/10 space-y-4 hover:border-terracotta/40 transition-all"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                <div>
                  <span className="px-3 py-1 rounded-full bg-terracotta/20 text-terracotta font-mono text-[10px] font-bold uppercase">
                    {exp.type}
                  </span>
                  <h3 className="text-xl font-extrabold text-white uppercase pt-2">
                    {exp.role}
                  </h3>
                  <p className="text-xs font-bold text-gold">{exp.company}</p>
                </div>
                <div className="text-xs font-mono text-silver">{exp.period}</div>
              </div>

              <p className="text-xs text-silver leading-relaxed">
                {exp.description}
              </p>

              <div className="space-y-2 pt-2">
                {exp.responsibilities.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-white">
                    <CircleCheck className="w-4 h-4 text-terracotta shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
                {exp.skillsUsed.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[10px] font-mono text-silver"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
