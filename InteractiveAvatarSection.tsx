import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  User,
  BrainCircuit,
  Code2,
  Cpu,
  Terminal,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  Zap,
  Activity,
  Layers,
  CheckCircle2,
  RotateCcw,
  Compass,
  GraduationCap,
  Award,
  Flame,
  Radio,
  Eye
} from 'lucide-react';
import { ProfileConfig, HeroContent, SkillItem } from '../../types';
import pallaviAvatar from '../../assets/images/user_uploaded_avatar_1786604848625.jpg';

interface InteractiveAvatarSectionProps {
  profile: ProfileConfig;
  hero?: HeroContent;
  skills?: SkillItem[];
}

type AuraTheme = 'emerald' | 'cyan' | 'violet' | 'amber';

interface Hotspot {
  id: string;
  title: string;
  subtitle: string;
  icon: any;
  color: string;
  posClass: string;
  detail: string;
}

const HOTSPOTS: Hotspot[] = [
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    subtitle: 'Core Specialization',
    icon: BrainCircuit,
    color: 'from-emerald-400 to-teal-500',
    posClass: 'top-6 -left-4 sm:-left-10',
    detail: 'Specialized in PyTorch deep learning, neural networks, and computer vision algorithms.'
  },
  {
    id: 'btech',
    title: 'B.Tech CSE (AI & ML)',
    subtitle: 'Academic Foundation',
    icon: GraduationCap,
    color: 'from-teal-400 to-cyan-500',
    posClass: 'top-1/3 -right-4 sm:-right-10',
    detail: 'Pursuing CSE with focus on Artificial Intelligence, Data Structures, and Core Computing.'
  },
  {
    id: 'software',
    title: 'Full-Stack Software',
    subtitle: 'React & FastAPI',
    icon: Code2,
    color: 'from-cyan-400 to-blue-500',
    posClass: 'bottom-20 -left-4 sm:-left-10',
    detail: 'Crafting responsive user interfaces with React, Node.js microservices, and databases.'
  },
  {
    id: 'vision',
    title: 'Computer Vision',
    subtitle: 'OpenCV & Image Processing',
    icon: Cpu,
    color: 'from-amber-400 to-emerald-500',
    posClass: 'bottom-6 -right-4 sm:-right-10',
    detail: 'Building visual feature extraction, object recognition, and style transformation engines.'
  }
];

