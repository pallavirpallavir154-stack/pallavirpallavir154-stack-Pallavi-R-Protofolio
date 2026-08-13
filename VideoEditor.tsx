import React, { useState, useEffect } from 'react';
import { getVideoConfig, saveVideoConfig } from '../../../services/dataService';
import { storage, isFirebaseConfigured } from '../../../services/firebase';
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { VideoConfig } from '../../../types';
import {
  Video,
  Eye,
  EyeOff,
  Upload,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Film,
  Trash2,
  RotateCcw,
  Bot,
  Image as ImageIcon
} from 'lucide-react';

export const VideoEditor: React.FC = () => {
  const [config, setConfig] = useState<VideoConfig>({
    mode: 'personalVideo',
    videoType: 'ai',
    personalVideoUrl: 'ai_story',
    posterImageUrl: '',
    heading: 'My Story',
    title: 'Pallavi R — AI Engineer & Software Developer',
    description: 'An AI-generated professional introduction detailing my journey in B.Tech CSE (AI & ML), computer vision research, hackathons, and software development goals.',
    caption: 'Pallavi R • Personal Journey & Developer Story',
    status: 'published'
  });

  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    loadConfig();
  }, []);

  const loadConfig = async () => {
    const data = await getVideoConfig();
    setConfig(data);
  };

  const handleSaveConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    await saveVideoConfig(config);
    setSuccessMsg('My Story Video configuration saved and synced to Firestore!');
    setTimeout(() => setSuccessMsg(null), 3000);
  };

  const handleVideoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setProgress(10);
    setErrorMsg(null);
    setSuccessMsg(null);

    const storagePath = `portfolio/video/${Date.now()}_${file.name}`;

    try {
      if (isFirebaseConfigured() && storage) {
        const storageRef = ref(storage, storagePath);
        const task = uploadBytesResumable(storageRef, file);

        task.on(
          'state_changed',
          (snap) => {
            const pct = Math.round((snap.bytesTransferred / snap.totalBytes) * 100);
            setProgress(pct);
          },
          (err) => {
            setErrorMsg(err.message);
            setUploading(false);
          },
          async () => {
            const url = await getDownloadURL(task.snapshot.ref);
            const updated: VideoConfig = {
              ...config,
              personalVideoUrl: url,
              videoType: 'custom',
              mode: 'personalVideo',
              status: 'published',
              updatedAt: new Date().toISOString()
            };
            setConfig(updated);
            await saveVideoConfig(updated);
            setUploading(false);
            setSuccessMsg('Custom video uploaded to Firebase Storage and published!');
            setTimeout(() => setSuccessMsg(null), 3000);
          }
        );
      } else {
        setTimeout(async () => {
          const url = URL.createObjectURL(file);
          const updated: VideoConfig = {
            ...config,
            personalVideoUrl: url,
            videoType: 'custom',
            mode: 'personalVideo',
            status: 'published',
            updatedAt: new Date().toISOString()
          };
          setConfig(updated);
          await saveVideoConfig(updated);
          setUploading(false);
          setSuccessMsg('Video attached locally (Preview mode).');
          setTimeout(() => setSuccessMsg(null), 3000);
        }, 800);
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Video upload failed.');
      setUploading(false);
    }
  };

  const handlePosterUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (isFirebaseConfigured() && storage) {
      try {
        const storagePath = `portfolio/thumbnails/${Date.now()}_${file.name}`;
        const storageRef = ref(storage, storagePath);
        const uploadTask = uploadBytesResumable(storageRef, file);

        uploadTask.on(
          'state_changed',
          () => {},
          (err) => setErrorMsg(err.message),
          async () => {
            const url = await getDownloadURL(uploadTask.snapshot.ref);
            setConfig((prev) => ({ ...prev, posterImageUrl: url }));
            setSuccessMsg('Video thumbnail poster uploaded!');
            setTimeout(() => setSuccessMsg(null), 3000);
          }
        );
      } catch (err: any) {
        setErrorMsg('Thumbnail upload failed.');
      }
    } else {
      const url = URL.createObjectURL(file);
      setConfig((prev) => ({ ...prev, posterImageUrl: url }));
    }
  };

  const handleDeleteVideo = async () => {
    const updated: VideoConfig = {
      ...config,
      personalVideoUrl: '',
      videoType: 'custom',
      status: 'draft',
      updatedAt: new Date().toISOString()
    };
    setConfig(updated);
    await saveVideoConfig(updated);
    setSuccessMsg('Video file deleted. Fallback "coming soon" placeholder activated.');
    setTimeout(() => setSuccessMsg(null), 3000);
  };

  const handleResetToAIVideo = async () => {
    const updated: VideoConfig = {
      ...config,
      videoType: 'ai',
      personalVideoUrl: 'ai_story',
      status: 'published',
      updatedAt: new Date().toISOString()
    };
    setConfig(updated);
    await saveVideoConfig(updated);
    setSuccessMsg('Reset to Initial AI-Generated Video Presentation!');
    setTimeout(() => setSuccessMsg(null), 3000);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-2">
        <div className="flex items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Film className="w-5 h-5 text-emerald-400" />
              <h2 className="text-xl font-bold text-white">My Story Video CMS</h2>
            </div>
            <p className="text-slate-400 text-xs">
              Manage your personal introduction video. Initially displays the AI-generated professional introduction. Upload or replace with your own MP4/WebM video anytime via Firebase Storage.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setPreviewOpen(!previewOpen)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 shrink-0"
          >
            <Eye className="w-4 h-4 text-emerald-400" />
            <span>{previewOpen ? 'Hide Preview' : 'Preview Video'}</span>
          </button>
        </div>
      </div>

      {successMsg && (
        <div className="p-4 rounded-2xl bg-emerald-950/80 border border-emerald-500/50 flex items-center gap-3 text-emerald-300 text-xs font-semibold">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div className="p-4 rounded-2xl bg-red-950/80 border border-red-500/50 flex items-center gap-3 text-red-200 text-xs">
          <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Main Settings Form */}
      <form onSubmit={handleSaveConfig} className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-6">
        
        {/* Source Mode Toggle */}
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
          <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">Active Video Source Mode</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={handleResetToAIVideo}
              className={`p-4 rounded-xl border text-left space-y-1 transition-all ${
                config.videoType === 'ai' || config.personalVideoUrl === 'ai_story'
                  ? 'bg-emerald-500/10 border-emerald-500 text-emerald-300'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-2 font-bold text-xs">
                <Bot className="w-4 h-4 text-emerald-400" />
                <span>Initial AI-Generated Video</span>
              </div>
              <p className="text-[11px] text-slate-400">
                Cinematic tech motion presentation summarizing Pallavi R's background, AI focus, projects, and goals.
              </p>
            </button>

            <div
              className={`p-4 rounded-xl border text-left space-y-1 ${
                config.videoType === 'custom' && config.personalVideoUrl && config.personalVideoUrl !== 'ai_story'
                  ? 'bg-emerald-500/10 border-emerald-500 text-emerald-300'
                  : 'bg-slate-900 border-slate-800 text-slate-400'
              }`}
            >
              <div className="flex items-center gap-2 font-bold text-xs text-white">
                <Video className="w-4 h-4 text-emerald-400" />
                <span>Custom Uploaded Video</span>
              </div>
              <p className="text-[11px] text-slate-400">
                Your personal MP4 / WebM video file uploaded to Firebase Storage.
              </p>
            </div>
          </div>
        </div>

        {/* Section Heading & Subtitle */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-400">Section Heading</label>
            <input
              type="text"
              value={config.heading || 'My Story'}
              onChange={(e) => setConfig({ ...config, heading: e.target.value })}
              placeholder="e.g. My Story / Developer Overview"
              className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-400">Video Title</label>
            <input
              type="text"
              value={config.title || ''}
              onChange={(e) => setConfig({ ...config, title: e.target.value })}
              placeholder="e.g. Pallavi R — AI Engineer & Software Developer"
              className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-400">Short Description</label>
          <textarea
            rows={3}
            value={config.description || ''}
            onChange={(e) => setConfig({ ...config, description: e.target.value })}
            placeholder="A brief introduction to your background, expertise, and goals..."
            className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500 resize-none"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-400">Video Caption</label>
          <input
            type="text"
            value={config.caption || ''}
            onChange={(e) => setConfig({ ...config, caption: e.target.value })}
            placeholder="e.g. Pallavi R • Personal Journey & Developer Story"
            className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
          />
        </div>

        {/* Video & Poster Upload Controls */}
        <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
          <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Video File & Poster Upload (Firebase Storage)</h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Replace / Upload Video File */}
            <div className="space-y-2 p-4 rounded-xl bg-slate-900 border border-slate-800">
              <span className="text-xs font-semibold text-slate-300 block">Personal Video File</span>
              <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs cursor-pointer transition-all w-full justify-center">
                <Upload className="w-4 h-4" />
                <span>{config.personalVideoUrl && config.personalVideoUrl !== 'ai_story' ? 'Replace Video File' : 'Upload Video File (MP4/WebM)'}</span>
                <input
                  type="file"
                  accept="video/mp4,video/webm"
                  onChange={handleVideoUpload}
                  className="hidden"
                />
              </label>

              {config.personalVideoUrl && config.personalVideoUrl !== 'ai_story' && (
                <button
                  type="button"
                  onClick={handleDeleteVideo}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-red-950/60 hover:bg-red-900 text-red-300 text-xs font-semibold border border-red-800/40 w-full"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete Custom Video</span>
                </button>
              )}
            </div>

            {/* Thumbnail Poster Image */}
            <div className="space-y-2 p-4 rounded-xl bg-slate-900 border border-slate-800">
              <span className="text-xs font-semibold text-slate-300 block">Video Poster Thumbnail</span>
              <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs cursor-pointer border border-slate-700 transition-all w-full justify-center">
                <ImageIcon className="w-4 h-4 text-emerald-400" />
                <span>{config.posterImageUrl ? 'Change Thumbnail' : 'Upload Thumbnail'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePosterUpload}
                  className="hidden"
                />
              </label>

              {config.posterImageUrl && (
                <button
                  type="button"
                  onClick={() => setConfig({ ...config, posterImageUrl: '' })}
                  className="text-[11px] text-red-400 hover:underline block text-center"
                >
                  Remove Poster
                </button>
              )}
            </div>

          </div>

          {uploading && (
            <div className="space-y-1 pt-2">
              <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden border border-slate-800">
                <div className="bg-emerald-500 h-full rounded-full transition-all" style={{ width: `${progress}%` }} />
              </div>
              <span className="text-xs text-slate-400 font-mono">Uploading video file to Firebase Storage: {progress}%</span>
            </div>
          )}

          {config.personalVideoUrl && config.personalVideoUrl !== 'ai_story' && (
            <div className="pt-2 space-y-2">
              <span className="text-xs text-emerald-400 font-mono block">Custom Video Active</span>
              <video
                src={config.personalVideoUrl}
                poster={config.posterImageUrl}
                controls
                className="max-h-48 rounded-xl border border-slate-800"
              />
            </div>
          )}
        </div>

        {/* Status / Publish Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-slate-400">Publish Status:</span>
            <button
              type="button"
              onClick={() => setConfig({ ...config, status: 'published' })}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                config.status === 'published'
                  ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                  : 'bg-slate-950 text-slate-400 border border-slate-800'
              }`}
            >
              Published
            </button>
            <button
              type="button"
              onClick={() => setConfig({ ...config, status: 'draft' })}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                config.status === 'draft'
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                  : 'bg-slate-950 text-slate-400 border border-slate-800'
              }`}
            >
              Draft (Unpublished)
            </button>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleResetToAIVideo}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold border border-slate-700"
            >
              Reset to AI Video
            </button>

            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20"
            >
              Save & Publish Changes
            </button>
          </div>
        </div>

      </form>

    </div>
  );
};
