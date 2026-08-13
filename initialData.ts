import pallaviAvatar from '../assets/images/user_uploaded_avatar_1786604848625.jpg';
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
  SEOConfig
} from '../types';

export const initialHero: HeroContent = {
  title: 'Pallavi R',
  subtitle: 'AI Engineer • Software Developer • Technology Enthusiast',
  roles: [
    'AI Engineer',
    'Software Developer',
    'AI & ML Enthusiast',
    'Full Stack Developer',
    'Computer Vision Enthusiast',
    'Python Developer',
    'Technology Enthusiast'
  ],
  bio: 'Building intelligent AI applications, modern web software, and scalable computer vision models. Passionate about solving complex real-world challenges through elegant engineering.',
  primaryCtaText: 'View Projects',
  secondaryCtaText: 'Contact Me',
  updatedAt: new Date().toISOString()
};

export const initialAbout: AboutContent = {
  summary: `I am an ambitious AI Engineer and Software Developer with a deep interest in Artificial Intelligence, Machine Learning, Computer Vision, and Full Stack Web Systems. My technical philosophy centers on continuous learning, clean software architecture, and creating practical AI tools that deliver real utility.

Whether building deep learning pipelines for smart health analytics or developing intelligent vision-language web platforms, I focus on performance, accessibility, and intuitive user experiences.`,
  focusAreas: [
    'Artificial Intelligence & Deep Learning',
    'Machine Learning & Neural Networks',
    'Computer Vision & Image Processing',
    'Full Stack Web Development (React / Node / Python)',
    'Algorithmic Problem Solving & System Architecture',
    'AI-Powered Digital Products'
  ],
  highlights: [
    'Hands-on expertise with PyTorch, TensorFlow, OpenCV, and modern web frameworks',
    'Focus on computer vision, intelligent generative applications, and predictive analytics',
    'Strong foundation in computer science fundamentals, data structures, and algorithms',
    'Active participant in tech hackathons and continuous AI model exploration'
  ],
  updatedAt: new Date().toISOString()
};

export const initialProfile: ProfileConfig = {
  photoUrl: '',
  altText: 'Pallavi R - AI Engineer & Software Developer',
  updatedAt: new Date().toISOString()
};

