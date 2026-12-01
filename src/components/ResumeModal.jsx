import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Printer, X } from 'lucide-react';
import {
  certifications,
  education,
  experiences,
  personalInfo,
  projects,
  skillCategories,
} from '../data/portfolio';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="glass-card max-w-4xl w-full max-h-[92vh] overflow-y-auto rounded-3xl border border-slate-700 shadow-2xl relative p-6 sm:p-10 space-y-8 bg-[#090d16]"
      >
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 print:hidden">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500" />
            <span className="w-3 h-3 rounded-full bg-yellow-500" />
            <span className="w-3 h-3 rounded-full bg-green-500" />
            <span className="text-xs font-mono text-slate-400 pl-2">
              Santhiya_Ravichandar_Resume.pdf
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => window.print()}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-all"
            >
              <Printer className="w-4 h-4 text-cyan-400" />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="space-y-6 text-slate-200 print:text-black print:bg-white font-sans">
          <div className="border-b border-slate-800 print:border-slate-300 pb-6 space-y-2">
            <h1 className="text-3xl font-extrabold tracking-tight text-white print:text-black">
              {personalInfo.name}
            </h1>
            <p className="text-sm font-semibold text-cyan-400 print:text-indigo-600">
              {personalInfo.title}
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 print:text-slate-700 pt-2 font-mono">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-cyan-400" /> {personalInfo.location}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-indigo-400" /> {personalInfo.email}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-purple-400" /> {personalInfo.phone}
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-widest print:text-black">
              Professional Summary
            </h2>
            <p className="text-xs leading-relaxed text-slate-300 print:text-slate-800">
              {personalInfo.summary}
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-widest print:text-black">
              Education
            </h2>
            <div className="space-y-4">
              {education.map((edu) => (
                <div key={edu.institution} className="space-y-1">
                  <div className="flex justify-between items-baseline text-xs font-bold text-white print:text-black">
                    <span>
                      {edu.institution} — {edu.degree}
                    </span>
                    <span className="font-mono text-cyan-400 print:text-slate-600">
                      {edu.period}
                    </span>
                  </div>
                  <div className="text-[11px] text-indigo-300 font-semibold print:text-indigo-700">
                    Grade: {edu.grade} | Location: {edu.location}
                  </div>
                  <ul className="list-disc list-inside text-[11px] text-slate-400 print:text-slate-700 space-y-0.5">
                    {edu.highlights.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-widest print:text-black">
              Work Experience
            </h2>
            <div className="space-y-4">
              {experiences.map((exp) => (
                <div key={exp.company + exp.role} className="space-y-1">
                  <div className="flex justify-between items-baseline text-xs font-bold text-white print:text-black">
                    <span>
                      {exp.role} — {exp.company}
                    </span>
                    <span className="font-mono text-cyan-400 print:text-slate-600">
                      {exp.period}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-400 print:text-slate-600">
                    {exp.location} ({exp.type})
                  </div>
                  <ul className="list-disc list-inside text-[11px] text-slate-300 print:text-slate-700 space-y-1">
                    {exp.responsibilities.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-widest print:text-black">
              Projects
            </h2>
            <div className="space-y-3">
              {projects.map((project) => (
                <div key={project.id} className="space-y-1">
                  <div className="flex justify-between items-baseline text-xs font-bold text-white print:text-black">
                    <span>
                      {project.title} |{' '}
                      <span className="font-normal text-slate-400">
                        {project.tags.join(', ')}
                      </span>
                    </span>
                    <span className="font-mono text-slate-400">{project.period}</span>
                  </div>
                  <p className="text-[11px] text-slate-300 print:text-slate-700 leading-relaxed">
                    {project.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-widest print:text-black">
              Technical Skills
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {skillCategories.map((cat) => (
                <div key={cat.category} className="text-[11px]">
                  <span className="font-bold text-white print:text-black">
                    {cat.category}:{' '}
                  </span>
                  <span className="text-slate-400 print:text-slate-700">
                    {cat.skills.map((s) => s.name).join(', ')}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="space-y-2">
              <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-widest print:text-black">
                Certifications
              </h2>
              <ul className="list-disc list-inside text-[11px] text-slate-300 print:text-slate-700 space-y-0.5">
                {certifications.map((cert) => (
                  <li key={cert.title}>
                    {cert.title} —{' '}
                    <span className="text-slate-400">{cert.issuer}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-widest print:text-black">
                Competitive Coding
              </h2>
              <div className="text-[11px] text-slate-300 print:text-slate-700 space-y-1">
                <div>• CodeChef: Max Rating 1,013 (Div 4) | Global Rank #137,157</div>
                <div>• Global CP: Max Rating 1,225 | Top 98.72%</div>
                <div>• Active: Codeforces &amp; AtCoder</div>
              </div>
            </div>
          </div>

          <div className="space-y-2 pt-2">
            <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-widest print:text-black">
              Achievements &amp; Sports
            </h2>
            <div className="text-[11px] text-slate-300 print:text-slate-700 space-y-1">
              <div>• High Jump State-Level Academic Award — 4th Place</div>
              <div>• District-Level Volleyball Champion — 1st Place</div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
