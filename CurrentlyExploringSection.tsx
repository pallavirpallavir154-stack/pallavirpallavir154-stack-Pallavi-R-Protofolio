import React from 'react';
import { motion } from 'motion/react';
import { Compass, Lightbulb, Rocket, Zap, Sparkles } from 'lucide-react';
import { CurrentlyExploringContent } from '../../types';

interface CurrentlyExploringSectionProps {
  content: CurrentlyExploringContent;
}

export const CurrentlyExploringSection: React.FC<CurrentlyExploringSectionProps> = ({ content }) => {
  return (
    <section id="exploring" className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="relative rounded-3xl p-8 sm:p-12 bg-gradient-to-br from-slate-900 via-slate-950 to-emerald-950/40 border border-emerald-500/30 shadow-2xl overflow-hidden">
          
          {/* Subtle background glow circle */}
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-4xl mx-auto space-y-6 text-center">
            
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/90 border border-emerald-500/40 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
              <Compass className="w-4 h-4 text-emerald-400 animate-spin-slow" />
              <span>Currently Exploring</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-snug">
              Frontier Research & Innovation Horizon
            </h2>

            <p className="text-slate-300 text-base sm:text-xl font-medium leading-relaxed max-w-3xl mx-auto">
              "{content.text || 'Currently exploring startup ideas, AI-powered applications, modern web technologies, and innovative digital products.'}"
            </p>

            {/* Tags / Pills */}
            {content.tags && content.tags.length > 0 && (
              <div className="pt-4 flex flex-wrap justify-center gap-2.5">
                {content.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-900/80 border border-slate-700/80 text-emerald-300 text-xs font-semibold shadow-sm"
                  >
                    <Sparkles className="w-3 h-3 text-emerald-400" />
                    {tag}
                  </span>
                ))}
              </div>
            )}

          </div>
        </div>

      </div>
    </section>
  );
};