export const initialProjects: ProjectItem[] = [
  {
    id: 'skillsphere-ai',
    name: 'SkillSphere AI',
    shortDescription: 'AI-driven skill mapping and dynamic personal learning pathway optimization platform.',
    fullDescription: 'SkillSphere AI analyzes skill gaps, industry requirements, and user learning velocity to generate adaptive AI-curated roadmaps. Incorporates natural language evaluation and automated skill progression tracking.',
    category: 'AI / Machine Learning',
    technologies: ['Python', 'PyTorch', 'React', 'TypeScript', 'FastAPI', 'Tailwind CSS'],
    imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop',
    githubUrl: 'https://github.com/pallavirpallavir154-stack/SkillSphere-AI',
    liveDemoUrl: '',
    featured: true,
    status: 'published',
    myRole: 'Lead Developer & AI Architect',
    keyFeatures: [
      'Adaptive AI recommendation engine for skill trees',
      'Real-time gap analysis against tech job marketplace data',
      'Interactive visual skill graph & milestone progress dashboard',
      'Personalized learning resource aggregation'
    ],
    challenges: 'Designing a dynamic graph scoring model that balances prerequisites with user background without slow query overhead.',
    solution: 'Engineered a lightweight graph traversal algorithm with caching and asynchronous vector embedding lookups.',
    results: 'Accelerated personalized learning path generation with high precision recommendations.',
    displayOrder: 1,
    updatedAt: new Date().toISOString()
  },
  {
    id: 'stylenova-ai',
    name: 'StyleNova AI',
    shortDescription: 'Intelligent fashion and personal styling assistant powered by vision-language AI models.',
    fullDescription: 'StyleNova AI delivers personalized wardrobe analysis, outfit recommendations, and visual color palette matching using computer vision and multimodal neural networks.',
    category: 'Computer Vision',
    technologies: ['Python', 'OpenCV', 'TensorFlow', 'React', 'Tailwind CSS', 'REST API'],
    imageUrl: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?q=80&w=1200&auto=format&fit=crop',
    githubUrl: 'https://github.com/pallavirpallavir154-stack/StyleNova-AI',
    liveDemoUrl: '',
    featured: true,
    status: 'published',
    myRole: 'AI & Frontend Developer',
    keyFeatures: [
      'Automated apparel item classification and feature extraction',
      'Color harmonization and style aesthetics engine',
      'Interactive outfit canvas and virtual wardrobe catalog',
      'Weather and occasion-based outfit filtering'
    ],
    challenges: 'Handling lighting variations and fabric texture segmentation in user uploaded outfit imagery.',
    solution: 'Implemented image preprocessing with contrast normalization and fine-tuned segmentation models.',
    results: 'Achieved high accuracy visual attribute recognition across diverse clothing styles.',
    displayOrder: 2,
    updatedAt: new Date().toISOString()
  },
  {
    id: 'vibefusion-ai',
    name: 'VibeFusion AI',
    shortDescription: 'Generative AI music and atmospheric emotion synthesis application.',
    fullDescription: 'VibeFusion AI translates emotional moods, visual artwork, and textual prompts into dynamic ambient audio landscapes and synthesized soundscapes using audio generative algorithms.',
    category: 'Generative AI',
    technologies: ['Python', 'PyTorch', 'Web Audio API', 'React', 'TypeScript', 'Node.js'],
    imageUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=1200&auto=format&fit=crop',
    githubUrl: 'https://github.com/pallavirpallavir154-stack/VibeFusion-AI',
    liveDemoUrl: '',
    featured: true,
    status: 'published',
    myRole: 'Full Stack & AI Developer',
    keyFeatures: [
      'Multimodal sentiment-to-audio parameters mapping',
      'Interactive ambient sound layer mixer with live spectrum visualizer',
      'Custom preset saving and spatial audio parameter tuning',
      'Responsive audio wave animation engine'
    ],
    challenges: 'Low-latency real-time client-side audio rendering alongside canvas visualizer animations.',
    solution: 'Utilized Web Audio API nodes with optimized audio worker buffers for seamless playback.',
    results: 'Delivered immersive audio mood generation with zero audio buffer stuttering.',
    displayOrder: 3,
    updatedAt: new Date().toISOString()
  },
  {
    id: 'smart-health-monitoring-system',
    name: 'Smart Health Monitoring System',
    shortDescription: 'Real-time medical vitals tracker and predictive wellness monitor with anomaly detection.',
    fullDescription: 'An integrated healthcare telemetry platform that monitors patient vital metrics, analyzes trend anomalies with predictive machine learning algorithms, and triggers priority alert feeds for healthcare monitoring.',
    category: 'AI / Healthcare',
    technologies: ['Python', 'Scikit-Learn', 'IoT Telemetry', 'React', 'Express', 'Tailwind CSS'],
    imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1200&auto=format&fit=crop',
    githubUrl: 'https://github.com/pallavirpallavir154-stack/SMART-HEALTH-MONITORING-SYSTEM',
    liveDemoUrl: '',
    featured: true,
    status: 'published',
    myRole: 'Software Developer & ML Specialist',
    keyFeatures: [
      'Real-time vital sign telemetry aggregation (Heart Rate, SpO2, Temperature)',
      'Predictive anomaly detection model for cardiac arrhythmia indicators',
      'Emergency threshold alerts and health trend charts',
      'Clean healthcare telemetry control dashboard'
    ],
    challenges: 'Noise filtering in streaming sensor data to avoid false positive emergency alerts.',
    solution: 'Implemented Kalman filtering pre-processing combined with rolling-window classifier evaluation.',
    results: 'Significantly improved anomaly detection accuracy while maintaining real-time processing speeds.',
    displayOrder: 4,
    updatedAt: new Date().toISOString()
  }
];

export const initialCertifications: CertificationItem[] = [
  {
    id: 'cert-1',
    name: 'Machine Learning Specialization',
    issuingOrganization: 'DeepLearning.AI / Coursera',
    date: '2024',
    credentialId: 'DL-ML-2024-89',
    credentialUrl: 'https://coursera.org',
    description: 'Mastered supervised learning, neural networks, decision trees, reinforcement learning, and unsupervised learning algorithms.',
    imageUrl: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=800&auto=format&fit=crop',
    featured: true,
    status: 'published',
    updatedAt: new Date().toISOString()
  },
  {
    id: 'cert-2',
    name: 'Deep Learning & Neural Networks',
    issuingOrganization: 'Coursera / Stanford Online',
    date: '2024',
    credentialId: 'ST-DL-2024-11',
    credentialUrl: 'https://coursera.org',
    description: 'Comprehensive study of convolutional neural networks (CNNs), sequence models, hyperparameter tuning, and optimization techniques.',
    imageUrl: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=800&auto=format&fit=crop',
    featured: true,
    status: 'published',
    updatedAt: new Date().toISOString()
  }
];

