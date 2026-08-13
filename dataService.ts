import {
  db,
  isFirebaseConfigured
} from './firebase';
import {
  doc,
  getDoc,
  setDoc,
  collection,
  getDocs,
  deleteDoc,
  onSnapshot
} from 'firebase/firestore';
import {
  HeroContent,
  AboutContent,
  ProfileConfig,
  ProjectItem,
  CertificationItem,
  CourseItem,
  SkillItem,
  HackathonItem,
  AchievementItem,
  ExperienceItem,
  EducationItem,
  CurrentlyExploringContent,
  VideoConfig,
  SocialLinks,
  SEOConfig,
  PrivateResumeMeta,
  ContactMessage
} from '../types';
import {
  initialHero,
  initialAbout,
  initialProfile,
  initialProjects,
  initialCertifications,
  initialCourses,
  initialSkills,
  initialHackathons,
  initialAchievements,
  initialExperience,
  initialEducation,
  initialCurrentlyExploring,
  initialVideoConfig,
  initialSocialLinks,
  initialSEOConfig
} from '../data/initialData';

const LOCAL_STORAGE_KEYS = {
  HERO: 'pr_portfolio_hero',
  ABOUT: 'pr_portfolio_about',
  PROFILE: 'pr_portfolio_profile',
  PROJECTS: 'pr_portfolio_projects',
  CERTS: 'pr_portfolio_certs',
  COURSES: 'pr_portfolio_courses',
  SKILLS: 'pr_portfolio_skills',
  HACKATHONS: 'pr_portfolio_hackathons',
  ACHIEVEMENTS: 'pr_portfolio_achievements',
  EXPERIENCE: 'pr_portfolio_experience',
  EDUCATION: 'pr_portfolio_education',
  EXPLORING: 'pr_portfolio_exploring',
  VIDEO: 'pr_portfolio_video',
  SOCIAL: 'pr_portfolio_social',
  SEO: 'pr_portfolio_seo',
  RESUMES: 'pr_portfolio_resumes_private',
  MESSAGES: 'pr_portfolio_messages'
};

const notifyChange = (key: string) => {
  window.dispatchEvent(new CustomEvent('portfolio-data-change', { detail: { key } }));
};

// --- HERO ---
export const getHero = async (): Promise<HeroContent> => {
  if (isFirebaseConfigured() && db) {
    try {
      const snap = await getDoc(doc(db, 'hero', 'main'));
      if (snap.exists()) return snap.data() as HeroContent;
    } catch (e) {
      console.warn('Firestore hero read failed:', e);
    }
  }
  const local = localStorage.getItem(LOCAL_STORAGE_KEYS.HERO);
  return local ? JSON.parse(local) : initialHero;
};

export const saveHero = async (data: HeroContent): Promise<void> => {
  const updated = { ...data, updatedAt: new Date().toISOString() };
  localStorage.setItem(LOCAL_STORAGE_KEYS.HERO, JSON.stringify(updated));
  notifyChange('hero');

  if (isFirebaseConfigured() && db) {
    try {
      await setDoc(doc(db, 'hero', 'main'), updated);
    } catch (e) {
      console.error('Firestore hero write error:', e);
    }
  }
};

export const subscribeHero = (callback: (data: HeroContent) => void) => {
  if (isFirebaseConfigured() && db) {
    return onSnapshot(doc(db, 'hero', 'main'), (snap) => {
      if (snap.exists()) callback(snap.data() as HeroContent);
    });
  }
  const listener = () => getHero().then(callback);
  window.addEventListener('portfolio-data-change', listener);
  return () => window.removeEventListener('portfolio-data-change', listener);
};

// --- ABOUT ---
export const getAbout = async (): Promise<AboutContent> => {
  if (isFirebaseConfigured() && db) {
    try {
      const snap = await getDoc(doc(db, 'about', 'main'));
      if (snap.exists()) return snap.data() as AboutContent;
    } catch (e) {
      console.warn('Firestore about read failed:', e);
    }
  }
  const local = localStorage.getItem(LOCAL_STORAGE_KEYS.ABOUT);
  return local ? JSON.parse(local) : initialAbout;
};

