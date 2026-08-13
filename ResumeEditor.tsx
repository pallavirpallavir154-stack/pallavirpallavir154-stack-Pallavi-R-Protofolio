import React, { useState, useEffect } from 'react';
import { storage, isFirebaseConfigured } from '../../../services/firebase';
import { ref, uploadBytesResumable, getDownloadURL, deleteObject } from 'firebase/storage';
import { getPrivateResumes, savePrivateResume, deletePrivateResume } from '../../../services/dataService';
import { PrivateResumeMeta } from '../../../types';
import { FileText, Upload, Trash2, Eye, Download, CheckCircle2, AlertCircle, Lock, ShieldCheck } from 'lucide-react';

export const ResumeEditor: React.FC = () => {
  const [resumes, setResumes] = useState<PrivateResumeMeta[]>([]);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState<number>(0);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    loadResumes();
  }, []);

  const loadResumes = async () => {
    const list = await getPrivateResumes();
    setResumes(list);
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      setErrorMsg('Please select a valid PDF file (.pdf).');
      return;
    }

    setErrorMsg(null);
    setSuccessMsg(null);
    setUploading(true);
    setProgress(10);

    const fileName = file.name || 'Pallavi_R_Resume.pdf';
    const storagePath = `portfolio/resume/${fileName}`;

    try {
      if (isFirebaseConfigured() && storage) {
        // Firebase Storage direct upload
        const storageRef = ref(storage, storagePath);
        const uploadTask = uploadBytesResumable(storageRef, file);

        uploadTask.on(
          'state_changed',
          (snapshot) => {
            const pct = Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100);
            setProgress(pct);
          },
          (err) => {
            console.error('Firebase Storage upload error:', err);
            setErrorMsg(`Upload failed: ${err.message}`);
            setUploading(false);
          },
          async () => {
            const url = await getDownloadURL(uploadTask.snapshot.ref);
            const meta: PrivateResumeMeta = {
              id: 'resume-' + Date.now(),
              fileName,
              storagePath,
              downloadUrl: url,
              fileSize: file.size,
              uploadedAt: new Date().toISOString()
            };
            await savePrivateResume(meta);
            setResumes([meta]);
            setUploading(false);
            setProgress(100);
            setSuccessMsg('Private resume PDF uploaded successfully to Firebase Storage!');
          }
        );
      } else {
        // Local preview fallback store simulation
        setTimeout(async () => {
          setProgress(100);
          const meta: PrivateResumeMeta = {
            id: 'resume-' + Date.now(),
            fileName,
            storagePath,
            downloadUrl: URL.createObjectURL(file),
            fileSize: file.size,
            uploadedAt: new Date().toISOString()
          };
          await savePrivateResume(meta);
          setResumes([meta]);
          setUploading(false);
          setSuccessMsg('Resume stored in private admin repository (Local Preview Mode).');
        }, 800);
      }
    } catch (err: any) {
      console.error('Resume upload error:', err);
      setErrorMsg(err.message || 'Error uploading resume PDF.');
      setUploading(false);
    }
  };

  const handleDelete = async (resume: PrivateResumeMeta) => {
    if (!window.confirm('Are you sure you want to delete this private resume?')) return;
    try {
      if (isFirebaseConfigured() && storage && resume.storagePath) {
        const storageRef = ref(storage, resume.storagePath);
        await deleteObject(storageRef).catch(() => {});
      }
      await deletePrivateResume(resume.id);
      await loadResumes();
      setSuccessMsg('Private resume record deleted.');
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to delete resume.');
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Lock className="w-5 h-5 text-emerald-400" />
            <h2 className="text-xl font-bold text-white">Private Resume Repository</h2>
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
            Strictly Private • No Public Links
          </span>
        </div>
        <p className="text-slate-400 text-xs leading-relaxed">
          Upload and manage your official resume (<strong className="text-white">Pallavi_R_Resume.pdf</strong>). The resume file is stored in secure private storage (<code className="text-emerald-400">portfolio/resume/</code>) and is <strong className="text-white">never accessible on the public portfolio website</strong>.
        </p>
      </div>

      {/* Messages */}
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

      {/* Upload Zone */}
      <div className="p-8 rounded-3xl bg-slate-900 border border-dashed border-slate-700 hover:border-emerald-500 text-center space-y-4 transition-colors">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
          <FileText className="w-8 h-8" />
        </div>

        <div className="space-y-1">
          <h3 className="text-lg font-bold text-white">Select Resume PDF from your Computer</h3>
          <p className="text-slate-400 text-xs">
            Target file: <span className="font-mono text-emerald-400">Pallavi_R_Resume.pdf</span> (or any updated PDF)
          </p>
        </div>

        {uploading ? (
          <div className="max-w-md mx-auto space-y-2">
            <div className="w-full bg-slate-950 rounded-full h-3 overflow-hidden p-0.5 border border-slate-800">
              <div
                className="bg-emerald-500 h-full rounded-full transition-all duration-200"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-xs font-mono text-emerald-400 font-bold">
              Uploading to Firebase Storage: {progress}%
            </span>
          </div>
        ) : (
          <label className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20 cursor-pointer transition-all">
            <Upload className="w-4 h-4" />
            <span>Browse & Upload PDF</span>
            <input
              type="file"
              accept=".pdf"
              onChange={handleFileSelect}
              className="hidden"
            />
          </label>
        )}
      </div>

      {/* Active Private Resume List */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider">Active Private Resumes</h3>

        {resumes.length === 0 ? (
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 text-center text-slate-500 text-xs">
            No resume uploaded yet. Select a PDF above to store it privately.
          </div>
        ) : (
          <div className="space-y-3">
            {resumes.map((resume) => (
              <div
                key={resume.id}
                className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm">{resume.fileName}</h4>
                    <p className="text-slate-500 text-xs font-mono">
                      Storage: {resume.storagePath} • {(resume.fileSize / (1024 * 1024)).toFixed(2)} MB
                    </p>
                    <span className="text-emerald-400 text-[11px]">
                      Uploaded: {new Date(resume.uploadedAt).toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={resume.downloadUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                    title="Preview / Download PDF (Admin Only)"
                  >
                    <Download className="w-4 h-4" />
                  </a>

                  <button
                    onClick={() => handleDelete(resume)}
                    className="p-2.5 rounded-xl bg-red-950/60 hover:bg-red-900 text-red-400 transition-colors"
                    title="Delete Resume"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};
