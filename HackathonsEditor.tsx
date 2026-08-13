import React, { useState, useEffect } from 'react';
import { HackathonItem } from '../../../types';
import { getHackathons, saveHackathon, deleteHackathon } from '../../../services/dataService';
import { storage, isFirebaseConfigured } from '../../../services/firebase';
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import {
  Terminal,
  Plus,
  Trash2,
  Edit2,
  Upload,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Github,
  Award,
  Video,
  FileText,
  AlertTriangle,
  Sparkles
} from 'lucide-react';

export const HackathonsEditor: React.FC = () => {
  const [hackathons, setHackathons] = useState<HackathonItem[]>([]);
  const [editingItem, setEditingItem] = useState<Partial<HackathonItem> | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [uploadingCert, setUploadingCert] = useState(false);
  const [certProgress, setCertProgress] = useState(0);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    loadHackathons();
  }, []);

  const loadHackathons = async () => {
    const data = await getHackathons();
    setHackathons(data);
  };

  const handleStartAdd = () => {
    setEditingItem({
      id: `hack_${Date.now()}`,
      name: '',
      platform: 'Online / Devpost',
      organization: '',
      date: new Date().getFullYear().toString(),
      role: 'Participant / AI Developer',
      description: '',
      theme: '',
      problemStatement: '',
      projectName: '',
      teamMembers: [],
      technologies: [],
      achievement: '',
      certificateUrl: '',
      projectUrl: '',
      githubUrl: '',
      liveDemoUrl: '',
      videoUrl: '',
      status: 'published'
    });
    setSuccessMsg(null);
    setErrorMsg(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem?.name || !editingItem?.description) {
      setErrorMsg('Hackathon name and description are required.');
      return;
    }

    const itemToSave: HackathonItem = {
      id: editingItem.id || `hack_${Date.now()}`,
      name: editingItem.name,
      platform: editingItem.platform || 'Online',
      organization: editingItem.organization || '',
      date: editingItem.date || new Date().getFullYear().toString(),
      role: editingItem.role || '',
      description: editingItem.description,
      theme: editingItem.theme || '',
      problemStatement: editingItem.problemStatement || '',
      projectName: editingItem.projectName || '',
      teamMembers: Array.isArray(editingItem.teamMembers)
        ? editingItem.teamMembers
        : typeof editingItem.teamMembers === 'string'
        ? (editingItem.teamMembers as string).split(',').map((s) => s.trim()).filter(Boolean)
        : [],
      technologies: Array.isArray(editingItem.technologies)
        ? editingItem.technologies
        : typeof editingItem.technologies === 'string'
        ? (editingItem.technologies as string).split(',').map((s) => s.trim()).filter(Boolean)
        : [],
      achievement: editingItem.achievement || '',
      certificateUrl: editingItem.certificateUrl || '',
      projectUrl: editingItem.projectUrl || editingItem.githubUrl || '',
      githubUrl: editingItem.githubUrl || '',
      liveDemoUrl: editingItem.liveDemoUrl || '',
      videoUrl: editingItem.videoUrl || '',
      status: editingItem.status || 'published',
      updatedAt: new Date().toISOString()
    };

    await saveHackathon(itemToSave);
    await loadHackathons();
    setEditingItem(null);
    setSuccessMsg('Hackathon saved successfully to live portfolio!');
    setTimeout(() => setSuccessMsg(null), 3000);
  };

  const handleDelete = async (id: string) => {
    await deleteHackathon(id);
    await loadHackathons();
    setDeleteConfirmId(null);
    setSuccessMsg('Hackathon entry removed.');
    setTimeout(() => setSuccessMsg(null), 3000);
  };

  const handleCertificateUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editingItem) return;

    setUploadingCert(true);
    setCertProgress(10);
    setErrorMsg(null);

    const storagePath = `portfolio/hackathons/${Date.now()}_${file.name}`;

    try {
      if (isFirebaseConfigured() && storage) {
        const storageRef = ref(storage, storagePath);
        const task = uploadBytesResumable(storageRef, file);

        task.on(
          'state_changed',
          (snap) => {
            const pct = Math.round((snap.bytesTransferred / snap.totalBytes) * 100);
            setCertProgress(pct);
          },
          (err) => {
            setErrorMsg(err.message);
            setUploadingCert(false);
          },
          async () => {
            const url = await getDownloadURL(task.snapshot.ref);
            setEditingItem({ ...editingItem, certificateUrl: url });
            setUploadingCert(false);
            setSuccessMsg('Certificate file uploaded to Firebase Storage!');
          }
        );
      } else {
        setTimeout(() => {
          const url = URL.createObjectURL(file);
          setEditingItem({ ...editingItem, certificateUrl: url });
          setUploadingCert(false);
          setSuccessMsg('Certificate file attached (Preview mode).');
        }, 600);
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'File upload failed.');
      setUploadingCert(false);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl">
      
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Terminal className="w-5 h-5 text-emerald-400" />
            <h2 className="text-xl font-bold text-white">Hackathons & Competitions Manager</h2>
          </div>
          <p className="text-slate-400 text-xs">
            Manage your hackathon entries, achievements, team roles, certificates, and code repositories dynamically.
          </p>
        </div>

        <button
          onClick={handleStartAdd}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20 transition-all shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add Hackathon</span>
        </button>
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

      {/* Add / Edit Form Modal Drawer */}
      {editingItem && (
        <form onSubmit={handleSave} className="p-6 sm:p-8 rounded-3xl bg-slate-900 border border-emerald-500/50 shadow-2xl space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-emerald-400" />
              <span>{editingItem.id ? 'Edit Hackathon Entry' : 'Add New Hackathon'}</span>
            </h3>
            <button
              type="button"
              onClick={() => setEditingItem(null)}
              className="text-xs text-slate-400 hover:text-white"
            >
              Cancel
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400">Hackathon Name *</label>
              <input
                type="text"
                required
                value={editingItem.name || ''}
                onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                placeholder="e.g. Global AI Hackathon 2024"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400">Organization / Host Platform</label>
              <input
                type="text"
                value={editingItem.platform || ''}
                onChange={(e) => setEditingItem({ ...editingItem, platform: e.target.value })}
                placeholder="e.g. Devpost / Kaggle / Google"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400">Date / Year</label>
              <input
                type="text"
                value={editingItem.date || ''}
                onChange={(e) => setEditingItem({ ...editingItem, date: e.target.value })}
                placeholder="e.g. Nov 2024"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400">Your Role</label>
              <input
                type="text"
                value={editingItem.role || ''}
                onChange={(e) => setEditingItem({ ...editingItem, role: e.target.value })}
                placeholder="e.g. AI Lead / Full Stack Developer"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400">Project Name</label>
              <input
                type="text"
                value={editingItem.projectName || ''}
                onChange={(e) => setEditingItem({ ...editingItem, projectName: e.target.value })}
                placeholder="e.g. SkillSphere AI"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400">Achievement / Result</label>
              <input
                type="text"
                value={editingItem.achievement || ''}
                onChange={(e) => setEditingItem({ ...editingItem, achievement: e.target.value })}
                placeholder="e.g. Winner / Top 5 / Best AI Innovation"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-400">Theme / Challenge Track</label>
            <input
              type="text"
              value={editingItem.theme || ''}
              onChange={(e) => setEditingItem({ ...editingItem, theme: e.target.value })}
              placeholder="e.g. Generative AI for Good / Healthcare Computer Vision"
              className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 text-xs focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-400">Problem Statement & Description *</label>
            <textarea
              required
              rows={3}
              value={editingItem.description || ''}
              onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
              placeholder="Describe the hackathon project, problem solved, and technical implementation..."
              className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 text-xs focus:outline-none focus:border-emerald-500 resize-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400">Technologies Used (comma-separated)</label>
              <input
                type="text"
                value={
                  Array.isArray(editingItem.technologies)
                    ? editingItem.technologies.join(', ')
                    : editingItem.technologies || ''
                }
                onChange={(e) => setEditingItem({ ...editingItem, technologies: e.target.value as any })}
                placeholder="Python, PyTorch, React, OpenCV"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400">Team Members (comma-separated)</label>
              <input
                type="text"
                value={
                  Array.isArray(editingItem.teamMembers)
                    ? editingItem.teamMembers.join(', ')
                    : editingItem.teamMembers || ''
                }
                onChange={(e) => setEditingItem({ ...editingItem, teamMembers: e.target.value as any })}
                placeholder="Pallavi R, Member 2"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400">GitHub Repository URL</label>
              <input
                type="url"
                value={editingItem.githubUrl || ''}
                onChange={(e) => setEditingItem({ ...editingItem, githubUrl: e.target.value })}
                placeholder="https://github.com/..."
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400">Live Demo / Project URL</label>
              <input
                type="url"
                value={editingItem.liveDemoUrl || ''}
                onChange={(e) => setEditingItem({ ...editingItem, liveDemoUrl: e.target.value })}
                placeholder="https://..."
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400">Video Demo URL</label>
              <input
                type="url"
                value={editingItem.videoUrl || ''}
                onChange={(e) => setEditingItem({ ...editingItem, videoUrl: e.target.value })}
                placeholder="https://youtube.com/..."
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          {/* Certificate File Attachment */}
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
            <label className="text-xs font-bold text-slate-300 block">Upload Certificate / Badge (Optional)</label>
            <div className="flex items-center gap-4 flex-wrap">
              <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold cursor-pointer border border-slate-700">
                <Upload className="w-3.5 h-3.5 text-emerald-400" />
                <span>Choose Certificate File</span>
                <input
                  type="file"
                  accept="image/*,application/pdf"
                  onChange={handleCertificateUpload}
                  className="hidden"
                />
              </label>

              {editingItem.certificateUrl && (
                <a
                  href={editingItem.certificateUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-emerald-400 text-xs hover:underline flex items-center gap-1 font-mono"
                >
                  <FileText className="w-3.5 h-3.5" /> View Uploaded Certificate
                </a>
              )}
            </div>
            {uploadingCert && (
              <span className="text-xs text-slate-400 font-mono">Uploading file: {certProgress}%</span>
            )}
          </div>

          {/* Publish Toggle */}
          <div className="flex items-center gap-4 pt-2">
            <label className="text-xs font-semibold text-slate-400">Publish Status:</label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setEditingItem({ ...editingItem, status: 'published' })}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  editingItem.status === 'published'
                    ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                    : 'bg-slate-950 text-slate-400 border border-slate-800'
                }`}
              >
                Published
              </button>
              <button
                type="button"
                onClick={() => setEditingItem({ ...editingItem, status: 'draft' })}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  editingItem.status === 'draft'
                    ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                    : 'bg-slate-950 text-slate-400 border border-slate-800'
                }`}
              >
                Draft
              </button>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
            <button
              type="button"
              onClick={() => setEditingItem(null)}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20"
            >
              Save Hackathon
            </button>
          </div>
        </form>
      )}

      {/* List of Hackathons */}
      <div className="space-y-4">
        {hackathons.length === 0 ? (
          <div className="p-12 rounded-3xl bg-slate-900/60 border border-slate-800 text-center space-y-3">
            <Terminal className="w-12 h-12 text-slate-600 mx-auto" />
            <h3 className="text-lg font-bold text-white">No Hackathons Added Yet</h3>
            <p className="text-slate-400 text-xs max-w-sm mx-auto">
              Click the "Add Hackathon" button above to publish your first coding competition or hackathon project.
            </p>
          </div>
        ) : (
          hackathons.map((hack) => (
            <div
              key={hack.id}
              className="p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all shadow-xl space-y-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2.5 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-bold">
                      {hack.platform || 'Hackathon'}
                    </span>
                    <span className="text-slate-500 text-xs font-mono">{hack.date}</span>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        hack.status === 'published'
                          ? 'bg-emerald-950 text-emerald-400 border border-emerald-800/40'
                          : 'bg-amber-950 text-amber-400 border border-amber-800/40'
                      }`}
                    >
                      {hack.status?.toUpperCase()}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white">{hack.name}</h3>
                  {hack.role && <p className="text-emerald-400 text-xs font-mono">Role: {hack.role}</p>}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setEditingItem(hack)}
                    className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold border border-slate-700"
                    title="Edit"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setDeleteConfirmId(hack.id)}
                    className="p-2 rounded-xl bg-red-950/60 hover:bg-red-900 text-red-300 text-xs font-semibold border border-red-800/40"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <p className="text-slate-300 text-xs leading-relaxed">{hack.description}</p>

              {hack.technologies && hack.technologies.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {hack.technologies.map((t, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-md bg-slate-950 border border-slate-800 text-slate-400 text-[11px] font-mono">
                      {t}
                    </span>
                  ))}
                </div>
              )}

              {/* Links & Attachments */}
              <div className="pt-3 border-t border-slate-800/80 flex items-center gap-4 text-xs font-semibold flex-wrap">
                {hack.githubUrl && (
                  <a href={hack.githubUrl} target="_blank" rel="noreferrer" className="text-slate-300 hover:text-emerald-400 flex items-center gap-1">
                    <Github className="w-3.5 h-3.5" /> Code
                  </a>
                )}
                {hack.liveDemoUrl && (
                  <a href={hack.liveDemoUrl} target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline flex items-center gap-1">
                    <ExternalLink className="w-3.5 h-3.5" /> Demo
                  </a>
                )}
                {hack.certificateUrl && (
                  <a href={hack.certificateUrl} target="_blank" rel="noreferrer" className="text-teal-400 hover:underline flex items-center gap-1">
                    <FileText className="w-3.5 h-3.5" /> Certificate
                  </a>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Delete Confirmation Dialog */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center gap-3 text-red-400">
              <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white">Delete Hackathon Entry?</h3>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Are you sure you want to delete this hackathon entry? It will be removed from your public portfolio.
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setDeleteConfirmId(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteConfirmId)}
                className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold shadow-lg shadow-red-600/20"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
