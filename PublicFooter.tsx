import React from 'react';
import { ShieldCheck, Heart, Sparkles } from 'lucide-react';

interface PublicFooterProps {
  onNavigateAdmin: () => void;
}

export const PublicFooter: React.FC<PublicFooterProps> = ({ onNavigateAdmin }) => {
  return (
    <footer className="py-10 border-t border-slate-800/80 bg-slate-950/90 relative z-10 text-xs text-slate-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        <div className="flex items-center gap-2">
          <span className="font-bold text-slate-300">Pallavi R</span>
          <span>•</span>
          <span>AI Engineer & Software Developer</span>
        </div>

        <div className="flex items-center gap-4">
          <span>© {new Date().getFullYear()} Pallavi R. All rights reserved.</span>
          <button
            onClick={onNavigateAdmin}
            className="flex items-center gap-1 text-slate-500 hover:text-emerald-400 transition-colors"
            title="Private Content Management Portal"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Admin Portal</span>
          </button>
        </div>

      </div>
    </footer>
  );
};