export const InteractiveAvatarSection: React.FC<InteractiveAvatarSectionProps> = ({
  profile,
  hero,
  skills
}) => {
  const avatarImage = profile.photoUrl || pallaviAvatar;

  // 3D Motion State
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  // Customization & Speech State
  const [aura, setAura] = useState<AuraTheme>('emerald');
  const [activeHotspot, setActiveHotspot] = useState<Hotspot | null>(HOTSPOTS[0]);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [fullscreenModal, setFullscreenModal] = useState(false);
  const [orbitSpeed, setOrbitSpeed] = useState<'normal' | 'fast' | 'pulse'>('normal');
  const [filterMode, setFilterMode] = useState<'normal' | 'matrix' | 'hdr' | 'cyber'>('normal');

  // Handle 3D Tilt on Mouse Move
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rY = ((x - centerX) / centerX) * 15; // Max 15 deg tilt
    const rX = -((y - centerY) / centerY) * 15;

    setRotateX(rX);
    setRotateY(rY);
    setGlarePos({
      x: Math.round((x / rect.width) * 100),
      y: Math.round((y / rect.height) * 100)
    });
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setIsHovered(false);
  };

  // Web Speech API Voice Greeting
  const toggleSpeechGreeting = () => {
    if (!('speechSynthesis' in window)) {
      alert('Speech synthesis is not supported in this browser.');
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    } else {
      window.speechSynthesis.cancel();
      const text = `Hi, I am Pallavi R, Computer Science Engineering Student specializing in Artificial Intelligence and Machine Learning. Welcome to my interactive portfolio!`;
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.95;
      utterance.pitch = 1.0;
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      window.speechSynthesis.speak(utterance);
      setIsSpeaking(true);
    }
  };

  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Theme color maps
  const auraGradients: Record<AuraTheme, { bg: string; border: string; glow: string; text: string }> = {
    emerald: {
      bg: 'from-emerald-500/20 via-teal-500/10 to-slate-950',
      border: 'border-emerald-500/40',
      glow: 'shadow-emerald-500/30',
      text: 'text-emerald-400'
    },
    cyan: {
      bg: 'from-cyan-500/20 via-blue-500/10 to-slate-950',
      border: 'border-cyan-500/40',
      glow: 'shadow-cyan-500/30',
      text: 'text-cyan-400'
    },
    violet: {
      bg: 'from-purple-500/20 via-fuchsia-500/10 to-slate-950',
      border: 'border-purple-500/40',
      glow: 'shadow-purple-500/30',
      text: 'text-purple-400'
    },
    amber: {
      bg: 'from-amber-500/20 via-orange-500/10 to-slate-950',
      border: 'border-amber-500/40',
      glow: 'shadow-amber-500/30',
      text: 'text-amber-400'
    }
  };

  const activeAura = auraGradients[aura];

  return (
    <section id="avatar-showcase" className="py-20 relative overflow-hidden select-none">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider shadow-lg">
            <User className="w-3.5 h-3.5 text-emerald-400" />
            <span>Interactive Identity</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Developer Avatar & Profile Showcase
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Hover, tilt, and interact with Pallavi R's 3D responsive profile portrait, holographic feature orbits, and live audio synthesizer.
          </p>
        </div>

        {/* Main Grid Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Controls & Customizer Panel */}
          <div className="lg:col-span-4 space-y-6 order-2 lg:order-1">
            
            {/* Customization Card */}
            <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-2xl backdrop-blur-xl space-y-5">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-emerald-400" />
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">Interactive Aura</h3>
                </div>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">
                  3D Tilt Active
                </span>
              </div>

              {/* Aura Theme Selector */}
              <div className="space-y-2">
                <label className="text-xs font-medium text-slate-400 block">Choose Ambient Holographic Aura:</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setAura('emerald')}
                    className={`p-2.5 rounded-xl border text-xs font-bold transition-all flex items-center gap-2 ${
                      aura === 'emerald'
                        ? 'bg-emerald-950 border-emerald-500 text-emerald-300 shadow-lg shadow-emerald-950'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <span className="w-3 h-3 rounded-full bg-emerald-400" />
                    <span>Emerald Matrix</span>
                  </button>

                  <button
                    onClick={() => setAura('cyan')}
                    className={`p-2.5 rounded-xl border text-xs font-bold transition-all flex items-center gap-2 ${
                      aura === 'cyan'
                        ? 'bg-cyan-950 border-cyan-500 text-cyan-300 shadow-lg shadow-cyan-950'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <span className="w-3 h-3 rounded-full bg-cyan-400" />
                    <span>Cyber Cyan</span>
                  </button>

                  <button
                    onClick={() => setAura('violet')}
                    className={`p-2.5 rounded-xl border text-xs font-bold transition-all flex items-center gap-2 ${
                      aura === 'violet'
                        ? 'bg-purple-950 border-purple-500 text-purple-300 shadow-lg shadow-purple-950'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <span className="w-3 h-3 rounded-full bg-purple-400" />
                    <span>Deep Violet</span>
                  </button>

                  <button
                    onClick={() => setAura('amber')}
                    className={`p-2.5 rounded-xl border text-xs font-bold transition-all flex items-center gap-2 ${
                      aura === 'amber'
                        ? 'bg-amber-950 border-amber-500 text-amber-300 shadow-lg shadow-amber-950'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <span className="w-3 h-3 rounded-full bg-amber-400" />
                    <span>Solar Energy</span>
                  </button>
                </div>
              </div>

              {/* Photo Filter Mode */}
              <div className="space-y-2">
                <label className="text-xs font-medium text-slate-400 block">Avatar Render Mode:</label>
                <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
                  {(['normal', 'matrix', 'hdr', 'cyber'] as const).map((mode) => (
                    <button
                      key={mode}
                      onClick={() => setFilterMode(mode)}
                      className={`flex-1 py-1.5 rounded-lg text-[11px] font-bold capitalize transition-all ${
                        filterMode === mode
                          ? 'bg-emerald-500 text-slate-950'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>

              {/* Interactive Audio Greeting Trigger */}
              <div className="pt-2">
                <button
                  onClick={toggleSpeechGreeting}
                  className={`w-full py-3 px-4 rounded-2xl border font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-lg ${
                    isSpeaking
                      ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-emerald-500/30 animate-pulse'
                      : 'bg-slate-950 hover:bg-slate-900 text-emerald-400 border-emerald-500/40 hover:border-emerald-500'
                  }`}
                >
                  {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  <span>{isSpeaking ? 'Pause Audio Introduction' : 'Play Audio Introduction'}</span>
                </button>
              </div>

            </div>

            {/* Active Hotspot Info Card */}
            {activeHotspot && (
              <motion.div
                key={activeHotspot.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-5 rounded-3xl bg-slate-900/90 border border-emerald-500/30 shadow-xl space-y-2"
              >
                <div className="flex items-center gap-2">
                  <div className={`p-2 rounded-xl bg-gradient-to-r ${activeHotspot.color} text-slate-950 font-bold`}>
                    <activeHotspot.icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold text-white">{activeHotspot.title}</h4>
                    <p className="text-[11px] text-emerald-400 font-mono">{activeHotspot.subtitle}</p>
                  </div>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed pt-1">
                  {activeHotspot.detail}
                </p>
              </motion.div>
            )}

          </div>

          {/* Center Column - Interactive 3D Avatar Card Frame */}
          <div className="lg:col-span-8 order-1 lg:order-2 flex flex-col items-center justify-center relative">
            
            {/* Interactive 3D Tilt Container */}
            <div
              ref={cardRef}
              onMouseMove={handleMouseMove}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={handleMouseLeave}
              className="relative cursor-pointer transition-transform duration-100 ease-out perspective-1000 my-4"
              style={{
                transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${isHovered ? 1.03 : 1}, ${isHovered ? 1.03 : 1}, 1)`,
                transformStyle: 'preserve-3d'
              }}
            >
              
              {/* Concentric Rotating Holographic Tech Rings */}
              <div className="absolute inset-0 -m-8 sm:-m-12 rounded-full border border-emerald-500/20 animate-[spin_20s_linear_infinite] pointer-events-none" />
              <div className="absolute inset-0 -m-16 sm:-m-20 rounded-full border border-teal-500/10 animate-[spin_35s_linear_infinite_reverse] pointer-events-none" />

              {/* Floating Hotspot Pills attached around frame */}
              {HOTSPOTS.map((spot) => {
                const isActive = activeHotspot?.id === spot.id;
                const SpotIcon = spot.icon;
                return (
                  <button
                    key={spot.id}
                    onClick={() => setActiveHotspot(spot)}
                    className={`absolute z-30 ${spot.posClass} p-2 sm:px-3 sm:py-1.5 rounded-2xl border text-xs font-bold transition-all shadow-xl flex items-center gap-2 backdrop-blur-md ${
                      isActive
                        ? 'bg-slate-900 border-emerald-400 text-emerald-300 scale-110 shadow-emerald-500/40'
                        : 'bg-slate-950/80 border-slate-800 text-slate-300 hover:border-slate-700 hover:scale-105'
                    }`}
                  >
                    <SpotIcon className={`w-3.5 h-3.5 ${isActive ? 'text-emerald-400' : 'text-slate-400'}`} />
                    <span className="hidden sm:inline">{spot.title}</span>
                  </button>
                );
              })}

              {/* Main Avatar Card Frame */}
              <div className={`relative w-72 h-72 sm:w-96 sm:h-96 rounded-full p-2 bg-gradient-to-b ${activeAura.bg} border ${activeAura.border} shadow-2xl ${activeAura.glow} backdrop-blur-2xl transition-all duration-300 group`}>
                
                {/* Outer Glow Ring */}
                <div className="w-full h-full rounded-full p-2 bg-slate-950 border border-slate-800/90 relative overflow-hidden flex items-center justify-center">
                  
                  {/* Monogram Badge or Photo Element */}
                  {profile.photoUrl ? (
                    <img
                      src={profile.photoUrl}
                      alt="Pallavi R Profile Avatar"
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover rounded-full transition-all duration-500 group-hover:scale-105 ${
                        filterMode === 'matrix'
                          ? 'hue-rotate-90 contrast-125 saturate-150'
                          : filterMode === 'hdr'
                          ? 'contrast-125 brightness-110'
                          : filterMode === 'cyber'
                          ? 'invert-0 sepia-0 hue-rotate-180'
                          : ''
                      }`}
                    />
                  ) : (
                    <div className="w-full h-full rounded-full bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 flex flex-col items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
                      {/* Grid / Circuit effect */}
                      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:16px_16px]" />
                      
                      {/* Inner ambient glow */}
                      <div className="absolute w-48 h-48 rounded-full bg-emerald-500/20 blur-2xl pointer-events-none" />

                      {/* Stylized PR Monogram Letters */}
                      <span className="font-black text-7xl sm:text-8xl tracking-tighter text-transparent bg-clip-text bg-gradient-to-tr from-emerald-400 via-teal-200 to-cyan-400 drop-shadow-[0_0_35px_rgba(16,185,129,0.6)] z-10">
                        PR
                      </span>

                      <span className="text-xs font-mono tracking-widest uppercase text-emerald-300 bg-slate-900/90 px-4 py-1 rounded-full border border-emerald-700/60 z-10 shadow-lg mt-1">
                        Pallavi R • Portfolio
                      </span>
                    </div>
                  )}

                  {/* Mouse Glare Reflection Overlay */}
                  <div
                    className="absolute inset-0 rounded-full pointer-events-none opacity-0 group-hover:opacity-30 transition-opacity duration-300"
                    style={{
                      background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0) 60%)`
                    }}
                  />

                  {/* Live Status Badge Overlay */}
                  <div className="absolute bottom-4 z-20 px-4 py-1.5 rounded-full bg-slate-950/90 border border-emerald-500/50 text-emerald-300 text-xs font-extrabold shadow-xl backdrop-blur-md flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                    <span>Pallavi R • AI & ML</span>
                  </div>

                  {/* Fullscreen Zoom Trigger */}
                  <button
                    onClick={() => setFullscreenModal(true)}
                    className="absolute top-4 right-4 z-20 p-2 rounded-full bg-slate-950/80 border border-slate-700 text-slate-300 hover:text-emerald-400 hover:border-emerald-500 transition-all opacity-0 group-hover:opacity-100 shadow-lg"
                    title="Zoom High-Res Avatar"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>

                </div>

              </div>

            </div>

            {/* Hint subtitle */}
            <div className="mt-6 flex items-center gap-2 text-xs font-mono text-slate-400">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              <span>Hover or tap avatar & hotspots to explore technical profile</span>
            </div>

          </div>

        </div>

      </div>

      {/* Fullscreen High-Res Portrait Modal */}
      <AnimatePresence>
        {fullscreenModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-2xl flex items-center justify-center p-4"
            onClick={() => setFullscreenModal(false)}
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-lg w-full bg-slate-900 border border-emerald-500/50 rounded-3xl p-6 shadow-2xl relative space-y-4"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2 text-white font-bold text-sm">
                  <User className="w-4 h-4 text-emerald-400" />
                  <span>Pallavi R • High-Res Profile Avatar</span>
                </div>
                <button
                  onClick={() => setFullscreenModal(false)}
                  className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
                >
                  <Minimize2 className="w-4 h-4" />
                </button>
              </div>

              <div className="w-full aspect-square rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 flex items-center justify-center relative">
                {profile.photoUrl ? (
                  <img
                    src={profile.photoUrl}
                    alt="Pallavi R High-Res Avatar"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 flex flex-col items-center justify-center space-y-2 relative overflow-hidden">
                    <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:16px_16px]" />
                    <span className="font-black text-8xl tracking-tighter text-transparent bg-clip-text bg-gradient-to-tr from-emerald-400 via-teal-200 to-cyan-400 drop-shadow-[0_0_40px_rgba(16,185,129,0.6)]">
                      PR
                    </span>
                    <span className="text-xs font-mono tracking-widest text-emerald-400 bg-slate-900/90 px-4 py-1 rounded-full border border-emerald-800/60">
                      Pallavi R • Monogram Identity
                    </span>
                  </div>
                )}
              </div>

              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1 text-xs">
                <p className="font-bold text-white">Pallavi R — Computer Science & AI Student</p>
                <p className="text-slate-400">
                  Specialized in Artificial Intelligence, Deep Neural Networks, Computer Vision, and Full Stack Software Engineering.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};