export const saveAbout = async (data: AboutContent): Promise<void> => {
  const updated = { ...data, updatedAt: new Date().toISOString() };
  localStorage.setItem(LOCAL_STORAGE_KEYS.ABOUT, JSON.stringify(updated));
  notifyChange('about');

  if (isFirebaseConfigured() && db) {
    try {
      await setDoc(doc(db, 'about', 'main'), updated);
    } catch (e) {
      console.error('Firestore about write error:', e);
    }
  }
};

// --- PROFILE ---
export const getProfile = async (): Promise<ProfileConfig> => {
  if (isFirebaseConfigured() && db) {
    try {
      const snap = await getDoc(doc(db, 'profile', 'main'));
      if (snap.exists()) return snap.data() as ProfileConfig;
    } catch (e) {
      console.warn('Firestore profile read failed:', e);
    }
  }
  const local = localStorage.getItem(LOCAL_STORAGE_KEYS.PROFILE);
  return local ? JSON.parse(local) : initialProfile;
};

export const saveProfile = async (data: ProfileConfig): Promise<void> => {
  const updated = { ...data, updatedAt: new Date().toISOString() };
  localStorage.setItem(LOCAL_STORAGE_KEYS.PROFILE, JSON.stringify(updated));
  notifyChange('profile');

  if (isFirebaseConfigured() && db) {
    try {
      await setDoc(doc(db, 'profile', 'main'), updated);
    } catch (e) {
      console.error('Firestore profile write error:', e);
    }
  }
};

// --- PROJECTS ---
export const getProjects = async (): Promise<ProjectItem[]> => {
  if (isFirebaseConfigured() && db) {
    try {
      const snap = await getDocs(collection(db, 'projects'));
      if (!snap.empty) {
        return snap.docs.map(d => d.data() as ProjectItem).sort((a, b) => a.displayOrder - b.displayOrder);
      }
    } catch (e) {
      console.warn('Firestore projects read failed:', e);
    }
  }
  const local = localStorage.getItem(LOCAL_STORAGE_KEYS.PROJECTS);
  return local ? JSON.parse(local) : initialProjects;
};

export const saveProject = async (project: ProjectItem): Promise<void> => {
  const list = await getProjects();
  const idx = list.findIndex(p => p.id === project.id);
  const updated = { ...project, updatedAt: new Date().toISOString() };
  if (idx >= 0) {
    list[idx] = updated;
  } else {
    list.push(updated);
  }
  localStorage.setItem(LOCAL_STORAGE_KEYS.PROJECTS, JSON.stringify(list));
  notifyChange('projects');

  if (isFirebaseConfigured() && db) {
    try {
      await setDoc(doc(db, 'projects', updated.id), updated);
    } catch (e) {
      console.error('Firestore project write error:', e);
    }
  }
};

export const deleteProject = async (id: string): Promise<void> => {
  const list = (await getProjects()).filter(p => p.id !== id);
  localStorage.setItem(LOCAL_STORAGE_KEYS.PROJECTS, JSON.stringify(list));
  notifyChange('projects');

  if (isFirebaseConfigured() && db) {
    try {
      await deleteDoc(doc(db, 'projects', id));
    } catch (e) {
      console.error('Firestore project delete error:', e);
    }
  }
};

// --- CERTIFICATIONS ---
export const getCertifications = async (): Promise<CertificationItem[]> => {
  if (isFirebaseConfigured() && db) {
    try {
      const snap = await getDocs(collection(db, 'certifications'));
      if (!snap.empty) return snap.docs.map(d => d.data() as CertificationItem);
    } catch (e) {
      console.warn('Firestore certifications read failed:', e);
    }
  }
  const local = localStorage.getItem(LOCAL_STORAGE_KEYS.CERTS);
  return local ? JSON.parse(local) : initialCertifications;
};

export const saveCertification = async (item: CertificationItem): Promise<void> => {
  const list = await getCertifications();
  const idx = list.findIndex(c => c.id === item.id);
  const updated = { ...item, updatedAt: new Date().toISOString() };
  if (idx >= 0) list[idx] = updated; else list.push(updated);
  localStorage.setItem(LOCAL_STORAGE_KEYS.CERTS, JSON.stringify(list));
  notifyChange('certs');

  if (isFirebaseConfigured() && db) {
    try {
      await setDoc(doc(db, 'certifications', updated.id), updated);
    } catch (e) {
      console.error('Firestore cert write error:', e);
    }
  }
};

