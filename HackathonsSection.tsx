import React from 'react';
import { motion } from 'motion/react';
import { Terminal, Github, ExternalLink, Code2 } from 'lucide-react';
import { HackathonItem } from '../../types';

interface HackathonsSectionProps {
  hackathons: HackathonItem[];
}

export const HackathonsSection: React.FC<HackathonsSectionProps> = ({ hackathons }) => {
  const publishedHackathons = hackathons.filter((h) => h.status === 'published');

  return (
    <section id="hackathons" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <Terminal className="w-3.5 h-3.5" />
            <span>Competitive Coding</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Hackathons & Coding Challenges
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Rapid prototyping and AI builds developed during online hackathons and coding sprints.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {publishedHackathons.map((hack) => (
            <motion.div
              key={hack.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-6 rounded-3xl bg-slate-900/70 border border-slate-800 hover:border-emerald-500/40 transition-all shadow-xl flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
                    {hack.platform}
                  </span>
                  <span className="text-slate-500 text-xs font-mono">{hack.date}</span>
                </div>

                <h3 className="text-xl font-bold text-white">{hack.name}</h3>
                {hack.role && <p className="text-emerald-400 text-xs font-mono">Role: {hack.role}</p>}
              </div>

              <p className="text-slate-300 text-sm leading-relaxed">{hack.description}</p>

              {hack.technologies && hack.technologies.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {hack.technologies.map((tech, idx) => (
                    <span key={idx} className="px-2.5 py-1 rounded-md bg-slate-950 border border-slate-800 text-slate-400 text-xs font-mono">
                      {tech}
                    </span>
                  ))}
                </div>
              )}

              {hack.projectUrl && (
                <div className="pt-3 border-t border-slate-800/80 flex justify-end">
                  <a
                    href={hack.projectUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:underline"
                  >
                    <span>View Hackathon Project</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