export const initialCourses: CourseItem[] = [
  {
    id: 'course-1',
    name: 'Computer Vision & Pattern Recognition',
    provider: 'Udemy / Tech Academy',
    completionDate: '2024',
    duration: '40 Hours',
    skillsLearned: ['OpenCV', 'PyTorch', 'Object Detection', 'YOLO', 'Image Segmentation'],
    description: 'Practical course covering classical computer vision techniques through modern deep learning object detectors.',
    credentialUrl: '',
    status: 'published',
    updatedAt: new Date().toISOString()
  },
  {
    id: 'course-2',
    name: 'Full Stack Web Development with React & Node',
    provider: 'FreeCodeCamp / Online',
    completionDate: '2023',
    duration: '60 Hours',
    skillsLearned: ['React', 'Node.js', 'Express', 'TypeScript', 'REST APIs', 'Tailwind CSS'],
    description: 'Hands-on training building scalable responsive web applications and backend server architectures.',
    credentialUrl: '',
    status: 'published',
    updatedAt: new Date().toISOString()
  }
];

export const initialSkills: SkillItem[] = [
  // Programming Languages
  { id: 's1', name: 'Python', category: 'Programming Languages', proficiency: 92, featured: true, displayOrder: 1 },
  { id: 's2', name: 'TypeScript', category: 'Programming Languages', proficiency: 88, featured: true, displayOrder: 2 },
  { id: 's3', name: 'JavaScript (ES6+)', category: 'Programming Languages', proficiency: 90, featured: true, displayOrder: 3 },
  { id: 's4', name: 'C++', category: 'Programming Languages', proficiency: 78, featured: false, displayOrder: 4 },
  { id: 's5', name: 'SQL', category: 'Programming Languages', proficiency: 84, featured: false, displayOrder: 5 },

  // AI & ML
  { id: 's6', name: 'PyTorch', category: 'AI / Machine Learning', proficiency: 90, featured: true, displayOrder: 6 },
  { id: 's7', name: 'TensorFlow / Keras', category: 'AI / Machine Learning', proficiency: 85, featured: true, displayOrder: 7 },
  { id: 's8', name: 'Scikit-Learn', category: 'AI / Machine Learning', proficiency: 88, featured: false, displayOrder: 8 },
  { id: 's9', name: 'Natural Language Processing', category: 'AI / Machine Learning', proficiency: 82, featured: true, displayOrder: 9 },

  // Computer Vision
  { id: 's10', name: 'OpenCV', category: 'Computer Vision', proficiency: 88, featured: true, displayOrder: 10 },
  { id: 's11', name: 'Image Processing & Segmentation', category: 'Computer Vision', proficiency: 85, featured: false, displayOrder: 11 },
  { id: 's12', name: 'YOLO / Object Detection', category: 'Computer Vision', proficiency: 84, featured: true, displayOrder: 12 },

  // Frontend & Backend
  { id: 's13', name: 'React 18 / 19', category: 'Frontend', proficiency: 90, featured: true, displayOrder: 13 },
  { id: 's14', name: 'Tailwind CSS', category: 'Frontend', proficiency: 92, featured: true, displayOrder: 14 },
  { id: 's15', name: 'Node.js & Express', category: 'Backend', proficiency: 86, featured: true, displayOrder: 15 },
  { id: 's16', name: 'FastAPI / Flask', category: 'Backend', proficiency: 85, featured: false, displayOrder: 16 },

  // Tools & Cloud
  { id: 's17', name: 'Git & GitHub', category: 'Tools', proficiency: 90, featured: true, displayOrder: 17 },
  { id: 's18', name: 'Firebase (Auth / Firestore / Storage)', category: 'Cloud', proficiency: 88, featured: true, displayOrder: 18 },
  { id: 's19', name: 'Docker', category: 'Cloud', proficiency: 75, featured: false, displayOrder: 19 }
];