export const deleteCertification = async (id: string): Promise<void> => {
  const list = (await getCertifications()).filter(c => c.id !== id);
  localStorage.setItem(LOCAL_STORAGE_KEYS.CERTS, JSON.stringify(list));
  notifyChange('certs');

  if (isFirebaseConfigured() && db) {
    try {
      await deleteDoc(doc(db, 'certifications', id));
    } catch (e) {
      console.error('Firestore cert delete error:', e);
    }
  }
};

// --- COURSES ---
export const getCourses = async (): Promise<CourseItem[]> => {
  if (isFirebaseConfigured() && db) {
    try {
      const snap = await getDocs(collection(db, 'courses'));
      if (!snap.empty) return snap.docs.map(d => d.data() as CourseItem);
    } catch (e) {
      console.warn('Firestore courses read failed:', e);
    }
  }
  const local = localStorage.getItem(LOCAL_STORAGE_KEYS.COURSES);
  return local ? JSON.parse(local) : initialCourses;
};

export const saveCourse = async (item: CourseItem): Promise<void> => {
  const list = await getCourses();
  const idx = list.findIndex(c => c.id === item.id);
  const updated = { ...item, updatedAt: new Date().toISOString() };
  if (idx >= 0) list[idx] = updated; else list.push(updated);
  localStorage.setItem(LOCAL_STORAGE_KEYS.COURSES, JSON.stringify(list));
  notifyChange('courses');

  if (isFirebaseConfigured() && db) {
    try {
      await setDoc(doc(db, 'courses', updated.id), updated);
    } catch (e) {
      console.error('Firestore course write error:', e);
    }
  }
};

export const deleteCourse = async (id: string): Promise<void> => {
  const list = (await getCourses()).filter(c => c.id !== id);
  localStorage.setItem(LOCAL_STORAGE_KEYS.COURSES, JSON.stringify(list));
  notifyChange('courses');

  if (isFirebaseConfigured() && db) {
    try {
      await deleteDoc(doc(db, 'courses', id));
    } catch (e) {
      console.error('Firestore course delete error:', e);
    }
  }
};

// --- SKILLS ---
export const getSkills = async (): Promise<SkillItem[]> => {
  if (isFirebaseConfigured() && db) {
    try {
      const snap = await getDocs(collection(db, 'skills'));
      if (!snap.empty) return snap.docs.map(d => d.data() as SkillItem).sort((a, b) => a.displayOrder - b.displayOrder);
    } catch (e) {
      console.warn('Firestore skills read failed:', e);
    }
  }
  const local = localStorage.getItem(LOCAL_STORAGE_KEYS.SKILLS);
  return local ? JSON.parse(local) : initialSkills;
};

export const saveSkill = async (item: SkillItem): Promise<void> => {
  const list = await getSkills();
  const idx = list.findIndex(s => s.id === item.id);
  const updated = { ...item, updatedAt: new Date().toISOString() };
  if (idx >= 0) list[idx] = updated; else list.push(updated);
  localStorage.setItem(LOCAL_STORAGE_KEYS.SKILLS, JSON.stringify(list));
  notifyChange('skills');

  if (isFirebaseConfigured() && db) {
    try {
      await setDoc(doc(db, 'skills', updated.id), updated);
    } catch (e) {
      console.error('Firestore skill write error:', e);
    }
  }
};

export const deleteSkill = async (id: string): Promise<void> => {
  const list = (await getSkills()).filter(s => s.id !== id);
  localStorage.setItem(LOCAL_STORAGE_KEYS.SKILLS, JSON.stringify(list));
  notifyChange('skills');

  if (isFirebaseConfigured() && db) {
    try {
      await deleteDoc(doc(db, 'skills', id));
    } catch (e) {
      console.error('Firestore skill delete error:', e);
    }
  }
};

// --- HACKATHONS ---
export const getHackathons = async (): Promise<HackathonItem[]> => {
  if (isFirebaseConfigured() && db) {
    try {
      const snap = await getDocs(collection(db, 'hackathons'));
      if (!snap.empty) return snap.docs.map(d => d.data() as HackathonItem);
    } catch (e) {
      console.warn('Firestore hackathons read failed:', e);
    }
  }
  const local = localStorage.getItem(LOCAL_STORAGE_KEYS.HACKATHONS);
  return local ? JSON.parse(local) : initialHackathons;
};

