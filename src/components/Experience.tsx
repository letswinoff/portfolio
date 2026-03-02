import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { resumeData } from '../data/resume';
import { Briefcase, ChevronDown, MapPin, Calendar } from 'lucide-react';

export const Experience: React.FC = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  return (
    <section id="experience" className="py-24 px-6 max-w-5xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">Experience</h2>
        <div className="w-20 h-1 bg-emerald-500 rounded-full"></div>
      </motion.div>

      <div className="space-y-6">
        {resumeData.experience.map((exp, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="group"
          >
            <div 
              className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                expandedIndex === idx 
                  ? 'bg-slate-900/80 border-slate-700 shadow-xl shadow-emerald-900/10' 
                  : 'bg-slate-900/40 border-slate-800 hover:border-slate-700 hover:bg-slate-900/60'
              } backdrop-blur-md`}
            >
              <button
                onClick={() => setExpandedIndex(expandedIndex === idx ? null : idx)}
                className="w-full text-left p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-400">
                      <Briefcase className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-white">{exp.role}</h3>
                  </div>
                  <div className="text-lg text-slate-300 font-medium mb-3">{exp.company}</div>
                  
                  <div className="flex flex-wrap gap-4 text-sm text-slate-400 font-mono">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4" />
                      {exp.dates}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4" />
                      {exp.location}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="hidden lg:flex gap-2">
                    {exp.metrics.map((metric, mIdx) => (
                      <span key={mIdx} className="px-3 py-1 bg-slate-800 text-emerald-400 text-xs rounded-full font-mono whitespace-nowrap border border-slate-700">
                        {metric}
                      </span>
                    ))}
                  </div>
                  <div className={`p-2 rounded-full transition-transform duration-300 ${expandedIndex === idx ? 'rotate-180 bg-slate-800 text-white' : 'bg-slate-800/50 text-slate-400'}`}>
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </div>
              </button>

              <AnimatePresence>
                {expandedIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-6 md:px-8 pb-8 pt-2">
                      <div className="lg:hidden flex flex-wrap gap-2 mb-6">
                        {exp.metrics.map((metric, mIdx) => (
                          <span key={mIdx} className="px-3 py-1 bg-slate-800 text-emerald-400 text-xs rounded-full font-mono border border-slate-700">
                            {metric}
                          </span>
                        ))}
                      </div>
                      
                      <ul className="space-y-4">
                        {exp.bullets.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex gap-4 text-slate-300 leading-relaxed">
                            <span className="text-emerald-500 mt-1.5 flex-shrink-0">▹</span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
