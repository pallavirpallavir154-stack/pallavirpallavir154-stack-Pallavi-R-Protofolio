export interface HeroContent {
  title: string;
  subtitle: string;
  roles: string[];
  bio: string;
  primaryCtaText: string;
  secondaryCtaText: string;
  updatedAt?: string;
}

export interface AboutContent {
  summary: string;
  focusAreas: string[];
  highlights: string[];
  updatedAt?: string;
}

export interface ProfileConfig {
  photoUrl: string;
  altText: string;
  updatedAt?: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  category: string;
  technologies: string[];
  imageUrl: string;
  githubUrl: string;
  liveDemoUrl: string;
  featured: boolean;
  status: 'draft' | 'published';
  myRole?: string;
  keyFeatures?: string[];
  challenges?: string;
  solution?: string;
  results?: string;
  displayOrder: number;
  updatedAt?: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuingOrganization: string;
  date: string;
  credentialId?: string;
  credentialUrl?: string;
  description: string;
  imageUrl?: string;
  featured: boolean;
  status: 'draft' | 'published';
  updatedAt?: string;
}

export interface CourseItem {
  id: string;
  name: string;
  provider: string;
  completionDate: string;
  duration?: string;
  skillsLearned: string[];
  description?: string;
  credentialUrl?: string;
  status: 'draft' | 'published';
  updatedAt?: string;
}

export interface SkillItem {
  id: string;
  name: string;
  category: 'Programming Languages' | 'Frontend' | 'Backend' | 'Databases' | 'AI / Machine Learning' | 'Computer Vision' | 'Data Analytics' | 'Cloud' | 'Tools' | 'Other';
  proficiency: number; // 0 to 100
  icon?: string;
  featured: boolean;
  displayOrder: number;
  updatedAt?: string;
}

export interface HackathonItem {
  id: string;
  name: string;
  platform: string;
  organization?: string;
  date: string;
  location?: string;
  role: string;
  description: string;
  theme?: string;
  problemStatement?: string;
  solution?: string;
  projectName?: string;
  teamMembers?: string[];
  technologies: string[];
  achievement?: string;
  certificateUrl?: string;
  certificateImageUrl?: string;
  projectUrl?: string;
  githubUrl?: string;
  liveDemoUrl?: string;
  videoUrl?: string;
  imageUrl?: string;
  featured?: boolean;
  archived?: boolean;
  displayOrder?: number;
  status: 'draft' | 'published';
  updatedAt?: string;
}

export interface MessageReply {
  id: string;
  sender: 'admin' | 'visitor';
  senderName: string;
  senderEmail: string;
  message: string;
  sentAt: string;
  emailStatus: 'sent' | 'failed' | 'pending';
  emailError?: string;
}

export interface ContactMessage {
  id: string;
  senderName: string;
  senderEmail: string;
  subject: string;
  message: string;
  createdAt: string;
  read: boolean;
  archived?: boolean;
  
  // Notification email tracking
  notificationEmailStatus?: 'sent' | 'failed' | 'pending';
  notificationEmailError?: string;

  // Reply tracking
  replyStatus?: 'none' | 'replied' | 'failed';
  replyText?: string;
  repliedAt?: string;
  replyEmailStatus?: 'sent' | 'failed' | 'pending';
  replyEmailError?: string;

  // Full conversation thread history
  replies?: MessageReply[];
}

export interface AchievementItem {
  id: string;
  title: string;
  shortDescription?: string;
  detailedDescription?: string;
  date?: string;
  organization?: string;
  category?: string;
  imageUrl?: string;
  certificateImageUrl?: string;
  certificatePdfUrl?: string;
  supportingDocUrl?: string;
  externalUrl?: string;
  relatedProject?: string;
  technologies?: string[];
  featured?: boolean;
  displayOrder?: number;
  status: 'draft' | 'published';
  updatedAt?: string;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  startDate: string;
  endDate: string;
  currentlyWorking: boolean;
  description: string;
  technologies: string[];
  updatedAt?: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  specialization: string;
  startYear: string;
  endYear: string;
  grade?: string;
  description?: string;
  updatedAt?: string;
}

export interface CurrentlyExploringContent {
  text: string;
  tags: string[];
  updatedAt?: string;
}

export interface VideoConfig {
  mode: 'personalVideo' | 'showcase' | 'hide';
  videoType?: 'ai' | 'custom';
  personalVideoUrl?: string;
  posterImageUrl?: string;
  heading?: string;
  title?: string;
  description?: string;
  caption?: string;
  status?: 'published' | 'draft';
  updatedAt?: string;
}

export interface SocialLinks {
  github: string;
  linkedin: string;
  instagram: string;
  instagramUsername: string;
  email: string;
  phone: string;
  leetcode?: string;
  hackerrank?: string;
  twitter?: string;
  youtube?: string;
  updatedAt?: string;
}

export interface PrivateResumeMeta {
  id: string;
  fileName: string;
  storagePath: string;
  downloadUrl: string;
  fileSize: number;
  uploadedAt: string;
}

export interface SEOConfig {
  metaTitle: string;
  metaDescription: string;
  ogImage: string;
  keywords: string[];
}

export interface AdminUser {
  uid: string;
  email: string;
  displayName?: string;
  isAuthorizedAdmin: boolean;
}