export const saveHackathon = async (item: HackathonItem): Promise<void> => {
  const list = await getHackathons();
  const idx = list.findIndex(h => h.id === item.id);
  const updated = { ...item, updatedAt: new Date().toISOString() };
  if (idx >= 0) list[idx] = updated; else list.push(updated);
  localStorage.setItem(LOCAL_STORAGE_KEYS.HACKATHONS, JSON.stringify(list));
  notifyChange('hackathons');

  if (isFirebaseConfigured() && db) {
    try {
      await setDoc(doc(db, 'hackathons', updated.id), updated);
    } catch (e) {
      console.error('Firestore hackathon write error:', e);
    }
  }
};

export const deleteHackathon = async (id: string): Promise<void> => {
  const list = (await getHackathons()).filter(h => h.id !== id);
  localStorage.setItem(LOCAL_STORAGE_KEYS.HACKATHONS, JSON.stringify(list));
  notifyChange('hackathons');

  if (isFirebaseConfigured() && db) {
    try {
      await deleteDoc(doc(db, 'hackathons', id));
    } catch (e) {
      console.error('Firestore hackathon delete error:', e);
    }
  }
};

// --- ACHIEVEMENTS ---
export const getAchievements = async (): Promise<AchievementItem[]> => {
  if (isFirebaseConfigured() && db) {
    try {
      const snap = await getDocs(collection(db, 'achievements'));
      if (!snap.empty) return snap.docs.map(d => d.data() as AchievementItem);
    } catch (e) {
      console.warn('Firestore achievements read failed:', e);
    }
  }
  const local = localStorage.getItem(LOCAL_STORAGE_KEYS.ACHIEVEMENTS);
  return local ? JSON.parse(local) : initialAchievements;
};

export const saveAchievement = async (item: AchievementItem): Promise<void> => {
  const list = await getAchievements();
  const idx = list.findIndex(a => a.id === item.id);
  const updated = { ...item, updatedAt: new Date().toISOString() };
  if (idx >= 0) list[idx] = updated; else list.push(updated);
  localStorage.setItem(LOCAL_STORAGE_KEYS.ACHIEVEMENTS, JSON.stringify(list));
  notifyChange('achievements');

  if (isFirebaseConfigured() && db) {
    try {
      await setDoc(doc(db, 'achievements', updated.id), updated);
    } catch (e) {
      console.error('Firestore achievement write error:', e);
    }
  }
};

export const deleteAchievement = async (id: string): Promise<void> => {
  const list = (await getAchievements()).filter(a => a.id !== id);
  localStorage.setItem(LOCAL_STORAGE_KEYS.ACHIEVEMENTS, JSON.stringify(list));
  notifyChange('achievements');

  if (isFirebaseConfigured() && db) {
    try {
      await deleteDoc(doc(db, 'achievements', id));
    } catch (e) {
      console.error('Firestore achievement delete error:', e);
    }
  }
};

// --- EXPERIENCE ---
export const getExperience = async (): Promise<ExperienceItem[]> => {
  if (isFirebaseConfigured() && db) {
    try {
      const snap = await getDocs(collection(db, 'experience'));
      if (!snap.empty) return snap.docs.map(d => d.data() as ExperienceItem);
    } catch (e) {
      console.warn('Firestore experience read failed:', e);
    }
  }
  const local = localStorage.getItem(LOCAL_STORAGE_KEYS.EXPERIENCE);
  return local ? JSON.parse(local) : initialExperience;
};

export const saveExperience = async (item: ExperienceItem): Promise<void> => {
  const list = await getExperience();
  const idx = list.findIndex(e => e.id === item.id);
  const updated = { ...item, updatedAt: new Date().toISOString() };
  if (idx >= 0) list[idx] = updated; else list.push(updated);
  localStorage.setItem(LOCAL_STORAGE_KEYS.EXPERIENCE, JSON.stringify(list));
  notifyChange('experience');

  if (isFirebaseConfigured() && db) {
    try {
      await setDoc(doc(db, 'experience', updated.id), updated);
    } catch (e) {
      console.error('Firestore experience write error:', e);
    }
  }
};

export const deleteExperience = async (id: string): Promise<void> => {
  const list = (await getExperience()).filter(e => e.id !== id);
  localStorage.setItem(LOCAL_STORAGE_KEYS.EXPERIENCE, JSON.stringify(list));
  notifyChange('experience');

  if (isFirebaseConfigured() && db) {
    try {
      await deleteDoc(doc(db, 'experience', id));
    } catch (e) {
      console.error('Firestore experience delete error:', e);
    }
  }
};

