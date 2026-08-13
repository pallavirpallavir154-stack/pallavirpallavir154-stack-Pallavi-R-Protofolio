import React, { useState, useEffect } from 'react';
import { AchievementItem } from '../../../types';
import { getAchievements, saveAchievement, deleteAchievement } from '../../../services/dataService';
import { storage, isFirebaseConfigured } from '../../../services/firebase';
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import {
  Trophy,
  Plus,
  Trash2,
  Edit2,
  Upload,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Award,
  FileText,
  Sparkles,
  Star,
  Eye,
  ArrowUp,
  ArrowDown,
  Image as ImageIcon
} from 'lucide-react';

const CATEGORIES = [
  'Hackathon Achievement',
  'Competition',
  'Academic Achievement',
  'Technical Achievement',
  'Certification Achievement',
  'Project Achievement',
  'Workshop / Event',
  'Recognition',
  'Other'
];

export const AchievementsEditor: React.FC = () => {
  const [items, setItems] = useState<AchievementItem[]>([]);
  const [editingItem, setEditingItem] = useState<Partial<AchievementItem> | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [uploadingField, setUploadingField] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    loadAchievements();
  }, []);

  const loadAchievements = async () => {
    const data = await getAchievements();
    // sort by displayOrder or date
    const sorted = [...data].sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
    setItems(sorted);
  };

  const handleStartAdd = () => {
    setEditingItem({
      id: `ach_${Date.now()}`,
      title: '',
      shortDescription: '',
      detailedDescription: '',
      date: new Date().getFullYear().toString(),
      organization: '',
      category: 'Academic Achievement',
      imageUrl: '',
      certificateImageUrl: '',
      certificatePdfUrl: '',
      supportingDocUrl: '',
      externalUrl: '',
      relatedProject: '',
      technologies: [],
      featured: false,
      displayOrder: items.length + 1,
      status: 'published'
    });
    setSuccessMsg(null);
    setErrorMsg(null);
  };

  const handleFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    field: 'imageUrl' | 'certificateImageUrl' | 'certificatePdfUrl' | 'supportingDocUrl'
  ) => {
    const file = e.target.files?.[0];
    if (!file || !editingItem) return;

    setUploadingField(field);
    setUploadProgress(0);

    if (isFirebaseConfigured() && storage) {
      try {
        const fileExt = file.name.split('.').pop();
        const storagePath = `achievements/${editingItem.id}_${field}_${Date.now()}.${fileExt}`;
        const storageRef = ref(storage, storagePath);
        const uploadTask = uploadBytesResumable(storageRef, file);

        uploadTask.on(
          'state_changed',
          (snapshot) => {
            const prog = Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100);
            setUploadProgress(prog);
          },
          (error) => {
            console.error('File upload error:', error);
            setErrorMsg('Failed to upload file to Firebase Storage.');
            setUploadingField(null);
          },
          async () => {
            const url = await getDownloadURL(uploadTask.snapshot.ref);
            setEditingItem((prev) => prev ? { ...prev, [field]: url } : null);
            setUploadingField(null);
            setSuccessMsg(`File uploaded for ${field} successfully!`);
            setTimeout(() => setSuccessMsg(null), 3000);
          }
        );
      } catch (err: any) {
        console.error('Storage upload exception:', err);
        setErrorMsg('Upload failed. Please check network/permissions.');
        setUploadingField(null);
      }
    } else {
      // Local fallback Blob preview
      const localUrl = URL.createObjectURL(file);
      setEditingItem((prev) => prev ? { ...prev, [field]: localUrl } : null);
      setUploadingField(null);
      setSuccessMsg(`Local preview attached for ${field}.`);
      setTimeout(() => setSuccessMsg(null), 3000);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem?.title?.trim()) {
      setErrorMsg('Achievement title is required.');
      return;
    }

    const techArray = Array.isArray(editingItem.technologies)
      ? editingItem.technologies
      : typeof editingItem.technologies === 'string'
      ? (editingItem.technologies as string).split(',').map((s) => s.trim()).filter(Boolean)
      : [];

    const itemToSave: AchievementItem = {
      id: editingItem.id || `ach_${Date.now()}`,
      title: editingItem.title.trim(),
      shortDescription: editingItem.shortDescription || '',
      detailedDescription: editingItem.detailedDescription || '',
      date: editingItem.date || '',
      organization: editingItem.organization || '',
      category: editingItem.category || 'Other',
      imageUrl: editingItem.imageUrl || '',
      certificateImageUrl: editingItem.certificateImageUrl || '',
      certificatePdfUrl: editingItem.certificatePdfUrl || '',
      supportingDocUrl: editingItem.supportingDocUrl || '',
      externalUrl: editingItem.externalUrl || '',
      relatedProject: editingItem.relatedProject || '',
      technologies: techArray,
      featured: !!editingItem.featured,
      displayOrder: editingItem.displayOrder || 1,
      status: editingItem.status || 'published',
      updatedAt: new Date().toISOString()
    };

    await saveAchievement(itemToSave);
    await loadAchievements();
    setEditingItem(null);
    setSuccessMsg(`Achievement "${itemToSave.title}" saved to Firestore!`);
    setTimeout(() => setSuccessMsg(null), 3000);
  };

  const handleDelete = async (id: string) => {
    await deleteAchievement(id);
    await loadAchievements();
    setDeleteConfirmId(null);
    setSuccessMsg('Achievement removed successfully.');
    setTimeout(() => setSuccessMsg(null), 3000);
  };

  const handleToggleStatus = async (item: AchievementItem) => {
    const nextStatus = item.status === 'published' ? 'draft' : 'published';
    await saveAchievement({ ...item, status: nextStatus });
    await loadAchievements();
  };

  const handleToggleFeatured = async (item: AchievementItem) => {
    await saveAchievement({ ...item, featured: !item.featured });
    await loadAchievements();
  };

  return (
    <div className="space-y-6">
      
      {/* Header Bar */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-emerald-400" />
            <h2 className="text-xl font-bold text-white">Achievements & Honors CMS</h2>
          </div>
          <p className="text-slate-400 text-xs">
            Manage academic distinctions, competition awards, certifications, and recognitions synced with Firestore and Firebase Storage.
          </p>
        </div>

        <button
          onClick={handleStartAdd}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20 transition-all shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add Achievement</span>
        </button>
      </div>

      {/* Notifications */}
      {successMsg && (
        <div className="p-4 rounded-2xl bg-emerald-950/80 border border-emerald-500/50 flex items-center gap-3 text-emerald-200 text-xs">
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

      {/* Edit Form Modal/Panel */}
      {editingItem && (
        <form onSubmit={handleSave} className="p-6 sm:p-8 rounded-3xl bg-slate-900 border border-emerald-500/40 shadow-2xl space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>{editingItem.id && items.some(i => i.id === editingItem.id) ? 'Edit Achievement' : 'Create New Achievement'}</span>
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
            <div className="space-y-1.5 sm:col-span-2">
              <label className="text-xs font-semibold text-slate-400">Achievement Title *</label>
              <input
                type="text"
                required
                value={editingItem.title || ''}
                onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                placeholder="e.g. Top AI Project Showcase Recognition"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400">Organization / Issuer / Platform</label>
              <input
                type="text"
                value={editingItem.organization || ''}
                onChange={(e) => setEditingItem({ ...editingItem, organization: e.target.value })}
                placeholder="e.g. Department of CSE (AI & ML) / Kaggle / IEEE"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400">Category</label>
              <select
                value={editingItem.category || 'Academic Achievement'}
                onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400">Date / Timeframe</label>
              <input
                type="text"
                value={editingItem.date || ''}
                onChange={(e) => setEditingItem({ ...editingItem, date: e.target.value })}
                placeholder="e.g. 2024 / Oct 2024 / 2023 - 2024"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400">Display Order</label>
              <input
                type="number"
                value={editingItem.displayOrder || 1}
                onChange={(e) => setEditingItem({ ...editingItem, displayOrder: parseInt(e.target.value, 10) || 1 })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-400">Short Summary Description</label>
            <input
              type="text"
              value={editingItem.shortDescription || ''}
              onChange={(e) => setEditingItem({ ...editingItem, shortDescription: e.target.value })}
              placeholder="Brief 1-2 sentence overview shown on the card..."
              className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-400">Detailed Description (Modal View)</label>
            <textarea
              rows={3}
              value={editingItem.detailedDescription || ''}
              onChange={(e) => setEditingItem({ ...editingItem, detailedDescription: e.target.value })}
              placeholder="In-depth details about the recognition, submission, score, or impact..."
              className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500 resize-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400">External URL / Link ("View Details")</label>
              <input
                type="url"
                value={editingItem.externalUrl || ''}
                onChange={(e) => setEditingItem({ ...editingItem, externalUrl: e.target.value })}
                placeholder="https://credential-link.org or project page"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400">Related Project Name</label>
              <input
                type="text"
                value={editingItem.relatedProject || ''}
                onChange={(e) => setEditingItem({ ...editingItem, relatedProject: e.target.value })}
                placeholder="e.g. SkillSphere AI / StyleNova AI"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-400">Technologies / Tags (comma separated)</label>
            <input
              type="text"
              value={
                Array.isArray(editingItem.technologies)
                  ? editingItem.technologies.join(', ')
                  : editingItem.technologies || ''
              }
              onChange={(e) => setEditingItem({ ...editingItem, technologies: e.target.value as any })}
              placeholder="e.g. Python, PyTorch, Computer Vision, React"
              className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
            />
          </div>

          {/* Media Attachments */}
          <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Media Attachments (Firebase Storage)</h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Achievement Image Upload */}
              <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                <span className="text-xs font-semibold text-slate-300 block">Achievement Image</span>
                {editingItem.imageUrl && (
                  <div className="flex items-center gap-2">
                    <img src={editingItem.imageUrl} alt="Preview" className="w-12 h-12 object-cover rounded-lg border border-slate-700" />
                    <button
                      type="button"
                      onClick={() => setEditingItem({ ...editingItem, imageUrl: '' })}
                      className="text-[11px] text-red-400 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                )}
                <label className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs cursor-pointer border border-slate-700">
                  <Upload className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{editingItem.imageUrl ? 'Replace Image' : 'Upload Image'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileUpload(e, 'imageUrl')}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Certificate Image Upload */}
              <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                <span className="text-xs font-semibold text-slate-300 block">Certificate Image</span>
                {editingItem.certificateImageUrl && (
                  <div className="flex items-center gap-2">
                    <img src={editingItem.certificateImageUrl} alt="Certificate" className="w-12 h-12 object-cover rounded-lg border border-slate-700" />
                    <button
                      type="button"
                      onClick={() => setEditingItem({ ...editingItem, certificateImageUrl: '' })}
                      className="text-[11px] text-red-400 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                )}
                <label className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs cursor-pointer border border-slate-700">
                  <Upload className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{editingItem.certificateImageUrl ? 'Replace Cert Image' : 'Upload Cert Image'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileUpload(e, 'certificateImageUrl')}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Certificate PDF Upload */}
              <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                <span className="text-xs font-semibold text-slate-300 block">Certificate PDF</span>
                {editingItem.certificatePdfUrl && (
                  <div className="flex items-center gap-2 text-xs text-emerald-400">
                    <FileText className="w-4 h-4" />
                    <span>PDF Attached</span>
                    <button
                      type="button"
                      onClick={() => setEditingItem({ ...editingItem, certificatePdfUrl: '' })}
                      className="text-[11px] text-red-400 hover:underline ml-auto"
                    >
                      Remove
                    </button>
                  </div>
                )}
                <label className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs cursor-pointer border border-slate-700">
                  <Upload className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{editingItem.certificatePdfUrl ? 'Replace PDF' : 'Upload PDF'}</span>
                  <input
                    type="file"
                    accept="application/pdf"
                    onChange={(e) => handleFileUpload(e, 'certificatePdfUrl')}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Supporting Document Upload */}
              <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                <span className="text-xs font-semibold text-slate-300 block">Supporting Document</span>
                {editingItem.supportingDocUrl && (
                  <div className="flex items-center gap-2 text-xs text-emerald-400">
                    <FileText className="w-4 h-4" />
                    <span>Doc Attached</span>
                    <button
                      type="button"
                      onClick={() => setEditingItem({ ...editingItem, supportingDocUrl: '' })}
                      className="text-[11px] text-red-400 hover:underline ml-auto"
                    >
                      Remove
                    </button>
                  </div>
                )}
                <label className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs cursor-pointer border border-slate-700">
                  <Upload className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{editingItem.supportingDocUrl ? 'Replace Doc' : 'Upload Doc'}</span>
                  <input
                    type="file"
                    accept="application/pdf,image/*,.doc,.docx"
                    onChange={(e) => handleFileUpload(e, 'supportingDocUrl')}
                    className="hidden"
                  />
                </label>
              </div>

            </div>

            {uploadingField && (
              <div className="space-y-1 pt-2">
                <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden border border-slate-800">
                  <div className="bg-emerald-500 h-full rounded-full transition-all" style={{ width: `${uploadProgress}%` }} />
                </div>
                <span className="text-xs text-slate-400 font-mono">Uploading file to Firebase Storage: {uploadProgress}%</span>
              </div>
            )}
          </div>

          {/* Toggles & Save */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-800">
            <div className="flex items-center gap-6">
              <label className="inline-flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-300">
                <input
                  type="checkbox"
                  checked={!!editingItem.featured}
                  onChange={(e) => setEditingItem({ ...editingItem, featured: e.target.checked })}
                  className="w-4 h-4 rounded text-emerald-500 focus:ring-emerald-500 accent-emerald-500"
                />
                <Star className="w-4 h-4 text-amber-400" />
                <span>Featured Achievement</span>
              </label>

              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400">Publish Status:</span>
                <button
                  type="button"
                  onClick={() => setEditingItem({ ...editingItem, status: 'published' })}
                  className={`px-3 py-1 rounded-lg text-xs font-bold ${
                    editingItem.status === 'published' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  Published
                </button>
                <button
                  type="button"
                  onClick={() => setEditingItem({ ...editingItem, status: 'draft' })}
                  className={`px-3 py-1 rounded-lg text-xs font-bold ${
                    editingItem.status === 'draft' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  Draft
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20 transition-all"
            >
              Save Achievement
            </button>
          </div>
        </form>
      )}

      {/* List of Achievements */}
      <div className="space-y-3">
        {items.length === 0 ? (
          <div className="p-8 text-center rounded-3xl bg-slate-900/60 border border-slate-800 text-slate-400 text-xs space-y-2">
            <Trophy className="w-8 h-8 text-slate-600 mx-auto" />
            <p>No achievements published yet. Click "Add Achievement" to publish your first honor.</p>
          </div>
        ) : (
          items.map((item) => (
            <div
              key={item.id}
              className={`p-5 rounded-3xl bg-slate-900 border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                item.featured ? 'border-amber-500/50 shadow-lg shadow-amber-500/5' : 'border-slate-800'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
                  {item.featured ? <Star className="w-5 h-5 text-amber-400 fill-amber-400" /> : <Trophy className="w-5 h-5" />}
                </div>

                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="text-sm font-bold text-white">{item.title}</h4>
                    {item.featured && (
                      <span className="px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 text-[10px] font-bold border border-amber-500/30">
                        Featured
                      </span>
                    )}
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                      item.status === 'published'
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                    }`}>
                      {item.status.toUpperCase()}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
                    {item.organization && <span className="text-emerald-400 font-semibold">{item.organization}</span>}
                    {item.category && <span className="text-slate-500">• {item.category}</span>}
                    {item.date && <span className="font-mono text-slate-500">• {item.date}</span>}
                  </div>

                  {item.shortDescription && (
                    <p className="text-xs text-slate-300 line-clamp-2 pt-0.5">{item.shortDescription}</p>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                <button
                  onClick={() => handleToggleFeatured(item)}
                  title={item.featured ? 'Unmark Featured' : 'Mark Featured'}
                  className={`p-2 rounded-xl border text-xs transition-all ${
                    item.featured
                      ? 'bg-amber-500/20 border-amber-500/40 text-amber-300'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  <Star className="w-4 h-4" />
                </button>

                <button
                  onClick={() => handleToggleStatus(item)}
                  className={`px-3 py-1.5 rounded-xl border text-xs font-bold transition-all ${
                    item.status === 'published'
                      ? 'bg-slate-950 border-slate-800 text-slate-300 hover:text-white'
                      : 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400'
                  }`}
                >
                  {item.status === 'published' ? 'Unpublish' : 'Publish'}
                </button>

                <button
                  onClick={() => setEditingItem(item)}
                  className="p-2 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition-all"
                  title="Edit"
                >
                  <Edit2 className="w-4 h-4" />
                </button>

                {deleteConfirmId === item.id ? (
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="px-2.5 py-1.5 rounded-xl bg-red-600 text-white font-bold text-xs"
                    >
                      Confirm
                    </button>
                    <button
                      onClick={() => setDeleteConfirmId(null)}
                      className="px-2 py-1.5 rounded-xl bg-slate-800 text-slate-300 text-xs"
                    >
                      X
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setDeleteConfirmId(item.id)}
                    className="p-2 rounded-xl bg-slate-950 hover:bg-red-950/60 border border-slate-800 hover:border-red-800/40 text-slate-400 hover:text-red-300 transition-all"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
};
