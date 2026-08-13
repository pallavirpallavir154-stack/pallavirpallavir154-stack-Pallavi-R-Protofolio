import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Sparkles, Play, Pause, Volume2, VolumeX, Maximize2, Bot, Video, VideoOff, Eye } from 'lucide-react';
import { HeroContent, VideoConfig, ProfileConfig } from '../../types';
import pallaviAvatar from '../../assets/images/user_uploaded_avatar_1786604848625.jpg';

interface HeroSectionProps {
  hero: HeroContent;
  videoConfig: VideoConfig;
  profile: ProfileConfig;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ hero, videoConfig, profile }) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  // Rotating roles timer
  useEffect(() => {
    if (!hero.roles || hero.roles.length === 0) return;
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % hero.roles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [hero.roles]);

  const currentRole = hero.roles?.[roleIndex] || 'AI Engineer';

  const handleScrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="top" className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column - Headline & Identity */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 space-y-6 text-left"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-emerald-500/30 text-emerald-400 text-xs font-medium shadow-xl shadow-emerald-950/50 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>AI Engineer & Software Developer</span>
          </div>

          {/* Name */}
          <div className="space-y-2">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white">
              Hi, I'm{' '}
              <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
                {hero.title || 'Pallavi R'}
              </span>
            </h1>

            {/* Rotating Identity Role */}
            <div className="h-12 flex items-center">
              <span className="text-xl sm:text-3xl font-semibold text-slate-300 mr-3">I build</span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={currentRole}
                  initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -12, filter: 'blur(4px)' }}
                  transition={{ duration: 0.35 }}
                  className="text-xl sm:text-3xl font-bold bg-gradient-to-r from-emerald-300 to-teal-400 bg-clip-text text-transparent border-b-2 border-emerald-400/80 pb-0.5"
                >
                  {currentRole}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          {/* Subtitle / Identity summary */}
          <p className="text-sm sm:text-base font-medium text-emerald-300/90 tracking-wide uppercase">
            {hero.subtitle || 'AI Engineer • Software Developer • Technology Enthusiast'}
          </p>

          {/* Bio text */}
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
            {hero.bio}
          </p>

          {/* CTA Buttons */}
          <div className="pt-4 flex flex-wrap items-center gap-4">
            <button
              onClick={() => handleScrollTo('#projects')}
              className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-sm shadow-xl shadow-emerald-500/25 hover:scale-105 active:scale-95 transition-all"
            >
              <span>{hero.primaryCtaText || 'View Projects'}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => handleScrollTo('#contact')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 text-slate-200 font-semibold text-sm shadow-lg backdrop-blur-md hover:border-emerald-500/50 hover:text-white transition-all"
            >
              <span>{hero.secondaryCtaText || 'Request Resume'}</span>
            </button>
          </div>

          {/* Highlights pills */}
          <div className="pt-6 flex flex-wrap gap-2 text-xs font-mono text-slate-400">
            <span className="px-3 py-1 rounded-lg bg-slate-900/80 border border-slate-800/80">PyTorch & TensorFlow</span>
            <span className="px-3 py-1 rounded-lg bg-slate-900/80 border border-slate-800/80">Computer Vision (OpenCV)</span>
            <span className="px-3 py-1 rounded-lg bg-slate-900/80 border border-slate-800/80">React & TypeScript</span>
            <span className="px-3 py-1 rounded-lg bg-slate-900/80 border border-slate-800/80">Generative AI</span>
          </div>
        </motion.div>

        {/* Right Column - Interactive 3D Developer Avatar Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 relative flex items-center justify-center"
        >
          <div className="relative group w-full max-w-md rounded-3xl p-1 bg-gradient-to-b from-slate-700/50 via-emerald-500/20 to-slate-900/80 shadow-2xl shadow-emerald-950/40 backdrop-blur-xl">
            {/* Glow background behind frame */}
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-emerald-500/20 to-teal-500/20 blur-2xl opacity-60 group-hover:opacity-100 transition-opacity" />

            <div className="relative rounded-[22px] overflow-hidden bg-slate-950 border border-slate-800 p-6 flex flex-col items-center justify-between space-y-6">
              
              {/* Top Header Badge */}
              <div className="w-full flex items-center justify-between">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-emerald-500/40 text-emerald-400 text-xs font-semibold">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                  <span>Pallavi R • Interactive Avatar</span>
                </div>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
              </div>

              {/* Avatar Frame with PR Monogram Letters */}
              <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-full p-1.5 bg-gradient-to-tr from-emerald-500 via-teal-400 to-cyan-500 shadow-2xl shadow-emerald-950/60">
                {/* Outer spin ring */}
                <div className="absolute inset-0 -m-3 rounded-full border border-emerald-500/40 animate-[spin_15s_linear_infinite]" />
                <div className="absolute inset-0 -m-6 rounded-full border border-teal-500/20 animate-[spin_25s_linear_infinite_reverse]" />
                
                <div className="w-full h-full rounded-full overflow-hidden bg-slate-950 relative border-2 border-slate-900 flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                  {profile.photoUrl ? (
                    <img
                      src={profile.photoUrl}
                      alt="Pallavi R Profile Avatar"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950/90 flex flex-col items-center justify-center space-y-1 relative overflow-hidden">
                      {/* Circuit pattern background overlay */}
                      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:12px_12px]" />
                      
                      {/* Monogram Letters PR */}
                      <span className="font-black text-6xl sm:text-7xl tracking-tighter text-transparent bg-clip-text bg-gradient-to-tr from-emerald-400 via-teal-200 to-cyan-400 drop-shadow-[0_0_25px_rgba(16,185,129,0.5)] z-10">
                        PR
                      </span>
                      
                      <span className="text-[10px] font-mono tracking-widest uppercase text-emerald-400/90 bg-slate-900/90 px-3 py-0.5 rounded-full border border-emerald-800/60 z-10">
                        Pallavi R
                      </span>
                    </div>
                  )}
                  {/* Glass Shimmer */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Floating Tech Badges */}
              <div className="w-full grid grid-cols-2 gap-2 text-[11px] font-mono">
                <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center gap-2 text-slate-300">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span className="truncate">AI & ML Specialist</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center gap-2 text-slate-300">
                  <span className="w-2 h-2 rounded-full bg-cyan-400" />
                  <span className="truncate">Computer Vision</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center gap-2 text-slate-300">
                  <span className="w-2 h-2 rounded-full bg-teal-400" />
                  <span className="truncate">React & TypeScript</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center gap-2 text-slate-300">
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  <span className="truncate">B.Tech CSE</span>
                </div>
              </div>

              {/* Action Link to Interactive Section */}
              <button
                onClick={() => {
                  const el = document.querySelector('#avatar-showcase');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-emerald-500/30 text-emerald-400 text-xs font-bold transition-all flex items-center justify-center gap-2"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Explore Interactive Avatar Studio</span>
              </button>

            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
