import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  Sparkles,
  Terminal,
  Code2,
  Cpu,
  FolderGit2,
  Film,
  SkipForward,
  SkipBack,
  Bot,
  BrainCircuit,
  Layers,
  ChevronRight,
  Target,
  GraduationCap
} from 'lucide-react';
import { VideoConfig, ProfileConfig } from '../../types';

interface VideoSectionProps {
  videoConfig: VideoConfig;
  profile: ProfileConfig;
}

interface StoryScene {
  id: number;
  title: string;
  subtitle: string;
  badge: string;
  narrative: string;
  highlights: string[];
  techTags: string[];
  icon: any;
  accentColor: string;
  cardContent?: {
    type: 'project' | 'code' | 'skills' | 'goals';
    data: any;
  };
}

const STORY_SCENES: StoryScene[] = [
  {
    id: 1,
    title: "Hi, I'm Pallavi R",
    subtitle: 'B.Tech CSE (AI & ML) Student & Developer',
    badge: 'Introduction',
    narrative:
      "Welcome to my portfolio! I am a Computer Science & Engineering student specializing in Artificial Intelligence & Machine Learning, passionate about engineering modern software solutions.",
    highlights: [
      'Specialized in AI & Machine Learning',
      'Strong Foundation in Data Structures & Core CS',
      'Building User-Centric Full-Stack Applications'
    ],
    techTags: ['Python', 'Java', 'React', 'PyTorch'],
    icon: GraduationCap,
    accentColor: 'from-emerald-500 to-teal-600',
    cardContent: {
      type: 'code',
      data: {
        file: 'pallavi_profile.py',
        code: `class PallaviR:\n  degree = 'B.Tech CSE (AI & ML)'\n  focus = ['Artificial Intelligence', 'Computer Vision', 'Full-Stack Software']\n  location = 'Karnataka, India'`
      }
    }
  },
  {
    id: 2,
    title: 'Interest in AI & Technology',
    subtitle: 'Driven by Intelligence & Automation',
    badge: 'Core Passion',
    narrative:
      "My passion lies at the intersection of AI algorithms and practical software. I focus on computer vision, deep neural networks, and creating automated systems that solve complex problems.",
    highlights: [
      'Deep Neural Network Architectures',
      'Computer Vision & Object Detection',
      'Applied Machine Learning Algorithms'
    ],
    techTags: ['Computer Vision', 'PyTorch', 'OpenCV', 'Scikit-Learn'],
    icon: BrainCircuit,
    accentColor: 'from-teal-500 to-cyan-600',
    cardContent: {
      type: 'skills',
      data: [
        { name: 'Computer Vision', level: 88 },
        { name: 'Deep Learning', level: 85 },
        { name: 'Machine Learning', level: 87 }
      ]
    }
  },
  {
    id: 3,
    title: 'Software Development Journey',
    subtitle: 'Engineering Modern Web Applications',
    badge: 'Technical Stack',
    narrative:
      "Over my academic journey, I've built a comprehensive skillset spanning front-end craftsmanship, robust backend APIs, relational databases, and cloud integrations.",
    highlights: [
      'Interactive Frontend Interfaces with React & TypeScript',
      'RESTful Microservices using Node.js & FastAPI',
      'Firebase Authentication & Firestore Persistence'
    ],
    techTags: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'FastAPI', 'SQL'],
    icon: Code2,
    accentColor: 'from-emerald-400 to-emerald-600',
    cardContent: {
      type: 'code',
      data: {
        file: 'stack_architecture.ts',
        code: `const stack = {\n  frontend: ['React 18', 'TypeScript', 'Tailwind'],\n  backend: ['Express', 'FastAPI', 'Python'],\n  database: ['Firestore', 'PostgreSQL'],\n  cloud: ['Firebase', 'Cloud Run']\n};`
      }
    }
  },
  {
    id: 4,
    title: 'Featured Projects',
    subtitle: 'Turning Concepts into Deployed Applications',
    badge: 'Project Showcase',
    narrative:
      "I've designed and developed several practical applications, including SkillSphere AI for career readiness, StyleNova AI for computer vision fashion, and VibeFusion AI.",
    highlights: [
      'SkillSphere AI — Career Readiness Platform',
      'StyleNova AI — Computer Vision Style Assistant',
      'VibeFusion AI — Multimodal Content Suite'
    ],
    techTags: ['SkillSphere AI', 'StyleNova AI', 'VibeFusion AI'],
    icon: FolderGit2,
    accentColor: 'from-cyan-500 to-blue-600',
    cardContent: {
      type: 'project',
      data: [
        { title: 'SkillSphere AI', desc: 'AI Career Assessment Platform' },
        { title: 'StyleNova AI', desc: 'Computer Vision Recommendation Engine' },
        { title: 'VibeFusion AI', desc: 'Multimodal AI Media Hub' }
      ]
    }
  },
  {
    id: 5,
    title: 'Hackathon Participation',
    subtitle: 'Rapid Prototyping & Technical Competitions',
    badge: 'Hackathons',
    narrative:
      "Participating in online AI hackathons has sharpened my ability to rapidly prototype, collaborate under pressure, and engineer functional software under strict time constraints.",
    highlights: [
      'Global Online AI Hackathon Challenges',
      'Kaggle Computer Vision Competitions',
      'Rapid Solution Design & API Integration'
    ],
    techTags: ['Devpost', 'Kaggle', 'Rapid Prototyping', 'Team Work'],
    icon: Cpu,
    accentColor: 'from-amber-400 to-emerald-500',
    cardContent: {
      type: 'code',
      data: {
        file: 'hackathon_stats.json',
        code: `{\n  "events": "Global AI Online Hackathons",\n  "outcomes": "Functional Prototypes Delivered",\n  "focus": "Computer Vision & Smart Web Apps"\n}`
      }
    }
  },
  {
    id: 6,
    title: 'Exploring & Future Goals',
    subtitle: 'Continuous Growth & Innovation',
    badge: 'Future Outlook',
    narrative:
      "Currently, I am exploring multimodal models and cloud scalability. My goal is to work with forward-thinking teams, build impactful AI applications, and continuously expand my engineering capabilities.",
    highlights: [
      'Exploring Multimodal Neural Networks',
      'Cloud-Native Scalable Deployment',
      'Striving for Continuous Technical Excellence'
    ],
    techTags: ['Multimodal AI', 'Cloud Native', 'Continuous Learning', 'Software Impact'],
    icon: Target,
    accentColor: 'from-emerald-500 to-teal-400',
    cardContent: {
      type: 'goals',
      data: [
        'Engineer High-Impact AI Applications',
        'Master Scalable Cloud Infrastructure',
        'Collaborate with Innovative Tech Teams'
      ]
    }
  }
];

