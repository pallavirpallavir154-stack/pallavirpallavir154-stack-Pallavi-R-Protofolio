import React, { useState, useEffect } from 'react';
import { getProfile, saveProfile } from '../../../services/dataService';
import { storage, isFirebaseConfigured } from '../../../services/firebase';
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { ProfileConfig } from '../../../types';
import { User, Upload, Trash2, CheckCircle2, AlertCircle, Image } from 'lucide-react';
import pallaviAvatar from '../../../assets/images/user_uploaded_avatar_1786604848625.jpg';

export const ProfileEditor: React.FC = () => {
  const [profile, setProfile] = useState<ProfileConfig>({
    photoUrl: '',
    altText: 'Pallavi R - AI Engineer'
  });

  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    const data = await getProfile();
    setProfile(data);
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setProgress(10);
    setErrorMsg(null);

    const storagePath = `portfolio/profile/${Date.now()}_${file.name}`;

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
            const updated = { ...profile, photoUrl: url };
            setProfile(updated);
            await saveProfile(updated);
            setUploading(false);
            setSuccessMsg('Profile photo uploaded and published across public portfolio!');
          }
        );
      } else {
        setTimeout(async () => {
          const url = URL.createObjectURL(file);
          const updated = { ...profile, photoUrl: url };
          setProfile(updated);
          await saveProfile(updated);
          setUploading(false);
          setSuccessMsg('Profile photo updated (Preview mode).');
        }, 600);
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Photo upload failed.');
      setUploading(false);
    }
  };

  const handleDeletePhoto = async () => {
    if (!window.confirm('Delete active profile photo? Public website will display default avatar.')) return;
    const updated = { ...profile, photoUrl: '' };
    setProfile(updated);
    await saveProfile(updated);
    setSuccessMsg('Profile photo deleted. Default avatar activated.');
  };

  return (
    <div className="space-y-6 max-w-3xl">
      
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-2">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <User className="w-5 h-5 text-emerald-400" />
          <span>Profile Photo Manager</span>
        </h2>
        <p className="text-slate-400 text-xs">
          Upload, preview, replace, or delete your active profile photo. The photo will automatically render in the About section and Hero avatar card.
        </p>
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

      <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row items-center gap-8">
        
        {/* Active Photo Preview */}
        <div className="relative w-40 h-40 rounded-full overflow-hidden bg-slate-950 border-2 border-emerald-500 shrink-0 flex items-center justify-center shadow-xl">
          {profile.photoUrl ? (
            <img src={profile.photoUrl} alt="Pallavi R" className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 flex flex-col items-center justify-center space-y-1">
              <span className="font-black text-4xl text-transparent bg-clip-text bg-gradient-to-tr from-emerald-400 to-cyan-400">
                PR
              </span>
              <span className="text-[9px] font-mono text-emerald-400/80">Monogram Active</span>
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="space-y-4 flex-1">
          <div>
            <h3 className="text-white font-bold text-base">Active Profile Avatar</h3>
            <p className="text-slate-400 text-xs">
              {profile.photoUrl ? 'Custom photo is live.' : 'No photo uploaded. Using default avatar.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <label className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs cursor-pointer transition-all shadow-md">
              <Upload className="w-4 h-4" />
              <span>{profile.photoUrl ? 'Replace Photo' : 'Upload Photo'}</span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handlePhotoUpload}
                className="hidden"
              />
            </label>

            {profile.photoUrl && (
              <button
                onClick={handleDeletePhoto}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-950/60 hover:bg-red-900 text-red-400 font-bold text-xs transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                <span>Delete Photo</span>
              </button>
            )}
          </div>

          {uploading && (
            <div className="space-y-1 pt-2">
              <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-800">
                <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${progress}%` }} />
              </div>
              <span className="text-xs text-slate-400 font-mono">Uploading: {progress}%</span>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
