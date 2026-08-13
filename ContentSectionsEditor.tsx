import React, { useState, useEffect } from 'react';
import {
  getHeroContent,
  saveHeroContent,
  getAboutContent,
  saveAboutContent,
  getCurrentlyExploring,
  saveCurrentlyExploring,
  getProjects,
  saveProjects,
  getCertifications,
  saveCertifications,
  getCourses,
  saveCourses,
  getSkills,
  saveSkills,
  getHackathons,
  saveHackathons,
  getAchievements,
  saveAchievements,
  getEducation,
  saveEducation,
  getExperience,
  saveExperienceList,
  getSocialLinks,
  saveSocialLinks,
  getSEOConfig,
  saveSEOConfig
} from '../../../services/dataService';
import {
  HeroContent,
  AboutContent,
  CurrentlyExploringContent,
  ProjectItem,
  CertificationItem,
  CourseItem,
  SkillItem,
  HackathonItem,
  AchievementItem,
  EducationItem,
  ExperienceItem,
  SocialLinks,
  SEOConfig
} from '../../../types';
import {
  Sparkles,
  Save,
  Plus,
  Trash2,
  Edit2,
  CheckCircle2,
  AlertCircle,
  FolderGit2,
  Award,
  BookOpen,
  Code2,
  Terminal,
  Trophy,
  GraduationCap,
  Briefcase,
  Share2,
  Search,
  Compass,
  FileText
} from 'lucide-react';

