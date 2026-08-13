import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Briefcase, Calendar, MapPin } from 'lucide-react';
import { EducationItem, ExperienceItem } from '../../types';

interface ExperienceEducationSectionProps {
  education: EducationItem[];
  experience: ExperienceItem[];
}

export const ExperienceEducationSection: React.FC<ExperienceEducationSectionProps> = ({ education, experience }) => {
  return (
    <section id="education" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Education Block */}
        <div className="space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Academic Foundation</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Education
            </h2>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            {education.map((edu) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="p-6 sm:p-8 rounded-3xl bg-slate-900/70 border border-slate-800 shadow-xl space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white">{edu.institution}</h3>
                    <p className="text-emerald-400 font-semibold text-sm">{edu.degree} — {edu.specialization}</p>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400 text-xs font-mono bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800 shrink-0">
                    <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{edu.startYear} – {edu.endYear}</span>
                  </div>
                </div>

                {edu.grade && (
                  <p className="text-slate-300 text-xs font-mono">
                    <span className="text-slate-500">Grade / Standing:</span> <span className="text-emerald-400 font-bold">{edu.grade}</span>
                  </p>
                )}

                {edu.description && (
                  <p className="text-slate-300 text-sm leading-relaxed">{edu.description}</p>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Experience Block (if present) */}
        {experience && experience.length > 0 && (
          <div className="space-y-8 pt-8 border-t border-slate-800/80">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
                <Briefcase className="w-3.5 h-3.5" />
                <span>Professional Timeline</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Experience
              </h2>
            </div>

            <div className="max-w-4xl mx-auto space-y-6">
              {experience.map((exp) => (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="p-6 sm:p-8 rounded-3xl bg-slate-900/70 border border-slate-800 shadow-xl space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-4">
                    <div>
                      <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                      <p className="text-emerald-400 font-semibold text-sm">{exp.organization}</p>
                    </div>
                    <div className="flex items-center gap-2 text-slate-400 text-xs font-mono bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800 shrink-0">
                      <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{exp.startDate} – {exp.currentlyWorking ? 'Present' : exp.endDate}</span>
                    </div>
                  </div>

                  <p className="text-slate-300 text-sm leading-relaxed">{exp.description}</p>

                  {exp.technologies && exp.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {exp.technologies.map((tech, idx) => (
                        <span key={idx} className="px-2.5 py-1 rounded-md bg-slate-950 border border-slate-800 text-slate-400 text-xs font-mono">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
