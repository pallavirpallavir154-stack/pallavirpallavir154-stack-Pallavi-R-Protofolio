import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Trophy,
  Star,
  ExternalLink,
  FileText,
  X,
  Award,
  Sparkles,
  Calendar,
  Building,
  CheckCircle2,
  Tag
} from 'lucide-react';
import { AchievementItem } from '../../types';

interface AchievementsSectionProps {
  achievements: AchievementItem[];
}

export const AchievementsSection: React.FC<AchievementsSectionProps> = ({ achievements }) => {
  const publishedAchievements = achievements
    .filter((a) => a.status === 'published')
    .sort((a, b) => {
      // Featured first, then display order
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;
      return (a.displayOrder || 0) - (b.displayOrder || 0);
    });

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeModalItem, setActiveModalItem] = useState<AchievementItem | null>(null);

  if (publishedAchievements.length === 0) {
    return null; // Cleanly hide if no published achievements exist
  }

  // Derive available categories
  const categories = ['All', ...Array.from(new Set(publishedAchievements.map((a) => a.category).filter(Boolean))) as string[]];

  const filteredAchievements = selectedCategory === 'All'
    ? publishedAchievements
    : publishedAchievements.filter((a) => a.category === selectedCategory);

  return (
    <section id="achievements" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <Trophy className="w-3.5 h-3.5" />
            <span>Honors & Milestones</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Key Achievements
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Academic recognitions, technical competition milestones, and project distinctions.
          </p>
        </div>

        {/* Category Filters */}
        {categories.length > 2 && (
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  selectedCategory === cat
                    ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20'
                    : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* Achievement Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredAchievements.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`p-6 rounded-3xl bg-slate-900/80 border transition-all duration-300 flex flex-col justify-between space-y-4 hover:border-emerald-500/50 shadow-xl ${
                item.featured
                  ? 'border-emerald-500/40 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/20 ring-1 ring-emerald-500/30'
                  : 'border-slate-800'
              }`}
            >
              <div className="space-y-3">
                {/* Top Badge & Category */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[11px] font-bold">
                      {item.category || 'Achievement'}
                    </span>
                    {item.featured && (
                      <span className="px-2.5 py-1 rounded-md bg-amber-500/20 border border-amber-500/40 text-amber-300 text-[11px] font-bold flex items-center gap-1">
                        <Star className="w-3 h-3 fill-amber-300" /> Featured
                      </span>
                    )}
                  </div>
                  {item.date && (
                    <span className="text-slate-500 text-xs font-mono flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-emerald-400" /> {item.date}
                    </span>
                  )}
                </div>

                {/* Title & Organization */}
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">
                    {item.title}
                  </h3>
                  {item.organization && (
                    <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-semibold">
                      <Building className="w-3.5 h-3.5" />
                      <span>{item.organization}</span>
                    </div>
                  )}
                </div>

                {/* Short Description */}
                {item.shortDescription && (
                  <p className="text-slate-300 text-xs leading-relaxed">
                    {item.shortDescription}
                  </p>
                )}

                {/* Technologies */}
                {item.technologies && item.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {item.technologies.map((tech, i) => (
                      <span key={i} className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-slate-400 text-[10px] font-mono">
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-3 border-t border-slate-800/80">
                {(item.detailedDescription || item.certificateImageUrl || item.certificatePdfUrl || item.supportingDocUrl) ? (
                  <button
                    onClick={() => setActiveModalItem(item)}
                    className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 text-xs font-bold"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>View Details & Verification</span>
                  </button>
                ) : (
                  <span />
                )}

                {item.externalUrl && (
                  <a
                    href={item.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold border border-slate-700 transition-all ml-auto"
                  >
                    <span>View External Link</span>
                    <ExternalLink className="w-3.5 h-3.5 text-emerald-400" />
                  </a>
                )}
              </div>

            </motion.div>
          ))}
        </div>

        {/* Detailed Modal View */}
        <AnimatePresence>
          {activeModalItem && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative space-y-6 max-h-[90vh] overflow-y-auto"
              >
                <button
                  onClick={() => setActiveModalItem(null)}
                  className="absolute top-6 right-6 p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition-all"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
                      {activeModalItem.category || 'Achievement'}
                    </span>
                    {activeModalItem.date && (
                      <span className="text-slate-400 text-xs font-mono">{activeModalItem.date}</span>
                    )}
                  </div>
                  <h3 className="text-2xl font-bold text-white">{activeModalItem.title}</h3>
                  {activeModalItem.organization && (
                    <p className="text-emerald-400 text-xs font-semibold">{activeModalItem.organization}</p>
                  )}
                </div>

                {activeModalItem.detailedDescription || activeModalItem.shortDescription ? (
                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Overview & Details</h4>
                    <p className="text-slate-300 text-xs leading-relaxed whitespace-pre-line">
                      {activeModalItem.detailedDescription || activeModalItem.shortDescription}
                    </p>
                  </div>
                ) : null}

                {activeModalItem.relatedProject && (
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <span className="font-semibold text-slate-400">Related Project:</span>
                    <span className="text-emerald-400 font-bold">{activeModalItem.relatedProject}</span>
                  </div>
                )}

                {/* Certificate / Media Previews */}
                {(activeModalItem.imageUrl || activeModalItem.certificateImageUrl) && (
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Media & Certificate Image</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {activeModalItem.imageUrl && (
                        <img
                          src={activeModalItem.imageUrl}
                          alt="Achievement"
                          className="w-full h-48 object-cover rounded-2xl border border-slate-800"
                        />
                      )}
                      {activeModalItem.certificateImageUrl && (
                        <img
                          src={activeModalItem.certificateImageUrl}
                          alt="Certificate"
                          className="w-full h-48 object-cover rounded-2xl border border-slate-800"
                        />
                      )}
                    </div>
                  </div>
                )}

                {/* PDF & Document Links */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  {activeModalItem.certificatePdfUrl && (
                    <a
                      href={activeModalItem.certificatePdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold hover:bg-emerald-500/20 transition-all"
                    >
                      <FileText className="w-4 h-4" />
                      <span>View Official Certificate PDF</span>
                    </a>
                  )}

                  {activeModalItem.supportingDocUrl && (
                    <a
                      href={activeModalItem.supportingDocUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 text-xs font-bold hover:bg-slate-700 transition-all"
                    >
                      <FileText className="w-4 h-4 text-emerald-400" />
                      <span>View Supporting Document</span>
                    </a>
                  )}

                  {activeModalItem.externalUrl && (
                    <a
                      href={activeModalItem.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-bold shadow-lg shadow-emerald-500/20 hover:bg-emerald-400 transition-all ml-auto"
                    >
                      <span>View Details</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
