import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, ExternalLink, X, ShieldCheck, CheckCircle } from 'lucide-react';
import { CertificationItem } from '../../types';

interface CertificationsSectionProps {
  certifications: CertificationItem[];
}

export const CertificationsSection: React.FC<CertificationsSectionProps> = ({ certifications }) => {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  const publishedCerts = certifications.filter((c) => c.status === 'published');

  return (
    <section id="certifications" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5" />
            <span>Verified Credentials</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Certifications & Specializations
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Rigorous machine learning and artificial intelligence credentials.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {publishedCerts.map((cert) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group p-6 rounded-3xl bg-slate-900/70 border border-slate-800 hover:border-emerald-500/50 transition-all shadow-xl flex flex-col justify-between space-y-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold shrink-0">
                    <Award className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-lg font-bold text-white group-hover:text-emerald-300 transition-colors">
                      {cert.name}
                    </h3>
                    <p className="text-emerald-400 text-xs font-medium">{cert.issuingOrganization}</p>
                    <span className="text-slate-500 text-xs font-mono">{cert.date}</span>
                  </div>
                </div>

                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white hover:bg-emerald-500 hover:text-slate-950 transition-all"
                    title="View Credential"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>

              <p className="text-slate-300 text-sm leading-relaxed line-clamp-3">
                {cert.description}
              </p>

              {cert.credentialId && (
                <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono text-slate-400">
                  <span>ID: {cert.credentialId}</span>
                  <button
                    onClick={() => setSelectedCert(cert)}
                    className="text-emerald-400 hover:underline"
                  >
                    Preview Certificate
                  </button>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Certificate Modal */}
        <AnimatePresence>
          {selectedCert && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="relative w-full max-w-xl bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-4"
              >
                <button
                  onClick={() => setSelectedCert(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>

                <h3 className="text-xl font-bold text-white">{selectedCert.name}</h3>
                <p className="text-emerald-400 text-xs font-semibold">{selectedCert.issuingOrganization}</p>

                {selectedCert.imageUrl ? (
                  <img
                    src={selectedCert.imageUrl}
                    alt={selectedCert.name}
                    className="w-full h-64 object-cover rounded-xl border border-slate-800"
                  />
                ) : (
                  <div className="w-full h-48 rounded-xl bg-slate-950 border border-slate-800 flex flex-col items-center justify-center p-6 text-center space-y-2">
                    <ShieldCheck className="w-12 h-12 text-emerald-400" />
                    <span className="text-white font-bold text-sm">Official Credential Verified</span>
                    <span className="text-slate-400 text-xs">ID: {selectedCert.credentialId || 'N/A'}</span>
                  </div>
                )}

                <p className="text-slate-300 text-xs leading-relaxed">{selectedCert.description}</p>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
