import React, { useState, useEffect } from 'react';
import { auth, isFirebaseConfigured } from './services/firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { isAuthorizedAdminEmail, normalizeEmail } from './config/authConfig';
import { verifyAdminAuthorization } from './services/authService';
import {
  getHeroContent,
  getAboutContent,
  getCurrentlyExploring,
  getProjects,
  getCertifications,
  getCourses,
  getSkills,
  getHackathons,
  getAchievements,
  getEducation,
  getExperience,
  getSocialLinks,
  getVideoConfig,
  getProfile
} from './services/dataService';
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
  VideoConfig,
  ProfileConfig
} from './types';
import {
  initialHero,
  initialAbout,
  initialCurrentlyExploring,
  initialProjects,
  initialCertifications,
  initialCourses,
  initialSkills,
  initialHackathons,
  initialAchievements,
  initialEducation,
  initialExperience,
  initialSocialLinks,
  initialVideoConfig,
  initialProfile
} from './data/initialData';

// Public components
import { TechBackground3D } from './components/3d/TechBackground3D';
import { Navbar } from './components/public/Navbar';
import { HeroSection } from './components/public/HeroSection';
import { AboutSection } from './components/public/AboutSection';
import { CurrentlyExploringSection } from './components/public/CurrentlyExploringSection';
import { ProjectsSection } from './components/public/ProjectsSection';
import { CertificationsSection } from './components/public/CertificationsSection';
import { SkillsSection } from './components/public/SkillsSection';
import { CoursesSection } from './components/public/CoursesSection';
import { HackathonsSection } from './components/public/HackathonsSection';
import { AchievementsSection } from './components/public/AchievementsSection';
import { InteractiveAvatarSection } from './components/public/InteractiveAvatarSection';
import { ExperienceEducationSection } from './components/public/ExperienceEducationSection';
import { ContactSection } from './components/public/ContactSection';
import { PublicFooter } from './components/public/PublicFooter';

// Admin components
import { AdminLogin } from './components/admin/AdminLogin';
import { AdminDashboard } from './components/admin/AdminDashboard';