// --- EDUCATION ---
export const getEducation = async (): Promise<EducationItem[]> => {
  if (isFirebaseConfigured() && db) {
    try {
      const snap = await getDocs(collection(db, 'education'));
      if (!snap.empty) return snap.docs.map(d => d.data() as EducationItem);
    } catch (e) {
      console.warn('Firestore education read failed:', e);
    }
  }
  const local = localStorage.getItem(LOCAL_STORAGE_KEYS.EDUCATION);
  return local ? JSON.parse(local) : initialEducation;
};

export const saveEducation = async (item: EducationItem): Promise<void> => {
  const list = await getEducation();
  const idx = list.findIndex(e => e.id === item.id);
  const updated = { ...item, updatedAt: new Date().toISOString() };
  if (idx >= 0) list[idx] = updated; else list.push(updated);
  localStorage.setItem(LOCAL_STORAGE_KEYS.EDUCATION, JSON.stringify(list));
  notifyChange('education');

  if (isFirebaseConfigured() && db) {
    try {
      await setDoc(doc(db, 'education', updated.id), updated);
    } catch (e) {
      console.error('Firestore education write error:', e);
    }
  }
};

export const deleteEducation = async (id: string): Promise<void> => {
  const list = (await getEducation()).filter(e => e.id !== id);
  localStorage.setItem(LOCAL_STORAGE_KEYS.EDUCATION, JSON.stringify(list));
  notifyChange('education');

  if (isFirebaseConfigured() && db) {
    try {
      await deleteDoc(doc(db, 'education', id));
    } catch (e) {
      console.error('Firestore education delete error:', e);
    }
  }
};

// --- CURRENTLY EXPLORING ---
export const getCurrentlyExploring = async (): Promise<CurrentlyExploringContent> => {
  if (isFirebaseConfigured() && db) {
    try {
      const snap = await getDoc(doc(db, 'currentlyExploring', 'main'));
      if (snap.exists()) return snap.data() as CurrentlyExploringContent;
    } catch (e) {
      console.warn('Firestore exploring read failed:', e);
    }
  }
  const local = localStorage.getItem(LOCAL_STORAGE_KEYS.EXPLORING);
  return local ? JSON.parse(local) : initialCurrentlyExploring;
};

export const saveCurrentlyExploring = async (data: CurrentlyExploringContent): Promise<void> => {
  const updated = { ...data, updatedAt: new Date().toISOString() };
  localStorage.setItem(LOCAL_STORAGE_KEYS.EXPLORING, JSON.stringify(updated));
  notifyChange('exploring');

  if (isFirebaseConfigured() && db) {
    try {
      await setDoc(doc(db, 'currentlyExploring', 'main'), updated);
    } catch (e) {
      console.error('Firestore exploring write error:', e);
    }
  }
};

// --- VIDEO CONFIG ---
export const getVideoConfig = async (): Promise<VideoConfig> => {
  if (isFirebaseConfigured() && db) {
    try {
      const snap = await getDoc(doc(db, 'videoConfig', 'main'));
      if (snap.exists()) return snap.data() as VideoConfig;
    } catch (e) {
      console.warn('Firestore video read failed:', e);
    }
  }
  const local = localStorage.getItem(LOCAL_STORAGE_KEYS.VIDEO);
  return local ? JSON.parse(local) : initialVideoConfig;
};

export const saveVideoConfig = async (data: VideoConfig): Promise<void> => {
  const updated = { ...data, updatedAt: new Date().toISOString() };
  localStorage.setItem(LOCAL_STORAGE_KEYS.VIDEO, JSON.stringify(updated));
  notifyChange('video');

  if (isFirebaseConfigured() && db) {
    try {
      await setDoc(doc(db, 'videoConfig', 'main'), updated);
    } catch (e) {
      console.error('Firestore video write error:', e);
    }
  }
};

// --- SOCIAL LINKS ---
export const getSocialLinks = async (): Promise<SocialLinks> => {
  if (isFirebaseConfigured() && db) {
    try {
      const snap = await getDoc(doc(db, 'socialLinks', 'main'));
      if (snap.exists()) return snap.data() as SocialLinks;
    } catch (e) {
      console.warn('Firestore social read failed:', e);
    }
  }
  const local = localStorage.getItem(LOCAL_STORAGE_KEYS.SOCIAL);
  return local ? JSON.parse(local) : initialSocialLinks;
};

