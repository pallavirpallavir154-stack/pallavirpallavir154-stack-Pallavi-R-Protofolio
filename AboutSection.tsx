import React from 'react';
import { motion } from 'motion/react';
import { Brain, Cpu, Code, Eye, Sparkles, CheckCircle2, UserCheck } from 'lucide-react';
import { AboutContent, ProfileConfig } from '../../types';
import pallaviAvatar from '../../assets/images/user_uploaded_avatar_1786604848625.jpg';

interface AboutSectionProps {
  about: AboutContent;
  profile: ProfileConfig;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ about, profile }) => {
  const photo = profile.photoUrl || pallaviAvatar;

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <UserCheck className="w-3.5 h-3.5" />
            <span>About Me</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Pioneering AI & Software Innovation
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Engineering intelligent systems that bridge deep learning research with production-grade web applications.
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column - Profile Avatar / Visual Glass Frame */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-md aspect-square rounded-3xl p-1 bg-gradient-to-tr from-emerald-500/30 via-slate-800 to-teal-500/20 shadow-2xl backdrop-blur-xl">
              <div className="w-full h-full rounded-[22px] bg-slate-950 border border-slate-800/80 p-6 flex flex-col justify-between relative overflow-hidden">
                
                {/* Photo or PR Monogram */}
                <div className="relative w-full h-64 rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 flex items-center justify-center">
                  {profile.photoUrl ? (
                    <img
                      src={profile.photoUrl}
                      alt={profile.altText || 'Pallavi R'}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 flex flex-col items-center justify-center space-y-2 relative overflow-hidden">
                      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:14px_14px]" />
                      
                      <div className="w-28 h-28 rounded-full bg-gradient-to-tr from-emerald-500/20 via-teal-500/10 to-slate-900 border-2 border-emerald-500/40 flex items-center justify-center shadow-2xl shadow-emerald-950">
                        <span className="font-black text-5xl tracking-tighter text-transparent bg-clip-text bg-gradient-to-tr from-emerald-400 via-teal-200 to-cyan-400 drop-shadow-[0_0_20px_rgba(16,185,129,0.5)]">
                          PR
                        </span>
                      </div>

                      <span className="text-[11px] font-mono tracking-widest text-emerald-400/90 bg-slate-900/90 px-3.5 py-1 rounded-full border border-emerald-800/50 z-10">
                        Pallavi R • AI Engineer
                      </span>
                    </div>
                  )}
                </div>

                {/* Stat pills inside card */}
                <div className="grid grid-cols-2 gap-3 pt-4">
                  <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800/80">
                    <span className="block text-emerald-400 font-extrabold text-lg sm:text-xl">AI & ML</span>
                    <span className="text-slate-400 text-xs">Core Focus</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800/80">
                    <span className="block text-teal-300 font-extrabold text-lg sm:text-xl">Full Stack</span>
                    <span className="text-slate-400 text-xs">Web Architecture</span>
                  </div>
                </div>

              </div>
            </div>
          </motion.div>

          {/* Right Column - Story & Core Focus Areas */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="prose prose-invert max-w-none text-slate-300 space-y-4 text-base sm:text-lg leading-relaxed">
              <p className="whitespace-pre-line">{about.summary}</p>
            </div>

            {/* Focus Areas */}
            <div className="space-y-3 pt-4">
              <h3 className="text-white font-bold text-lg flex items-center gap-2">
                <Brain className="w-5 h-5 text-emerald-400" />
                <span>Core Domain Specializations</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {about.focusAreas.map((area, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-emerald-500/40 transition-colors"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span className="text-slate-200 text-sm font-medium">{area}</span>
                  </div>
                ))}
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};