export const ContentSectionsEditor: React.FC = () => {
  const [activeTab, setActiveTab] = useState<
    | 'hero'
    | 'about'
    | 'exploring'
    | 'projects'
    | 'certifications'
    | 'courses'
    | 'skills'
    | 'hackathons'
    | 'achievements'
    | 'education'
    | 'social'
    | 'seo'
  >('hero');

  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // States
  const [hero, setHero] = useState<HeroContent>({
    title: '',
    subtitle: '',
    roles: [],
    bio: '',
    primaryCtaText: '',
    secondaryCtaText: ''
  });

  const [about, setAbout] = useState<AboutContent>({
    summary: '',
    focusAreas: [],
    highlights: []
  });

  const [exploring, setExploring] = useState<CurrentlyExploringContent>({
    text: '',
    tags: []
  });

  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [editingProject, setEditingProject] = useState<Partial<ProjectItem> | null>(null);

  const [certifications, setCertifications] = useState<CertificationItem[]>([]);
  const [editingCert, setEditingCert] = useState<Partial<CertificationItem> | null>(null);

  const [courses, setCourses] = useState<CourseItem[]>([]);
  const [editingCourse, setEditingCourse] = useState<Partial<CourseItem> | null>(null);

  const [skills, setSkills] = useState<SkillItem[]>([]);
  const [editingSkill, setEditingSkill] = useState<Partial<SkillItem> | null>(null);

  const [hackathons, setHackathons] = useState<HackathonItem[]>([]);
  const [editingHack, setEditingHack] = useState<Partial<HackathonItem> | null>(null);

  const [achievements, setAchievements] = useState<AchievementItem[]>([]);
  const [editingAch, setEditingAch] = useState<Partial<AchievementItem> | null>(null);

  const [education, setEducation] = useState<EducationItem[]>([]);
  const [editingEdu, setEditingEdu] = useState<Partial<EducationItem> | null>(null);

  const [experience, setExperience] = useState<ExperienceItem[]>([]);
  const [editingExp, setEditingExp] = useState<Partial<ExperienceItem> | null>(null);

  const [socials, setSocials] = useState<SocialLinks>({
    github: '',
    linkedin: '',
    instagram: '',
    instagramUsername: '',
    email: '',
    phone: '',
    leetcode: '',
    hackerrank: ''
  });

  const [seo, setSeo] = useState<SEOConfig>({
    metaTitle: '',
    metaDescription: '',
    ogImage: '',
    keywords: []
  });

  useEffect(() => {
    loadAllData();
  }, []);

  const loadAllData = async () => {
    const [
      hData,
      aData,
      eData,
      pData,
      cData,
      coData,
      sData,
      haData,
      acData,
      edData,
      exData,
      soData,
      seData
    ] = await Promise.all([
      getHeroContent(),
      getAboutContent(),
      getCurrentlyExploring(),
      getProjects(),
      getCertifications(),
      getCourses(),
      getSkills(),
      getHackathons(),
      getAchievements(),
      getEducation(),
      getExperience(),
      getSocialLinks(),
      getSEOConfig()
    ]);

    setHero(hData);
    setAbout(aData);
    setExploring(eData);
    setProjects(pData);
    setCertifications(cData);
    setCourses(coData);
    setSkills(sData);
    setHackathons(haData);
    setAchievements(acData);
    setEducation(edData);
    setExperience(exData);
    setSocials(soData);
    setSeo(seData);
  };

  const notifySuccess = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(null), 3500);
  };

  // Hero save
  const handleSaveHero = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await saveHeroContent(hero);
    setSaving(false);
    notifySuccess('Hero section content updated and saved!');
  };

  // About save
  const handleSaveAbout = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await saveAboutContent(about);
    setSaving(false);
    notifySuccess('About section content saved!');
  };

  // Exploring save
  const handleSaveExploring = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await saveCurrentlyExploring(exploring);
    setSaving(false);
    notifySuccess('Currently Exploring section updated!');
  };

  // Socials save
  const handleSaveSocials = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await saveSocialLinks(socials);
    setSaving(false);
    notifySuccess('Social media and contact info saved!');
  };

  // SEO save
  const handleSaveSEO = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await saveSEOConfig(seo);
    setSaving(false);
    notifySuccess('SEO Metadata saved!');
  };

  // PROJECT HANDLERS
  const handleSaveProjectItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject) return;

    let updatedList: ProjectItem[];
    if (editingProject.id) {
      updatedList = projects.map((p) =>
        p.id === editingProject.id ? ({ ...p, ...editingProject } as ProjectItem) : p
      );
    } else {
      const newItem: ProjectItem = {
        id: 'proj-' + Date.now(),
        name: editingProject.name || 'New Project',
        shortDescription: editingProject.shortDescription || '',
        fullDescription: editingProject.fullDescription || '',
        category: editingProject.category || 'AI / Machine Learning',
        technologies: editingProject.technologies || [],
        imageUrl: editingProject.imageUrl || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop',
        githubUrl: editingProject.githubUrl || '',
        liveDemoUrl: editingProject.liveDemoUrl || '',
        featured: editingProject.featured || false,
        status: editingProject.status || 'published',
        myRole: editingProject.myRole || '',
        displayOrder: projects.length + 1
      };
      updatedList = [newItem, ...projects];
    }

    setProjects(updatedList);
    await saveProjects(updatedList);
    setEditingProject(null);
    notifySuccess('Project saved!');
  };

  const handleDeleteProject = async (id: string) => {
    if (!window.confirm('Delete this project?')) return;
    const updatedList = projects.filter((p) => p.id !== id);
    setProjects(updatedList);
    await saveProjects(updatedList);
    notifySuccess('Project removed.');
  };

  // CERTIFICATION HANDLERS
  const handleSaveCertItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCert) return;

    let updatedList: CertificationItem[];
    if (editingCert.id) {
      updatedList = certifications.map((c) =>
        c.id === editingCert.id ? ({ ...c, ...editingCert } as CertificationItem) : c
      );
    } else {
      const newItem: CertificationItem = {
        id: 'cert-' + Date.now(),
        name: editingCert.name || 'New Certification',
        issuingOrganization: editingCert.issuingOrganization || '',
        date: editingCert.date || '2024',
        description: editingCert.description || '',
        credentialId: editingCert.credentialId || '',
        credentialUrl: editingCert.credentialUrl || '',
        featured: editingCert.featured || false,
        status: editingCert.status || 'published'
      };
      updatedList = [newItem, ...certifications];
    }

    setCertifications(updatedList);
    await saveCertifications(updatedList);
    setEditingCert(null);
    notifySuccess('Certification saved!');
  };

  const handleDeleteCert = async (id: string) => {
    if (!window.confirm('Delete this certification?')) return;
    const updatedList = certifications.filter((c) => c.id !== id);
    setCertifications(updatedList);
    await saveCertifications(updatedList);
    notifySuccess('Certification deleted.');
  };

  // SKILLS HANDLERS
  const handleSaveSkillItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSkill) return;

    let updatedList: SkillItem[];
    if (editingSkill.id) {
      updatedList = skills.map((s) =>
        s.id === editingSkill.id ? ({ ...s, ...editingSkill } as SkillItem) : s
      );
    } else {
      const newItem: SkillItem = {
        id: 'skill-' + Date.now(),
        name: editingSkill.name || 'New Skill',
        category: editingSkill.category || 'AI / Machine Learning',
        proficiency: editingSkill.proficiency || 85,
        featured: editingSkill.featured || true,
        displayOrder: skills.length + 1
      };
      updatedList = [...skills, newItem];
    }

    setSkills(updatedList);
    await saveSkills(updatedList);
    setEditingSkill(null);
    notifySuccess('Skill item saved!');
  };

  const handleDeleteSkill = async (id: string) => {
    if (!window.confirm('Delete this skill?')) return;
    const updatedList = skills.filter((s) => s.id !== id);
    setSkills(updatedList);
    await saveSkills(updatedList);
    notifySuccess('Skill removed.');
  };

  return (
    <div className="space-y-6">
      
      {/* CMS Sub-navigation Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-800">
        <button
          onClick={() => setActiveTab('hero')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold shrink-0 transition-colors ${
            activeTab === 'hero' ? 'bg-emerald-500 text-slate-950 font-bold' : 'bg-slate-900 text-slate-400 hover:text-white'
          }`}
        >
          Hero Section
        </button>
        <button
          onClick={() => setActiveTab('about')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold shrink-0 transition-colors ${
            activeTab === 'about' ? 'bg-emerald-500 text-slate-950 font-bold' : 'bg-slate-900 text-slate-400 hover:text-white'
          }`}
        >
          About Bio
        </button>
        <button
          onClick={() => setActiveTab('exploring')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold shrink-0 transition-colors ${
            activeTab === 'exploring' ? 'bg-emerald-500 text-slate-950 font-bold' : 'bg-slate-900 text-slate-400 hover:text-white'
          }`}
        >
          Currently Exploring
        </button>
        <button
          onClick={() => setActiveTab('projects')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold shrink-0 transition-colors ${
            activeTab === 'projects' ? 'bg-emerald-500 text-slate-950 font-bold' : 'bg-slate-900 text-slate-400 hover:text-white'
          }`}
        >
          Projects ({projects.length})
        </button>
        <button
          onClick={() => setActiveTab('certifications')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold shrink-0 transition-colors ${
            activeTab === 'certifications' ? 'bg-emerald-500 text-slate-950 font-bold' : 'bg-slate-900 text-slate-400 hover:text-white'
          }`}
        >
          Certifications ({certifications.length})
        </button>
        <button
          onClick={() => setActiveTab('skills')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold shrink-0 transition-colors ${
            activeTab === 'skills' ? 'bg-emerald-500 text-slate-950 font-bold' : 'bg-slate-900 text-slate-400 hover:text-white'
          }`}
        >
          Skills ({skills.length})
        </button>
        <button
          onClick={() => setActiveTab('social')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold shrink-0 transition-colors ${
            activeTab === 'social' ? 'bg-emerald-500 text-slate-950 font-bold' : 'bg-slate-900 text-slate-400 hover:text-white'
          }`}
        >
          Social & Contact
        </button>
      </div>

      {successMsg && (
        <div className="p-4 rounded-2xl bg-emerald-950/80 border border-emerald-500/50 flex items-center gap-3 text-emerald-300 text-xs font-semibold">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* 1. HERO SECTION FORM */}
      {activeTab === 'hero' && (
        <form onSubmit={handleSaveHero} className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-5 max-w-3xl">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-emerald-400" />
            <span>Hero Headline & Identity</span>
          </h3>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-400">Display Name / Title</label>
            <input
              type="text"
              value={hero.title}
              onChange={(e) => setHero({ ...hero, title: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:border-emerald-500 outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-400">Subtitle / Tagline</label>
            <input
              type="text"
              value={hero.subtitle}
              onChange={(e) => setHero({ ...hero, subtitle: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:border-emerald-500 outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-400">Rotating Identity Roles (comma separated)</label>
            <input
              type="text"
              value={hero.roles.join(', ')}
              onChange={(e) =>
                setHero({
                  ...hero,
                  roles: e.target.value.split(',').map((s) => s.trim()).filter(Boolean)
                })
              }
              placeholder="AI Engineer, Computer Vision Developer, Machine Learning Innovator"
              className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:border-emerald-500 outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-400">Hero Bio Paragraph</label>
            <textarea
              rows={4}
              value={hero.bio}
              onChange={(e) => setHero({ ...hero, bio: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:border-emerald-500 outline-none resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20 flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>Save Hero Changes</span>
          </button>
        </form>
      )}

      {/* 2. ABOUT SECTION FORM */}
      {activeTab === 'about' && (
        <form onSubmit={handleSaveAbout} className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-5 max-w-3xl">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <FileText className="w-5 h-5 text-emerald-400" />
            <span>About Section Bio & Focus Areas</span>
          </h3>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-400">Main Summary Text</label>
            <textarea
              rows={6}
              value={about.summary}
              onChange={(e) => setAbout({ ...about, summary: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:border-emerald-500 outline-none resize-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-400">Focus Areas (comma separated)</label>
            <input
              type="text"
              value={about.focusAreas.join(', ')}
              onChange={(e) =>
                setAbout({
                  ...about,
                  focusAreas: e.target.value.split(',').map((s) => s.trim()).filter(Boolean)
                })
              }
              className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:border-emerald-500 outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20 flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>Save About Changes</span>
          </button>
        </form>
      )}

      {/* 3. CURRENTLY EXPLORING FORM */}
      {activeTab === 'exploring' && (
        <form onSubmit={handleSaveExploring} className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-5 max-w-3xl">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Compass className="w-5 h-5 text-emerald-400" />
            <span>Currently Exploring Horizon</span>
          </h3>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-400">Current Exploration Statement</label>
            <textarea
              rows={3}
              value={exploring.text}
              onChange={(e) => setExploring({ ...exploring, text: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:border-emerald-500 outline-none resize-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-400">Exploration Tags (comma separated)</label>
            <input
              type="text"
              value={exploring.tags.join(', ')}
              onChange={(e) =>
                setExploring({
                  ...exploring,
                  tags: e.target.value.split(',').map((s) => s.trim()).filter(Boolean)
                })
              }
              className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:border-emerald-500 outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20 flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>Save Exploration Banner</span>
          </button>
        </form>
      )}

      {/* 4. PROJECTS MANAGEMENT */}
      {activeTab === 'projects' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <FolderGit2 className="w-5 h-5 text-emerald-400" />
              <span>Projects Portfolio CMS</span>
            </h3>

            <button
              onClick={() =>
                setEditingProject({
                  name: '',
                  shortDescription: '',
                  fullDescription: '',
                  category: 'AI / Machine Learning',
                  technologies: ['PyTorch', 'Python', 'OpenCV'],
                  imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop',
                  githubUrl: '',
                  liveDemoUrl: '',
                  status: 'published',
                  featured: true
                })
              }
              className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Project</span>
            </button>
          </div>

          {/* Edit / Add Modal Form */}
          {editingProject && (
            <form onSubmit={handleSaveProjectItem} className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
              <h4 className="text-white font-bold text-base">
                {editingProject.id ? 'Edit Project' : 'Create New Project'}
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  placeholder="Project Name"
                  value={editingProject.name || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, name: e.target.value })}
                  className="px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs outline-none focus:border-emerald-500"
                />

                <input
                  type="text"
                  placeholder="Category (e.g. AI / Machine Learning)"
                  value={editingProject.category || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, category: e.target.value })}
                  className="px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs outline-none focus:border-emerald-500"
                />
              </div>

              <textarea
                rows={2}
                placeholder="Short Description (Hero card snippet)"
                value={editingProject.shortDescription || ''}
                onChange={(e) => setEditingProject({ ...editingProject, shortDescription: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs outline-none focus:border-emerald-500 resize-none"
              />

              <textarea
                rows={4}
                placeholder="Full Description & Technical Architecture"
                value={editingProject.fullDescription || ''}
                onChange={(e) => setEditingProject({ ...editingProject, fullDescription: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs outline-none focus:border-emerald-500 resize-none"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="GitHub Repository URL"
                  value={editingProject.githubUrl || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, githubUrl: e.target.value })}
                  className="px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs outline-none focus:border-emerald-500"
                />

                <input
                  type="text"
                  placeholder="Live Demo URL"
                  value={editingProject.liveDemoUrl || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, liveDemoUrl: e.target.value })}
                  className="px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs outline-none focus:border-emerald-500"
                />
              </div>

              <input
                type="text"
                placeholder="Technologies (comma separated)"
                value={editingProject.technologies?.join(', ') || ''}
                onChange={(e) =>
                  setEditingProject({
                    ...editingProject,
                    technologies: e.target.value.split(',').map((s) => s.trim()).filter(Boolean)
                  })
                }
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs outline-none focus:border-emerald-500"
              />

              <div className="flex items-center gap-4 pt-2">
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs"
                >
                  Save Project
                </button>
                <button
                  type="button"
                  onClick={() => setEditingProject(null)}
                  className="px-5 py-2.5 rounded-xl bg-slate-800 text-slate-300 font-bold text-xs"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          {/* List of projects */}
          <div className="space-y-3">
            {projects.map((proj) => (
              <div
                key={proj.id}
                className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between gap-4"
              >
                <div>
                  <h4 className="text-white font-bold text-sm">{proj.name}</h4>
                  <p className="text-slate-400 text-xs line-clamp-1">{proj.shortDescription}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-emerald-400 text-[11px] font-mono">{proj.category}</span>
                    <span className="text-slate-600">•</span>
                    <span className="text-slate-500 text-[11px] font-mono">{proj.status}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setEditingProject(proj)}
                    className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteProject(proj.id)}
                    className="p-2 rounded-xl bg-red-950/60 text-red-400 hover:bg-red-900"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. CERTIFICATIONS MANAGEMENT */}
      {activeTab === 'certifications' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-emerald-400" />
              <span>Certifications CMS</span>
            </h3>

            <button
              onClick={() =>
                setEditingCert({
                  name: '',
                  issuingOrganization: 'DeepLearning.AI',
                  date: '2024',
                  description: '',
                  credentialId: '',
                  credentialUrl: '',
                  status: 'published'
                })
              }
              className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add Certification</span>
            </button>
          </div>

          {editingCert && (
            <form onSubmit={handleSaveCertItem} className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
              <h4 className="text-white font-bold text-base">
                {editingCert.id ? 'Edit Certification' : 'New Certification'}
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  placeholder="Certification Name"
                  value={editingCert.name || ''}
                  onChange={(e) => setEditingCert({ ...editingCert, name: e.target.value })}
                  className="px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs outline-none focus:border-emerald-500"
                />

                <input
                  type="text"
                  placeholder="Issuing Organization"
                  value={editingCert.issuingOrganization || ''}
                  onChange={(e) => setEditingCert({ ...editingCert, issuingOrganization: e.target.value })}
                  className="px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs outline-none focus:border-emerald-500"
                />
              </div>

              <textarea
                rows={3}
                placeholder="Description"
                value={editingCert.description || ''}
                onChange={(e) => setEditingCert({ ...editingCert, description: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs outline-none focus:border-emerald-500 resize-none"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Credential ID"
                  value={editingCert.credentialId || ''}
                  onChange={(e) => setEditingCert({ ...editingCert, credentialId: e.target.value })}
                  className="px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs outline-none focus:border-emerald-500"
                />

                <input
                  type="text"
                  placeholder="Credential URL"
                  value={editingCert.credentialUrl || ''}
                  onChange={(e) => setEditingCert({ ...editingCert, credentialUrl: e.target.value })}
                  className="px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs outline-none focus:border-emerald-500"
                />
              </div>

              <div className="flex items-center gap-4 pt-2">
                <button type="submit" className="px-5 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs">
                  Save Certification
                </button>
                <button type="button" onClick={() => setEditingCert(null)} className="px-5 py-2.5 rounded-xl bg-slate-800 text-slate-300 font-bold text-xs">
                  Cancel
                </button>
              </div>
            </form>
          )}

          <div className="space-y-3">
            {certifications.map((cert) => (
              <div key={cert.id} className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between gap-4">
                <div>
                  <h4 className="text-white font-bold text-sm">{cert.name}</h4>
                  <p className="text-emerald-400 text-xs">{cert.issuingOrganization}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => setEditingCert(cert)} className="p-2 rounded-xl bg-slate-800 text-slate-300">
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button onClick={() => handleDeleteCert(cert.id)} className="p-2 rounded-xl bg-red-950/60 text-red-400">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. SKILLS MANAGEMENT */}
      {activeTab === 'skills' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Code2 className="w-5 h-5 text-emerald-400" />
              <span>Skills Toolkit CMS</span>
            </h3>

            <button
              onClick={() =>
                setEditingSkill({
                  name: '',
                  category: 'AI / Machine Learning',
                  proficiency: 90,
                  featured: true
                })
              }
              className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add Skill</span>
            </button>
          </div>

          {editingSkill && (
            <form onSubmit={handleSaveSkillItem} className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
              <h4 className="text-white font-bold text-base">
                {editingSkill.id ? 'Edit Skill' : 'New Skill'}
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  placeholder="Skill Name (e.g. PyTorch)"
                  value={editingSkill.name || ''}
                  onChange={(e) => setEditingSkill({ ...editingSkill, name: e.target.value })}
                  className="px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs outline-none focus:border-emerald-500"
                />

                <select
                  value={editingSkill.category || 'AI / Machine Learning'}
                  onChange={(e) => setEditingSkill({ ...editingSkill, category: e.target.value as any })}
                  className="px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs outline-none focus:border-emerald-500"
                >
                  <option value="Programming Languages">Programming Languages</option>
                  <option value="AI / Machine Learning">AI / Machine Learning</option>
                  <option value="Computer Vision">Computer Vision</option>
                  <option value="Frontend">Frontend</option>
                  <option value="Backend">Backend</option>
                  <option value="Databases">Databases</option>
                  <option value="Cloud">Cloud</option>
                  <option value="Tools">Tools</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs text-slate-400">Proficiency Percentage: {editingSkill.proficiency}%</label>
                <input
                  type="range"
                  min="30"
                  max="100"
                  value={editingSkill.proficiency || 85}
                  onChange={(e) => setEditingSkill({ ...editingSkill, proficiency: parseInt(e.target.value) })}
                  className="w-full accent-emerald-500"
                />
              </div>

              <div className="flex items-center gap-4 pt-2">
                <button type="submit" className="px-5 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs">
                  Save Skill
                </button>
                <button type="button" onClick={() => setEditingSkill(null)} className="px-5 py-2.5 rounded-xl bg-slate-800 text-slate-300 font-bold text-xs">
                  Cancel
                </button>
              </div>
            </form>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {skills.map((skill) => (
              <div key={skill.id} className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                <div>
                  <h4 className="text-white font-bold text-sm">{skill.name}</h4>
                  <span className="text-xs text-slate-500">{skill.category} • {skill.proficiency}%</span>
                </div>
                <div className="flex items-center gap-1">
                  <button onClick={() => setEditingSkill(skill)} className="p-1.5 rounded-lg bg-slate-800 text-slate-300">
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => handleDeleteSkill(skill.id)} className="p-1.5 rounded-lg bg-red-950/60 text-red-400">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 7. SOCIAL LINKS FORM */}
      {activeTab === 'social' && (
        <form onSubmit={handleSaveSocials} className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-5 max-w-3xl">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Share2 className="w-5 h-5 text-emerald-400" />
            <span>Social Links & Contact Channels</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400">GitHub Profile URL</label>
              <input
                type="text"
                value={socials.github}
                onChange={(e) => setSocials({ ...socials, github: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:border-emerald-500 outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400">LinkedIn Profile URL</label>
              <input
                type="text"
                value={socials.linkedin}
                onChange={(e) => setSocials({ ...socials, linkedin: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:border-emerald-500 outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400">Instagram Profile URL</label>
              <input
                type="text"
                value={socials.instagram}
                onChange={(e) => setSocials({ ...socials, instagram: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:border-emerald-500 outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400">Public Contact Email</label>
              <input
                type="email"
                value={socials.email}
                onChange={(e) => setSocials({ ...socials, email: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:border-emerald-500 outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400">Public Contact Phone</label>
              <input
                type="text"
                value={socials.phone}
                onChange={(e) => setSocials({ ...socials, phone: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:border-emerald-500 outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20 flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>Save Contact & Socials</span>
          </button>
        </form>
      )}

    </div>
  );
};
