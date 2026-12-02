import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const recognitions = [
  {
    type: 'COMPETITIVE PROGRAMMING',
    title: 'CodeChef Starters & Division 4',
    highlight: 'Max Rating 1,013 | Division 4 | Global Rank #137,157',
    desc: 'Regular participant in monthly Starters and speed coding rounds, specializing in algorithmic data structures.',
  },
  {
    type: 'STATE ATHLETICS & ACADEMICS',
    title: 'High Jump State-Level Award',
    highlight: '4th Place State Award',
    desc: 'Recognized for athletic excellence and high jump performance at the state-level inter-collegiate academic awards.',
  },
  {
    type: 'DISTRICT CHAMPIONSHIP',
    title: 'Volleyball District Champion',
    highlight: '1st Place District Champion',
    desc: 'Led district volleyball team to overall championship victory, reflecting team leadership and strategic drive.',
  },
];

export default function Recognition() {
  return (
    <section
      id="coding"
      className="relative bg-obsidian text-cream py-24 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
          <div className="flex items-center justify-center gap-3">
            <span className="w-6 h-[2px] bg-terracotta" />
            <span className="text-[0.7rem] font-bold uppercase tracking-[0.25em] text-terracotta">
              ACCOLADES &amp; METRICS
            </span>
            <span className="w-6 h-[2px] bg-terracotta" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
            COMPETITIVE &amp; SPORTS RECOGNITION
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {recognitions.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="p-8 rounded-3xl bg-obsidian-card border border-white/10 space-y-4 relative group hover:border-terracotta/50 transition-all"
            >
              <div className="text-terracotta">
                <Quote className="w-8 h-8 rotate-180" />
              </div>

              <p className="text-xs text-white leading-relaxed italic font-medium">
                &ldquo;{item.desc}&rdquo;
              </p>

              <div className="pt-4 border-t border-white/10 space-y-1">
                <div className="text-xs font-black text-terracotta uppercase tracking-wider">
                  {item.title}
                </div>
                <div className="text-[11px] font-mono text-gold font-bold">
                  {item.highlight}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