export const initialHackathons: HackathonItem[] = [
  {
    id: 'hack-1',
    name: 'Global Online AI Hackathon',
    platform: 'Devpost / Online',
    date: '2024',
    role: 'AI Developer & Full Stack Lead',
    description: 'Participated in a multi-day online hackathon building AI-driven solutions for automated content analysis and intelligent digital workflows.',
    technologies: ['Python', 'PyTorch', 'React', 'FastAPI'],
    projectUrl: 'https://github.com/pallavirpallavir154-stack',
    status: 'published',
    updatedAt: new Date().toISOString()
  },
  {
    id: 'hack-2',
    name: 'Computer Vision Challenge',
    platform: 'Kaggle / Online',
    date: '2024',
    role: 'ML Developer',
    description: 'Engaged in online image analytics challenges focusing on high-accuracy feature classification and model optimization.',
    technologies: ['PyTorch', 'OpenCV', 'Pandas'],
    projectUrl: 'https://github.com/pallavirpallavir154-stack',
    status: 'published',
    updatedAt: new Date().toISOString()
  }
];

export const initialAchievements: AchievementItem[] = [
  {
    id: 'ach-1',
    title: 'Top AI Project Showcase Recognition',
    shortDescription: 'Recognized for outstanding innovation and engineering quality in AI and Computer Vision application design.',
    detailedDescription: 'Presented SkillSphere AI and StyleNova AI at the college technology showcase, earning distinction for practical AI integration and responsive UX design.',
    date: '2024',
    organization: 'Department of CSE (AI & ML)',
    category: 'Academic Achievement',
    featured: true,
    displayOrder: 1,
    status: 'published',
    updatedAt: new Date().toISOString()
  },
  {
    id: 'ach-2',
    title: 'Academic Excellence in Artificial Intelligence',
    shortDescription: 'Maintained strong academic standing across machine learning, deep learning, and software engineering coursework.',
    detailedDescription: 'Consistent top academic performance in Data Structures, Computer Vision, Artificial Intelligence, and Database Systems.',
    date: '2023 - 2024',
    organization: 'VTU / Engineering College',
    category: 'Academic Achievement',
    featured: false,
    displayOrder: 2,
    status: 'published',
    updatedAt: new Date().toISOString()
  }
];

export const initialEducation: EducationItem[] = [
  {
    id: 'edu-1',
    institution: 'University / Technical Institute',
    degree: 'Bachelor of Technology (B.Tech) / Bachelor of Engineering',
    specialization: 'Computer Science & Engineering / AI & ML',
    startYear: '2021',
    endYear: '2025',
    grade: 'First Class with Distinction',
    description: 'Focused on Artificial Intelligence, Deep Learning, Algorithms, Database Systems, Software Engineering, and Computer Vision.',
    updatedAt: new Date().toISOString()
  }
];

export const initialExperience: ExperienceItem[] = []; // Intentionally empty per instructions

export const initialCurrentlyExploring: CurrentlyExploringContent = {
  text: 'Currently exploring startup ideas, AI-powered applications, modern web technologies, and innovative digital products.',
  tags: [
    'AI-Powered Applications',
    'Startup Innovations',
    'Multimodal Neural Networks',
    'Modern Web Tech (React/Vite)',
    'Computer Vision Automation'
  ],
  updatedAt: new Date().toISOString()
};

export const initialVideoConfig: VideoConfig = {
  mode: 'personalVideo',
  videoType: 'ai',
  personalVideoUrl: 'ai_story',
  posterImageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop',
  heading: 'My Story',
  title: 'Pallavi R — AI Engineer & Software Developer',
  description: 'An AI-generated professional introduction detailing my journey in B.Tech CSE (AI & ML), computer vision research, hackathons, and software development goals.',
  caption: 'Pallavi R • Personal Journey & Developer Story',
  status: 'published',
  updatedAt: new Date().toISOString()
};

export const initialSocialLinks: SocialLinks = {
  github: 'https://github.com/pallavirpallavir154-stack',
  linkedin: 'https://www.linkedin.com/in/pallavi-r-pallavi-r',
  instagram: 'https://www.instagram.com/pallavi59353/',
  instagramUsername: 'pallavi59353',
  email: 'pallavirpallavir154@gmail.com',
  phone: '7975287687',
  leetcode: 'https://leetcode.com',
  hackerrank: 'https://hackerrank.com',
  twitter: '',
  youtube: '',
  updatedAt: new Date().toISOString()
};

export const initialSEOConfig: SEOConfig = {
  metaTitle: 'Pallavi R | AI Engineer & Software Developer Portfolio',
  metaDescription: 'Personal portfolio of Pallavi R — AI Engineer, Software Developer, and Technology Enthusiast showcasing AI/ML projects, skills, certifications, and research.',
  ogImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop',
  keywords: ['Pallavi R', 'AI Engineer', 'Software Developer', 'Machine Learning', 'Computer Vision', 'Python', 'React', 'TypeScript', 'Portfolio']
};