export const saveSocialLinks = async (data: SocialLinks): Promise<void> => {
  const updated = { ...data, updatedAt: new Date().toISOString() };
  localStorage.setItem(LOCAL_STORAGE_KEYS.SOCIAL, JSON.stringify(updated));
  notifyChange('social');

  if (isFirebaseConfigured() && db) {
    try {
      await setDoc(doc(db, 'socialLinks', 'main'), updated);
    } catch (e) {
      console.error('Firestore social write error:', e);
    }
  }
};

// --- SEO CONFIG ---
export const getSEOConfig = async (): Promise<SEOConfig> => {
  if (isFirebaseConfigured() && db) {
    try {
      const snap = await getDoc(doc(db, 'seoConfig', 'main'));
      if (snap.exists()) return snap.data() as SEOConfig;
    } catch (e) {
      console.warn('Firestore seo read failed:', e);
    }
  }
  const local = localStorage.getItem(LOCAL_STORAGE_KEYS.SEO);
  return local ? JSON.parse(local) : initialSEOConfig;
};

export const saveSEOConfig = async (data: SEOConfig): Promise<void> => {
  localStorage.setItem(LOCAL_STORAGE_KEYS.SEO, JSON.stringify(data));
  notifyChange('seo');

  if (isFirebaseConfigured() && db) {
    try {
      await setDoc(doc(db, 'seoConfig', 'main'), data);
    } catch (e) {
      console.error('Firestore seo write error:', e);
    }
  }
};

// --- PRIVATE RESUME (ADMIN ONLY) ---
export const getPrivateResumes = async (): Promise<PrivateResumeMeta[]> => {
  if (isFirebaseConfigured() && db) {
    try {
      const snap = await getDocs(collection(db, 'admin_private', 'resumes', 'items'));
      if (!snap.empty) return snap.docs.map(d => d.data() as PrivateResumeMeta);
    } catch (e) {
      console.warn('Firestore private resume read failed:', e);
    }
  }
  const local = localStorage.getItem(LOCAL_STORAGE_KEYS.RESUMES);
  return local ? JSON.parse(local) : [];
};

export const savePrivateResume = async (resume: PrivateResumeMeta): Promise<void> => {
  const list = await getPrivateResumes();
  const idx = list.findIndex(r => r.id === resume.id);
  if (idx >= 0) list[idx] = resume; else list.push(resume);
  localStorage.setItem(LOCAL_STORAGE_KEYS.RESUMES, JSON.stringify(list));
  notifyChange('resumes');

  if (isFirebaseConfigured() && db) {
    try {
      await setDoc(doc(db, 'admin_private', 'resumes', 'items', resume.id), resume);
    } catch (e) {
      console.error('Firestore private resume write error:', e);
    }
  }
};

export const deletePrivateResume = async (id: string): Promise<void> => {
  const list = (await getPrivateResumes()).filter(r => r.id !== id);
  localStorage.setItem(LOCAL_STORAGE_KEYS.RESUMES, JSON.stringify(list));
  notifyChange('resumes');

  if (isFirebaseConfigured() && db) {
    try {
      await deleteDoc(doc(db, 'admin_private', 'resumes', 'items', id));
    } catch (e) {
      console.error('Firestore private resume delete error:', e);
    }
  }
};

// --- ALIAS EXPORTS FOR CMS COMPATIBILITY ---
export const getHeroContent = getHero;
export const saveHeroContent = saveHero;
export const getAboutContent = getAbout;
export const saveAboutContent = saveAbout;