export function App() {
  const [viewMode, setViewMode] = useState<'public' | 'admin-login' | 'admin-dashboard'>(() => {
    if (typeof window !== 'undefined' && (window.location.pathname.startsWith('/admin') || window.location.hash === '#admin')) {
      return 'admin-login';
    }
    return 'public';
  });
  const [adminUserEmail, setAdminUserEmail] = useState<string | null>(null);
  const [isAuthChecking, setIsAuthChecking] = useState(true);

  // Loaded content state
  const [hero, setHero] = useState<HeroContent>(initialHero);
  const [about, setAbout] = useState<AboutContent>(initialAbout);
  const [exploring, setExploring] = useState<CurrentlyExploringContent>(initialCurrentlyExploring);
  const [projects, setProjects] = useState<ProjectItem[]>(initialProjects);
  const [certifications, setCertifications] = useState<CertificationItem[]>(initialCertifications);
  const [courses, setCourses] = useState<CourseItem[]>(initialCourses);
  const [skills, setSkills] = useState<SkillItem[]>(initialSkills);
  const [hackathons, setHackathons] = useState<HackathonItem[]>(initialHackathons);
  const [achievements, setAchievements] = useState<AchievementItem[]>(initialAchievements);
  const [education, setEducation] = useState<EducationItem[]>(initialEducation);
  const [experience, setExperience] = useState<ExperienceItem[]>(initialExperience);
  const [socials, setSocials] = useState<SocialLinks>(initialSocialLinks);
  const [videoConfig, setVideoConfig] = useState<VideoConfig>(initialVideoConfig);
  const [profile, setProfile] = useState<ProfileConfig>(initialProfile);

  // Sync Firebase Auth session on mount
  useEffect(() => {
    if (isFirebaseConfigured() && auth) {
      const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
        if (firebaseUser) {
          const authResult = await verifyAdminAuthorization(firebaseUser);
          if (authResult.authorized && authResult.userEmail) {
            setAdminUserEmail(authResult.userEmail);
            if (
              window.location.pathname.startsWith('/admin') ||
              window.location.hash === '#admin' ||
              viewMode === 'admin-login'
            ) {
              setViewMode('admin-dashboard');
            }
          } else {
            // Unauthorized account signed in via browser session -> Force Sign Out
            await signOut(auth);
            setAdminUserEmail(null);
            if (
              window.location.pathname.startsWith('/admin') ||
              window.location.hash === '#admin' ||
              viewMode === 'admin-dashboard'
            ) {
              setViewMode('admin-login');
            }
          }
        } else {
          setAdminUserEmail(null);
          if (
            window.location.pathname.startsWith('/admin') ||
            window.location.hash === '#admin' ||
            viewMode === 'admin-dashboard'
          ) {
            setViewMode('admin-login');
          }
        }
        setIsAuthChecking(false);
      });

      return () => unsubscribe();
    } else {
      setIsAuthChecking(false);
    }
  }, [viewMode]);

  // Initial load
  useEffect(() => {
    fetchData();
  }, [viewMode]);

  const fetchData = async () => {
    try {
      const [
        h,
        a,
        e,
        p,
        c,
        co,
        s,
        ha,
        ac,
        ed,
        ex,
        so,
        v,
        pr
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
        getVideoConfig(),
        getProfile()
      ]);

      setHero(h);
      setAbout(a);
      setExploring(e);
      setProjects(p);
      setCertifications(c);
      setCourses(co);
      setSkills(s);
      setHackathons(ha);
      setAchievements(ac);
      setEducation(ed);
      setExperience(ex);
      setSocials(so);
      setVideoConfig(v);
      setProfile(pr);
    } catch (err) {
      console.error('Error fetching portfolio data:', err);
    }
  };

  const handleAdminSuccessLogin = (email: string) => {
    setAdminUserEmail(normalizeEmail(email));
    setViewMode('admin-dashboard');
  };

  const handleLogout = async () => {
    if (isFirebaseConfigured() && auth) {
      await signOut(auth);
    }
    setAdminUserEmail(null);
    setViewMode('public');
    fetchData();
  };

  // While verifying initial auth session, prevent flicker
  if (isAuthChecking && (window.location.pathname.startsWith('/admin') || window.location.hash === '#admin')) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-emerald-400 font-mono text-sm">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
          <span>Verifying Admin Authorization...</span>
        </div>
      </div>
    );
  }

  // Render Admin Login
  if (viewMode === 'admin-login') {
    return (
      <AdminLogin
        onSuccessLogin={handleAdminSuccessLogin}
        onBackToPortfolio={() => setViewMode('public')}
      />
    );
  }

  // Render Admin Dashboard
  if (viewMode === 'admin-dashboard') {
    if (!adminUserEmail || !isAuthorizedAdminEmail(adminUserEmail)) {
      return (
        <AdminLogin
          onSuccessLogin={handleAdminSuccessLogin}
          onBackToPortfolio={() => setViewMode('public')}
        />
      );
    }

    return (
      <AdminDashboard
        userEmail={adminUserEmail}
        onLogout={handleLogout}
        onViewPublicPortfolio={() => setViewMode('public')}
      />
    );
  }

  // Render Public Website
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans relative selection:bg-emerald-500 selection:text-slate-950 overflow-x-hidden">
      {/* 3D Background Canvas */}
      <TechBackground3D />

      {/* Fixed Navigation Header */}
      <Navbar onNavigateAdmin={() => setViewMode('admin-login')} />

      {/* Main Sections */}
      <main className="relative z-10">
        <HeroSection hero={hero} videoConfig={videoConfig} profile={profile} />
        <InteractiveAvatarSection profile={profile} hero={hero} skills={skills} />
        <AboutSection about={about} profile={profile} />
        <CurrentlyExploringSection content={exploring} />
        <ProjectsSection projects={projects} />
        <CertificationsSection certifications={certifications} />
        <SkillsSection skills={skills} />
        <CoursesSection courses={courses} />
        <HackathonsSection hackathons={hackathons} />
        <AchievementsSection achievements={achievements} />
        <ExperienceEducationSection education={education} experience={experience} />
        <ContactSection socials={socials} />
      </main>

      {/* Public Footer */}
      <PublicFooter onNavigateAdmin={() => setViewMode('admin-login')} />
    </div>
  );
}

export default App;
