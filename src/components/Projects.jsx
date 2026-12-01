import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Play, X } from 'lucide-react';
import { projects } from '../data/portfolio';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section
      id="work"
      className="relative bg-[#F4EFEA] py-28 border-b border-[#1A1918]/10"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-16 pb-6 border-b border-[#1A1918]/10">
          <div className="flex items-center gap-3">
            <span className="w-6 h-[2px] bg-[#C85A32]" />
            <span className="tracked-subheading text-[#C85A32]">
              FEATURED SOFTWARE PROJECTS
            </span>
          </div>

          <a
            href="https://github.com/santhiyadhana"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-xs font-black tracking-widest uppercase text-[#1A1918] hover:text-[#C85A32] transition-colors"
          >
            <span>VIEW ALL WORK</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onClick={() => setSelectedProject(project)}
              className="group cursor-pointer space-y-3"
            >
              <div className="relative aspect-video rounded-xl overflow-hidden bg-[#1A1918] border border-[#1A1918]/20 shadow-md">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover opacity-90 group-hover:scale-105 group-hover:opacity-100 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-[#F4EFEA] text-[#1A1918] flex items-center justify-center shadow-lg group-hover:bg-[#C85A32] group-hover:text-white transition-all transform group-hover:scale-110">
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-extrabold text-[#1A1918] group-hover:text-[#C85A32] transition-colors uppercase tracking-tight">
                  {project.title}
                </h3>
                <p className="text-[11px] font-bold text-[#7A7875] tracking-wider uppercase">
                  {project.category}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-[#F4EFEA] text-[#1A1918] max-w-3xl w-full max-h-[90vh] overflow-y-auto rounded-3xl border border-[#1A1918]/20 shadow-2xl relative p-6 sm:p-8 space-y-6"
              >
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-6 right-6 p-2 rounded-full bg-[#1A1918] text-white hover:bg-[#C85A32] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="space-y-2 pr-10">
                  <span className="px-3 py-1 rounded-full bg-[#C85A32] text-white font-mono text-[10px] uppercase font-bold">
                    {selectedProject.category}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1A1918] uppercase">
                    {selectedProject.title}
                  </h3>
                  <p className="text-xs font-bold text-[#C85A32]">
                    {selectedProject.subtitle}
                  </p>
                </div>

                <div className="rounded-2xl overflow-hidden border border-[#1A1918]/20 max-h-72 bg-black">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="space-y-4 text-xs sm:text-sm text-[#52504D]">
                  <p className="leading-relaxed">{selectedProject.details.overview}</p>

                  <div className="space-y-2 pt-2">
                    <h4 className="font-extrabold text-[#1A1918] text-xs uppercase tracking-wider">
                      Key Features:
                    </h4>
                    <div className="space-y-1.5 pl-2">
                      {selectedProject.details.keyFeatures.map((feature, index) => (
                        <div key={index} className="flex items-start gap-2 text-xs">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#C85A32] mt-1.5 shrink-0" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-[#EFE9E1] border border-[#1A1918]/10 space-y-1 font-mono text-xs">
                    <div className="font-bold text-[#1A1918]">Architecture:</div>
                    <div className="text-[#52504D]">
                      {selectedProject.details.architecture}
                    </div>
                  </div>
                </div>

                <div className="flex justify-end pt-4 border-t border-[#1A1918]/10">
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-6 py-2.5 rounded-full bg-[#1A1918] text-white text-xs font-bold uppercase hover:bg-[#C85A32] transition-colors"
                  >
                    View Code on GitHub
                  </a>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