export const VideoSection: React.FC<VideoSectionProps> = ({ videoConfig, profile }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [currentSceneIndex, setCurrentSceneIndex] = useState(0);
  const [voiceEnabled, setVoiceEnabled] = useState(false);

  const isPublished = videoConfig.status !== 'draft';
  const isCustomVideo =
    !!videoConfig.personalVideoUrl &&
    videoConfig.personalVideoUrl !== 'ai_story' &&
    videoConfig.personalVideoUrl.startsWith('http');

  // Auto Scene Advancement for AI Presentation Mode when playing
  useEffect(() => {
    if (!isPlaying || isCustomVideo) return;

    const interval = setInterval(() => {
      setCurrentSceneIndex((prev) => (prev + 1) % STORY_SCENES.length);
    }, 8000);

    return () => clearInterval(interval);
  }, [isPlaying, isCustomVideo]);

  // Handle Speech Synthesis for AI Voice narration if requested
  useEffect(() => {
    if (!isPlaying || isCustomVideo || !voiceEnabled) {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      return;
    }

    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const currentScene = STORY_SCENES[currentSceneIndex];
      const utterance = new SpeechSynthesisUtterance(currentScene.narrative);
      utterance.rate = 0.95;
      utterance.pitch = 1.0;
      window.speechSynthesis.speak(utterance);
    }
  }, [currentSceneIndex, isPlaying, isCustomVideo, voiceEnabled]);

  const handleTogglePlay = () => {
    if (isCustomVideo) {
      if (!videoRef.current) return;
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play();
        setIsPlaying(true);
      }
    } else {
      setIsPlaying(!isPlaying);
    }
  };

  const handleToggleMute = () => {
    if (isCustomVideo) {
      if (!videoRef.current) return;
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    } else {
      setIsMuted(!isMuted);
      setVoiceEnabled(isMuted); // enable speech synthesis if unmuted
    }
  };

  const handleFullscreen = () => {
    if (!containerRef.current) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      containerRef.current.requestFullscreen().catch(() => {});
    }
  };

  const activeScene = STORY_SCENES[currentSceneIndex];

  return (
    <section id="video" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <Film className="w-3.5 h-3.5" />
            <span>Developer Overview</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            {videoConfig.heading || 'My Story'}
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            {videoConfig.description ||
              'A professional introduction detailing my journey in CSE-AIML, computer vision projects, hackathons, and software engineering goals.'}
          </p>
        </div>

        {/* Video Player / Showcase Container with Glass Styling */}
        <motion.div
          ref={containerRef}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto relative rounded-3xl p-1 bg-gradient-to-b from-slate-700/40 via-emerald-500/20 to-slate-900/90 shadow-2xl shadow-emerald-950/30 backdrop-blur-xl transition-all duration-300 hover:border-emerald-500/40"
        >
          <div className="relative rounded-[22px] overflow-hidden bg-slate-950 border border-slate-800/90 aspect-video flex flex-col justify-between group">
            
            {/* Header Badge Overlay */}
            <div className="absolute top-4 left-4 z-20 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-950/80 border border-emerald-500/30 text-emerald-400 text-xs font-semibold backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              <span>
                {isPublished
                  ? isCustomVideo
                    ? videoConfig.title || 'Pallavi R • Introduction Video'
                    : 'AI-Generated Professional Story Video'
                  : 'Developer Showcase'}
              </span>
            </div>

            {!isCustomVideo && isPublished && (
              <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/80 border border-slate-700/80 text-slate-300 text-[10px] font-mono">
                <Bot className="w-3 h-3 text-emerald-400" />
                <span>AI Story Presentation Mode</span>
              </div>
            )}

            {/* Main Video Body */}
            <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 overflow-hidden">
              
              {!isPublished ? (
                /* Fallback State when Unpublished or Draft */
                <div className="w-full h-full p-6 sm:p-10 flex flex-col justify-between relative overflow-hidden">
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a15_1px,transparent_1px),linear-gradient(to_bottom,#0f172a15_1px,transparent_1px)] bg-[size:3rem_3rem]" />
                  
                  <div className="relative z-10 flex items-center justify-between text-xs text-slate-400 font-mono pt-4">
                    <span className="flex items-center gap-2 text-emerald-400 font-semibold">
                      <Terminal className="w-4 h-4" /> pallavi_r_introduction.py
                    </span>
                    <span className="inline-block px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[11px] font-medium">
                      My Story video coming soon.
                    </span>
                  </div>

                  <div className="relative z-10 my-auto text-center space-y-4 max-w-2xl mx-auto w-full">
                    <div className="p-4 sm:p-5 rounded-2xl bg-slate-950/90 border border-slate-800 text-left font-mono text-xs space-y-2 shadow-2xl">
                      <div className="flex items-center gap-2 pb-2 border-b border-slate-800">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                        <span className="text-slate-500 text-[11px] ml-2">pallavi_overview.py</span>
                      </div>
                      <p className="text-slate-400"><span className="text-emerald-400">class</span> <span className="text-yellow-300">PallaviR</span>:</p>
                      <p className="text-slate-400 pl-4">degree = <span className="text-teal-300">'B.Tech CSE (AI & ML)'</span></p>
                      <p className="text-slate-400 pl-4">skills = [<span className="text-teal-300">'Python'</span>, <span className="text-teal-300">'PyTorch'</span>, <span className="text-teal-300">'React'</span>, <span className="text-teal-300">'Computer Vision'</span>]</p>
                      <p className="text-slate-400 pl-4">status = <span className="text-amber-300">'Personal video upload in progress'</span></p>
                    </div>
                  </div>

                  <div className="relative z-10 flex items-center justify-between text-xs text-slate-500">
                    <span>Pallavi R • Portfolio Overview</span>
                    <span>Firebase Storage Stream Active</span>
                  </div>
                </div>
              ) : isCustomVideo ? (
                /* Standard Custom Uploaded MP4 / WebM Video Player */
                <video
                  ref={videoRef}
                  src={videoConfig.personalVideoUrl}
                  poster={videoConfig.posterImageUrl}
                  preload="metadata"
                  muted={isMuted}
                  playsInline
                  onEnded={() => setIsPlaying(false)}
                  onClick={handleTogglePlay}
                  className="w-full h-full object-cover cursor-pointer"
                />
              ) : (
                /* Cinematic AI Story Video Presentation Player */
                <div className="w-full h-full relative p-6 sm:p-10 flex flex-col justify-between select-none">
                  
                  {/* Glowing Animated Background Grid */}
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a20_1px,transparent_1px),linear-gradient(to_bottom,#0f172a20_1px,transparent_1px)] bg-[size:2rem_2rem]" />
                  <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
                  <div className="absolute bottom-0 left-0 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

                  {/* Top Bar inside Canvas */}
                  <div className="relative z-10 flex items-center justify-between text-xs font-mono pt-4 text-slate-400">
                    <span className="flex items-center gap-2 text-emerald-400 font-bold">
                      <Terminal className="w-4 h-4" /> SCENE {activeScene.id} OF {STORY_SCENES.length}: {activeScene.badge.toUpperCase()}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300 text-[10px]">
                      AI Story Visualizer
                    </span>
                  </div>

                  {/* Animated Active Scene Content */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeScene.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.4 }}
                      className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center my-auto"
                    >
                      {/* Left Narrative Box */}
                      <div className="md:col-span-7 space-y-3 text-left">
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
                          <activeScene.icon className="w-3.5 h-3.5" />
                          <span>{activeScene.badge}</span>
                        </div>
                        <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                          {activeScene.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-emerald-300/90 font-medium">
                          {activeScene.subtitle}
                        </p>
                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pt-1">
                          "{activeScene.narrative}"
                        </p>

                        {activeScene.highlights && activeScene.highlights.length > 0 && (
                          <div className="space-y-1 pt-1 font-sans">
                            {activeScene.highlights.map((item, idx) => (
                              <div key={idx} className="flex items-center gap-2 text-[11px] sm:text-xs text-slate-300">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                                <span>{item}</span>
                              </div>
                            ))}
                          </div>
                        )}

                        <div className="flex flex-wrap gap-1.5 pt-2">
                          {activeScene.techTags.map((tag) => (
                            <span key={tag} className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400 text-[10px] font-mono">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Right Visual Card */}
                      <div className="md:col-span-5">
                        {activeScene.cardContent?.type === 'code' && (
                          <div className="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 font-mono text-[11px] text-slate-300 space-y-2 shadow-2xl">
                            <div className="flex items-center gap-1.5 pb-2 border-b border-slate-800 text-slate-500 text-[10px]">
                              <Code2 className="w-3 h-3 text-emerald-400" />
                              <span>{activeScene.cardContent.data.file}</span>
                            </div>
                            <pre className="text-emerald-400/90 whitespace-pre-wrap leading-relaxed">
                              {activeScene.cardContent.data.code}
                            </pre>
                          </div>
                        )}

                        {activeScene.cardContent?.type === 'skills' && (
                          <div className="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 space-y-3 shadow-2xl">
                            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Key Proficiency</h4>
                            {activeScene.cardContent.data.map((sk: any) => (
                              <div key={sk.name} className="space-y-1">
                                <div className="flex justify-between text-xs text-slate-300">
                                  <span>{sk.name}</span>
                                  <span className="text-emerald-400 font-mono">{sk.level}%</span>
                                </div>
                                <div className="w-full bg-slate-900 rounded-full h-1.5 overflow-hidden border border-slate-800">
                                  <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${sk.level}%` }} />
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        {activeScene.cardContent?.type === 'project' && (
                          <div className="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 space-y-2 shadow-2xl">
                            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Project Innovations</h4>
                            {activeScene.cardContent.data.map((p: any) => (
                              <div key={p.title} className="p-2 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between text-xs">
                                <span className="font-bold text-white">{p.title}</span>
                                <span className="text-slate-400 text-[10px]">{p.desc}</span>
                              </div>
                            ))}
                          </div>
                        )}

                        {activeScene.cardContent?.type === 'goals' && (
                          <div className="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 space-y-2 shadow-2xl">
                            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Career Objectives</h4>
                            {activeScene.cardContent.data.map((g: string, i: number) => (
                              <div key={i} className="flex items-center gap-2 text-xs text-slate-300">
                                <ChevronRight className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                                <span>{g}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  {/* Scene Navigation Scrubber */}
                  <div className="relative z-10 flex items-center justify-between gap-2 pt-2 border-t border-slate-800/80">
                    <div className="flex items-center gap-1.5">
                      {STORY_SCENES.map((scene, idx) => (
                        <button
                          key={scene.id}
                          onClick={() => setCurrentSceneIndex(idx)}
                          className={`h-1.5 rounded-full transition-all ${
                            idx === currentSceneIndex ? 'w-8 bg-emerald-400' : 'w-2 bg-slate-800 hover:bg-slate-700'
                          }`}
                          title={`Scene ${scene.id}: ${scene.badge}`}
                        />
                      ))}
                    </div>

                    <div className="text-[11px] text-slate-500 font-mono">
                      Visual Representation of Story • No AI Avatar Pretense
                    </div>
                  </div>

                </div>
              )}
            </div>

            {/* Bottom Controls Bar */}
            <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent flex items-center justify-between z-20">
              {isPublished ? (
                <>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleTogglePlay}
                      className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-700/80 text-white hover:text-emerald-400 hover:border-emerald-500 transition-all shadow-md"
                      title={isPlaying ? 'Pause' : 'Play Presentation'}
                    >
                      {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                    </button>

                    {!isCustomVideo && (
                      <>
                        <button
                          onClick={() => setCurrentSceneIndex((prev) => (prev - 1 + STORY_SCENES.length) % STORY_SCENES.length)}
                          className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-700/80 text-white hover:text-emerald-400 hover:border-emerald-500 transition-all shadow-md"
                          title="Previous Scene"
                        >
                          <SkipBack className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setCurrentSceneIndex((prev) => (prev + 1) % STORY_SCENES.length)}
                          className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-700/80 text-white hover:text-emerald-400 hover:border-emerald-500 transition-all shadow-md"
                          title="Next Scene"
                        >
                          <SkipForward className="w-4 h-4" />
                        </button>
                      </>
                    )}

                    <button
                      onClick={handleToggleMute}
                      className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-700/80 text-white hover:text-emerald-400 hover:border-emerald-500 transition-all shadow-md"
                      title={isMuted ? 'Unmute Voice/Audio' : 'Mute'}
                    >
                      {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    </button>

                    <button
                      onClick={handleFullscreen}
                      className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-700/80 text-white hover:text-emerald-400 hover:border-emerald-500 transition-all shadow-md"
                      title="Fullscreen"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="text-right">
                    <span className="text-xs font-bold text-white block">
                      {videoConfig.title || 'Pallavi R — Introduction Video'}
                    </span>
                    <span className="text-[11px] text-emerald-400 font-mono">
                      {videoConfig.caption || 'Pallavi R • Personal Journey & Developer Story'}
                    </span>
                  </div>
                </>
              ) : (
                <div className="w-full flex items-center justify-between text-xs text-slate-400">
                  <span className="font-semibold text-white">{videoConfig.caption || 'Pallavi R • Developer Story'}</span>
                  <span className="text-slate-500 font-mono">Editable via Admin Dashboard</span>
                </div>
              )}
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};
