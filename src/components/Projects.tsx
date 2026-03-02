import React from 'react';
import { motion } from 'motion/react';
import { resumeData } from '../data/resume';
import { FolderGit2, ExternalLink, Github } from 'lucide-react';

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 px-6 max-w-5xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">Projects</h2>
        <div className="w-20 h-1 bg-emerald-500 rounded-full"></div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {resumeData.projects.map((project, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="group relative bg-slate-900/40 border border-slate-800 hover:border-emerald-500/50 rounded-2xl p-8 backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-emerald-900/20 flex flex-col h-full"
          >
            <div className="flex justify-between items-start mb-8">
              <div className="p-3 bg-emerald-500/10 rounded-xl text-emerald-400">
                <FolderGit2 className="w-8 h-8" />
              </div>
              <div className="flex gap-4">
                {/* GitHub / Source Link */}
                {project.sourceUrl && (
                  <a
                    href={project.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 hover:text-emerald-400 transition-all hover:scale-110"
                    title="View Source Code"
                  >
                    <Github className="w-6 h-6" />
                  </a>
                )}

                {/* External / Live Demo Link */}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 hover:text-emerald-400 transition-all hover:scale-110"
                    title="View Live Demo"
                  >
                    <ExternalLink className="w-6 h-6" />
                  </a>
                )}
              </div>
            </div>

            <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-emerald-400 transition-colors">
              {project.title}
            </h3>

            <div className="text-slate-300 mb-8 flex-grow space-y-3">
              {project.bullets.map((bullet, bIdx) => (
                <p key={bIdx} className="leading-relaxed">
                  {bullet}
                </p>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 mt-auto pt-6 border-t border-slate-800/50">
              {project.stack.split(', ').map((tech, tIdx) => (
                <span
                  key={tIdx}
                  className="px-3 py-1 bg-slate-800/50 text-slate-300 text-xs rounded-full font-mono border border-slate-700/50"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
