import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  LogOut,
  Sparkles,
  Eye,
  FileText,
  Video,
  User,
  Layout,
  MessageSquare,
  Terminal,
  Trophy,
  CheckCircle2,
  RefreshCw
} from 'lucide-react';
import { VideoEditor } from './sections/VideoEditor';
import { ProfileEditor } from './sections/ProfileEditor';
import { ResumeEditor } from './sections/ResumeEditor';
import { ContentSectionsEditor } from './sections/ContentSectionsEditor';
import { MessagesEditor } from './sections/MessagesEditor';
import { HackathonsEditor } from './sections/HackathonsEditor';
import { AchievementsEditor } from './sections/AchievementsEditor';
import { getMessages, subscribeMessages } from '../../services/dataService';

interface AdminDashboardProps {
  userEmail: string;
  onLogout: () => void;
  onViewPublicPortfolio: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  userEmail,
  onLogout,
  onViewPublicPortfolio
}) => {
  const [activeSection, setActiveSection] = useState<
    'messages' | 'achievements' | 'hackathons' | 'video' | 'content' | 'profile' | 'resume'
  >('messages');

  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    loadUnreadCount();
    const unsubscribe = subscribeMessages((msgs) => {
      const count = msgs.filter((m) => !m.read && !m.archived).length;
      setUnreadCount(count);
    });
    return () => unsubscribe();
  }, []);

  const loadUnreadCount = async () => {
    const msgs = await getMessages();
    const count = msgs.filter((m) => !m.read && !m.archived).length;
    setUnreadCount(count);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      
      {/* Top Admin Header */}
      <header className="border-b border-slate-800/80 bg-slate-900/90 backdrop-blur-xl sticky top-0 z-40 px-4 sm:px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          
          {/* Left Title */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold shadow-lg shadow-emerald-950">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-extrabold text-white">Pallavi R • Workspace CMS</h1>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold tracking-wide uppercase border border-emerald-500/30">
                  Live Firestore
                </span>
              </div>
              <p className="text-xs text-slate-400 font-mono">
                Authenticated Admin: <span className="text-emerald-400">{userEmail}</span>
              </p>
            </div>
          </div>

          {/* Right Action buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={onViewPublicPortfolio}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-all border border-slate-700/80 shadow-md"
            >
              <Eye className="w-4 h-4 text-emerald-400" />
              <span className="hidden sm:inline">View Public Portfolio</span>
            </button>

            <button
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-red-950/60 hover:bg-red-900 text-red-300 text-xs font-semibold transition-all border border-red-800/40"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>

        </div>
      </header>

      {/* Main Container */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Sidebar Nav */}
        <aside className="lg:col-span-3 space-y-2">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block px-3 mb-2">
            CMS Modules
          </span>

          <button
            onClick={() => setActiveSection('messages')}
            className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-xs font-bold transition-all text-left ${
              activeSection === 'messages'
                ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20'
                : 'bg-slate-900/80 border border-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-900'
            }`}
          >
            <div className="flex items-center gap-3">
              <MessageSquare className="w-4 h-4" />
              <span>Messages / Inbox</span>
            </div>
            {unreadCount > 0 && (
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                  activeSection === 'messages'
                    ? 'bg-slate-950 text-emerald-400'
                    : 'bg-emerald-500 text-slate-950'
                }`}
              >
                {unreadCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveSection('achievements')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all text-left ${
              activeSection === 'achievements'
                ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20'
                : 'bg-slate-900/80 border border-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-900'
            }`}
          >
            <Trophy className="w-4 h-4" />
            <span>Achievements & Honors</span>
          </button>

          <button
            onClick={() => setActiveSection('hackathons')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all text-left ${
              activeSection === 'hackathons'
                ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20'
                : 'bg-slate-900/80 border border-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-900'
            }`}
          >
            <Terminal className="w-4 h-4" />
            <span>Hackathons & Competitions</span>
          </button>

          <button
            onClick={() => setActiveSection('video')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all text-left ${
              activeSection === 'video'
                ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20'
                : 'bg-slate-900/80 border border-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-900'
            }`}
          >
            <Video className="w-4 h-4" />
            <span>Introduction Video</span>
          </button>

          <button
            onClick={() => setActiveSection('content')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all text-left ${
              activeSection === 'content'
                ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20'
                : 'bg-slate-900/80 border border-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-900'
            }`}
          >
            <Layout className="w-4 h-4" />
            <span>Portfolio Sections</span>
          </button>

          <button
            onClick={() => setActiveSection('profile')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all text-left ${
              activeSection === 'profile'
                ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20'
                : 'bg-slate-900/80 border border-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-900'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Profile Photo</span>
          </button>

          <button
            onClick={() => setActiveSection('resume')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all text-left ${
              activeSection === 'resume'
                ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20'
                : 'bg-slate-900/80 border border-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-900'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Private Resume Repo</span>
          </button>

          <div className="pt-6 px-3 text-xs text-slate-500 space-y-2 border-t border-slate-800/80">
            <div className="flex items-center gap-1.5 text-emerald-400">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span className="font-semibold font-mono">Firebase Storage & Firestore</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Real-time synchronization active across Firestore database collections and client view.
            </p>
          </div>
        </aside>

        {/* Content Area */}
        <main className="lg:col-span-9">
          {activeSection === 'messages' && <MessagesEditor />}
          {activeSection === 'achievements' && <AchievementsEditor />}
          {activeSection === 'hackathons' && <HackathonsEditor />}
          {activeSection === 'video' && <VideoEditor />}
          {activeSection === 'content' && <ContentSectionsEditor />}
          {activeSection === 'profile' && <ProfileEditor />}
          {activeSection === 'resume' && <ResumeEditor />}
        </main>

      </div>

    </div>
  );
};