export const saveProjects = async (projects: ProjectItem[]): Promise<void> => {
  localStorage.setItem(LOCAL_STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
  notifyChange('projects');
  if (isFirebaseConfigured() && db) {
    for (const p of projects) {
      await setDoc(doc(db, 'projects', p.id), p);
    }
  }
};

export const saveCertifications = async (certs: CertificationItem[]): Promise<void> => {
  localStorage.setItem(LOCAL_STORAGE_KEYS.CERTS, JSON.stringify(certs));
  notifyChange('certs');
  if (isFirebaseConfigured() && db) {
    for (const c of certs) {
      await setDoc(doc(db, 'certifications', c.id), c);
    }
  }
};

export const saveCourses = async (courses: CourseItem[]): Promise<void> => {
  localStorage.setItem(LOCAL_STORAGE_KEYS.COURSES, JSON.stringify(courses));
  notifyChange('courses');
  if (isFirebaseConfigured() && db) {
    for (const c of courses) {
      await setDoc(doc(db, 'courses', c.id), c);
    }
  }
};

export const saveSkills = async (skills: SkillItem[]): Promise<void> => {
  localStorage.setItem(LOCAL_STORAGE_KEYS.SKILLS, JSON.stringify(skills));
  notifyChange('skills');
  if (isFirebaseConfigured() && db) {
    for (const s of skills) {
      await setDoc(doc(db, 'skills', s.id), s);
    }
  }
};

export const saveHackathons = async (hacks: HackathonItem[]): Promise<void> => {
  localStorage.setItem(LOCAL_STORAGE_KEYS.HACKATHONS, JSON.stringify(hacks));
  notifyChange('hackathons');
  if (isFirebaseConfigured() && db) {
    for (const h of hacks) {
      await setDoc(doc(db, 'hackathons', h.id), h);
    }
  }
};

export const saveAchievements = async (achs: AchievementItem[]): Promise<void> => {
  localStorage.setItem(LOCAL_STORAGE_KEYS.ACHIEVEMENTS, JSON.stringify(achs));
  notifyChange('achievements');
  if (isFirebaseConfigured() && db) {
    for (const a of achs) {
      await setDoc(doc(db, 'achievements', a.id), a);
    }
  }
};

export const saveExperienceList = async (exps: ExperienceItem[]): Promise<void> => {
  localStorage.setItem(LOCAL_STORAGE_KEYS.EXPERIENCE, JSON.stringify(exps));
  notifyChange('experience');
  if (isFirebaseConfigured() && db) {
    for (const e of exps) {
      await setDoc(doc(db, 'experience', e.id), e);
    }
  }
};

// --- MESSAGES / INBOX ---
export const getMessages = async (): Promise<ContactMessage[]> => {
  if (isFirebaseConfigured() && db) {
    try {
      const snap = await getDocs(collection(db, 'messages'));
      if (!snap.empty) {
        const msgs = snap.docs.map(d => d.data() as ContactMessage);
        return msgs.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      }
    } catch (e) {
      console.warn('Firestore messages read failed:', e);
    }
  }
  const local = localStorage.getItem(LOCAL_STORAGE_KEYS.MESSAGES);
  return local ? JSON.parse(local) : [];
};

export const sendMessage = async (data: Omit<ContactMessage, 'id' | 'createdAt' | 'read'>): Promise<ContactMessage> => {
  const newMsg: ContactMessage = {
    ...data,
    id: `msg_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    createdAt: new Date().toISOString(),
    read: false,
    replyStatus: 'none',
    notificationEmailStatus: 'pending'
  };

  const current = await getMessages();
  const updated = [newMsg, ...current];
  localStorage.setItem(LOCAL_STORAGE_KEYS.MESSAGES, JSON.stringify(updated));
  notifyChange('messages');

  if (isFirebaseConfigured() && db) {
    try {
      await setDoc(doc(db, 'messages', newMsg.id), newMsg);
    } catch (e) {
      console.error('Firestore send message error:', e);
    }
  }

  // Trigger server email notification to admin
  try {
    const notifyRes = await fetch('/api/messages/notify-admin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        messageId: newMsg.id,
        senderName: newMsg.senderName,
        senderEmail: newMsg.senderEmail,
        subject: newMsg.subject,
        message: newMsg.message
      })
    });

    const notifyData = await notifyRes.json();
    if (notifyData.success) {
      newMsg.notificationEmailStatus = 'sent';
      await updateMessage(newMsg.id, { notificationEmailStatus: 'sent' });
    } else {
      newMsg.notificationEmailStatus = 'failed';
      newMsg.notificationEmailError = notifyData.error || 'Server email error';
      await updateMessage(newMsg.id, {
        notificationEmailStatus: 'failed',
        notificationEmailError: notifyData.error || 'Server email delivery error'
      });
    }
  } catch (err: any) {
    console.warn('Admin email notification dispatch error:', err);
    newMsg.notificationEmailStatus = 'failed';
    newMsg.notificationEmailError = err.message || 'Network error triggering notification';
    await updateMessage(newMsg.id, {
      notificationEmailStatus: 'failed',
      notificationEmailError: err.message || 'Network error triggering notification'
    });
  }

  return newMsg;
};

export const sendAdminReply = async (
  message: ContactMessage,
  replyText: string
): Promise<{ success: boolean; error?: string }> => {
  const visitorEmail = message.senderEmail;
  const visitorName = message.senderName;
  const originalSubject = message.subject;

  try {
    const res = await fetch('/api/messages/reply', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        messageId: message.id,
        visitorName,
        visitorEmail,
        originalSubject,
        replyText
      })
    });

    const data = await res.json();
    const nowIso = new Date().toISOString();

    const newReplyItem = {
      id: `reply_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      sender: 'admin' as const,
      senderName: 'Pallavi R',
      senderEmail: 'pallavirpallavir154@gmail.com',
      message: replyText,
      sentAt: nowIso,
      emailStatus: data.success ? ('sent' as const) : ('failed' as const),
      emailError: data.success ? undefined : (data.error || 'Email delivery failed')
    };

    const existingReplies = message.replies || [];
    const updatedReplies = [...existingReplies, newReplyItem];

    if (data.success) {
      await updateMessage(message.id, {
        replyStatus: 'replied',
        replyText: replyText,
        repliedAt: nowIso,
        replyEmailStatus: 'sent',
        replyEmailError: undefined,
        replies: updatedReplies
      });
      return { success: true };
    } else {
      await updateMessage(message.id, {
        replyEmailStatus: 'failed',
        replyEmailError: data.error || 'Failed to deliver reply email to visitor.',
        replies: updatedReplies
      });
      return { success: false, error: data.error || 'Failed to send reply email to visitor.' };
    }
  } catch (err: any) {
    console.error('sendAdminReply network error:', err);
    return { success: false, error: err.message || 'Network error connecting to email service.' };
  }
};

