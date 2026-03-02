import React from 'react';
import { motion } from 'motion/react';
import { resumeData } from '../data/resume';
import { Code2, Database, Server, Layout, Settings, Shield, Wrench, GitBranch, Workflow } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  "Backend Technologies": <Server className="w-6 h-6" />,
  "Frontend Technologies": <Layout className="w-6 h-6" />,
  "Architecture & Design": <Workflow className="w-6 h-6" />,
  "Testing": <Settings className="w-6 h-6" />,
  "DevOps & CI/CD": <GitBranch className="w-6 h-6" />,
  "Databases": <Database className="w-6 h-6" />,
  "Security & Auth": <Shield className="w-6 h-6" />,
  "DevOps & Tools": <Wrench className="w-6 h-6" />,
  "Workflow & BPM": <Code2 className="w-6 h-6" />
};

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 px-6 max-w-5xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">Technical Skills</h2>
        <div className="w-20 h-1 bg-emerald-500 rounded-full"></div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {resumeData.skills.map((skillGroup, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: idx * 0.05 }}
            className="group relative bg-slate-900/40 border border-slate-800 hover:border-emerald-500/30 rounded-2xl p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-900/10"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-emerald-500/10 rounded-xl text-emerald-400 group-hover:scale-110 transition-transform duration-300">
                {iconMap[skillGroup.group] || <Code2 className="w-6 h-6" />}
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">
                {skillGroup.group}
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {skillGroup.skills.map((skill, sIdx) => (
                <span
                  key={sIdx}
                  className="px-3 py-1.5 bg-slate-800/50 text-slate-300 text-sm rounded-lg font-medium border border-slate-700/50 hover:bg-emerald-500/10 hover:text-emerald-400 hover:border-emerald-500/30 transition-colors cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