export const resendAdminNotification = async (message: ContactMessage): Promise<{ success: boolean; error?: string }> => {
  try {
    const res = await fetch('/api/messages/notify-admin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        messageId: message.id,
        senderName: message.senderName,
        senderEmail: message.senderEmail,
        subject: message.subject,
        message: message.message
      })
    });

    const data = await res.json();
    if (data.success) {
      await updateMessage(message.id, {
        notificationEmailStatus: 'sent',
        notificationEmailError: undefined
      });
      return { success: true };
    } else {
      await updateMessage(message.id, {
        notificationEmailStatus: 'failed',
        notificationEmailError: data.error || 'Resend admin notification failed'
      });
      return { success: false, error: data.error || 'Email notification delivery failed.' };
    }
  } catch (err: any) {
    return { success: false, error: err.message || 'Network error sending notification email.' };
  }
};

export const updateMessage = async (id: string, patch: Partial<ContactMessage>): Promise<void> => {
  const current = await getMessages();
  const idx = current.findIndex(m => m.id === id);
  if (idx < 0) return;

  const updatedMsg = { ...current[idx], ...patch };
  current[idx] = updatedMsg;

  localStorage.setItem(LOCAL_STORAGE_KEYS.MESSAGES, JSON.stringify(current));
  notifyChange('messages');

  if (isFirebaseConfigured() && db) {
    try {
      await setDoc(doc(db, 'messages', id), updatedMsg, { merge: true });
    } catch (e) {
      console.error('Firestore message update error:', e);
    }
  }
};

export const deleteMessage = async (id: string): Promise<void> => {
  const current = await getMessages();
  const filtered = current.filter(m => m.id !== id);

  localStorage.setItem(LOCAL_STORAGE_KEYS.MESSAGES, JSON.stringify(filtered));
  notifyChange('messages');

  if (isFirebaseConfigured() && db) {
    try {
      await deleteDoc(doc(db, 'messages', id));
    } catch (e) {
      console.error('Firestore message delete error:', e);
    }
  }
};

export const subscribeMessages = (callback: (msgs: ContactMessage[]) => void) => {
  if (isFirebaseConfigured() && db) {
    return onSnapshot(collection(db, 'messages'), (snap) => {
      const msgs = snap.docs.map(d => d.data() as ContactMessage);
      msgs.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      callback(msgs);
    });
  }
  const listener = () => getMessages().then(callback);
  window.addEventListener('portfolio-data-change', listener);
  return () => window.removeEventListener('portfolio-data-change', listener);
};

