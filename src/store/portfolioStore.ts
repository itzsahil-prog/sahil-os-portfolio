import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Project {
  name: string;
  tech: string;
  link: string;
  desc: string;
}

export interface Experience {
  role: string;
  company: string;
  duration: string;
  description: string;
}

export interface Education {
  degree: string;
  institution: string;
  duration: string;
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
}

export interface SkillCategory {
  title: string;
  skills: string;
}

export interface ContactInfo {
  email: string;
  linkedin: string;
  github: string;
  resumeUrl: string;
  phone: string;
  whatsapp: string;
}

export interface ProfileData {
  name: string;
  headline: string;
  location: string;
  about: string;
  connections: string;
  profileImageUrl: string;
}

export interface CustomApp {
  id: string;
  title: string;
  iconUrl: string;
  url: string;
}

export interface SystemAppConfig {
  id: string;
  title: string;
  enabled: boolean;
  iconEmoji?: string;
  iconUrl?: string;
  order?: number;
}

export interface StreamAppConfig {
  heroTitle: string;
  heroDescription: string;
  heroBackgroundUrl: string;
  heroLink: string;
}

interface PortfolioState {
  profile: ProfileData;
  experience: Experience[];
  education: Education[];
  certifications: Certification[];
  skills: SkillCategory[];
  contact: ContactInfo;
  projects: Project[];
  customApps: CustomApp[];
  systemAppsConfig: Record<string, SystemAppConfig>;
  streamAppConfig: StreamAppConfig;
  
  // Custom backgrounds requested by user
  lockScreenImage: string;
  aboutMeBackgroundImage: string;
  
  // Wallpaper settings
  wallpapers: string[];
  currentWallpaperIndex: number;
  autoChangeWallpaper: boolean;
  wallpaperIntervalMinutes: number;

  setProfile: (profile: ProfileData) => void;
  setExperience: (experience: Experience[]) => void;
  setEducation: (education: Education[]) => void;
  setCertifications: (certifications: Certification[]) => void;
  setSkills: (skills: SkillCategory[]) => void;
  setContact: (contact: ContactInfo) => void;
  setProjects: (projects: Project[]) => void;
  setCustomApps: (apps: CustomApp[]) => void;
  setSystemAppsConfig: (config: Record<string, SystemAppConfig>) => void;
  setStreamAppConfig: (config: StreamAppConfig) => void;
  
  setLockScreenImage: (url: string) => void;
  setAboutMeBackgroundImage: (url: string) => void;
  
  setWallpapers: (wallpapers: string[]) => void;
  setCurrentWallpaperIndex: (index: number) => void;
  setAutoChangeWallpaper: (auto: boolean) => void;
  setWallpaperIntervalMinutes: (minutes: number) => void;
}

const DEFAULT_WALLPAPERS = [
  'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1511447333015-45b65e60f6d5?q=80&w=2000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=2094&auto=format&fit=crop'
];

export const usePortfolioStore = create<PortfolioState>()(
  persist(
    (set) => ({
      profile: {
        name: "Sahil Goyal",
        headline: "Full-Stack Developer | React & Node.js Enthusiast",
        location: "India",
        about: "Passionate software engineer with a strong focus on building scalable web applications. Experienced in modern frontend frameworks and robust backend architectures. I love creating immersive and interactive user experiences.",
        connections: "500+",
        profileImageUrl: "https://github.com/itzsahil-prog.png"
      },
      experience: [
        { role: "Senior Frontend Developer", company: "Tech Corp", duration: "2022 - Present", description: "Architected and developed scalable web applications using React and Node.js." },
        { role: "Full Stack Engineer", company: "Startup Inc", duration: "2020 - 2022", description: "Improved application performance by 40% through code optimization and lazy loading." }
      ],
      education: [
        { degree: "Bachelor of Science in Computer Science", institution: "University of Technology", duration: "2017 - 2021" }
      ],
      certifications: [
        { name: "Google Cloud Certified Associate Cloud Engineer", issuer: "Google Cloud", date: "2024", credentialUrl: "https://cloud.google.com" },
        { name: "Meta Front-End Developer Professional Certificate", issuer: "Meta / Coursera", date: "2023", credentialUrl: "https://coursera.org" },
        { name: "Advanced React & Redux", issuer: "Udemy", date: "2022", credentialUrl: "https://udemy.com" }
      ],
      skills: [
        { title: "Frontend", skills: "React, Next.js, TypeScript, Tailwind CSS, Framer Motion, Redux, Zustand" },
        { title: "Backend", skills: "Node.js, Express, Python, MongoDB, PostgreSQL, Firebase" },
        { title: "Tools & DevOps", skills: "Git, Docker, AWS, Vercel, CI/CD, Jest" },
        { title: "Design", skills: "Figma, UI/UX Principles, Wireframing, Prototyping" }
      ],
      contact: {
        email: "itzsahilg1@gmail.com",
        linkedin: "https://linkedin.com/in/sahil-goyal-6099642bb",
        github: "https://github.com/itzsahil-prog",
        resumeUrl: "#",
        phone: "8685088180",
        whatsapp: "https://wa.me/qr/OSIMOJGG2WROE1"
      },
      projects: [
        { name: "Desktop OS Portfolio", tech: "React, Tailwind, Zustand", link: "sahil.dev", desc: "A highly interactive portfolio website simulating a Desktop OS." },
        { name: "AI Code Assistant", tech: "Next.js, OpenAI API", link: "github.com/itzsahil-prog", desc: "An intelligent code completion tool powered by LLMs." },
        { name: "E-Commerce Platform", tech: "MERN Stack, Redux", link: "github.com/itzsahil-prog/shop", desc: "Full-stack e-commerce solution with payment integration." },
        { name: "Real-time Chat App", tech: "Socket.io, React, Node", link: "github.com/itzsahil-prog/chat", desc: "Scalable real-time messaging application." }
      ],
      customApps: [],
      systemAppsConfig: {
        about: { id: 'about', title: 'About Me', enabled: true, order: 1 },
        linkedin: { id: 'linkedin', title: 'LinkedIn', enabled: true, order: 2 },
        github: { id: 'github', title: 'GitHub', enabled: true, order: 3 },
        whatsapp: { id: 'whatsapp', title: 'WhatsApp', enabled: true, order: 4 },
        stream: { id: 'stream', title: 'Stream App', enabled: true, order: 5 },
        search: { id: 'search', title: 'Search', enabled: true, order: 6 },
        terminal: { id: 'terminal', title: 'Terminal', enabled: true, order: 7 },
        excerts: { id: 'excerts', title: 'Credentials', enabled: true, order: 8 },
        resume: { id: 'resume', title: 'Resume', enabled: true, order: 9 },
        contact: { id: 'contact', title: 'Contact', enabled: true, order: 10 },
        browser: { id: 'browser', title: 'Browser', enabled: true, order: 11 },
        calculator: { id: 'calculator', title: 'Calculator', enabled: true, order: 12 },
        feedback: { id: 'feedback', title: 'Feedback', enabled: true, order: 13 },
        clock: { id: 'clock', title: 'Clock', enabled: true, order: 14 },
        calendar: { id: 'calendar', title: 'Calendar', enabled: true, order: 15 },
        settings: { id: 'settings', title: 'Settings', enabled: true, order: 16 },
      },
      streamAppConfig: {
        heroTitle: "Sahil's Portfolio OS",
        heroDescription: "Experience a unique desktop-like portfolio built with React, Tailwind, and Framer Motion. Explore projects, skills, and more in an interactive environment.",
        heroBackgroundUrl: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop",
        heroLink: "https://github.com/itzsahil-prog"
      },
      
      lockScreenImage: "https://images.unsplash.com/photo-1511447333015-45b65e60f6d5?q=80&w=2000&auto=format&fit=crop",
      aboutMeBackgroundImage: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop",
      
      wallpapers: DEFAULT_WALLPAPERS,
      currentWallpaperIndex: 0,
      autoChangeWallpaper: true,
      wallpaperIntervalMinutes: 1, // Change every 1 minute by default for demo purposes
 
      setProfile: (profile) => set({ profile }),
      setExperience: (experience) => set({ experience }),
      setEducation: (education) => set({ education }),
      setCertifications: (certifications) => set({ certifications }),
      setSkills: (skills) => set({ skills }),
      setContact: (contact) => set({ contact }),
      setProjects: (projects) => set({ projects }),
      setCustomApps: (customApps) => set({ customApps }),
      setSystemAppsConfig: (systemAppsConfig) => set({ systemAppsConfig }),
      setStreamAppConfig: (streamAppConfig) => set({ streamAppConfig }),
      
      setLockScreenImage: (lockScreenImage) => set({ lockScreenImage }),
      setAboutMeBackgroundImage: (aboutMeBackgroundImage) => set({ aboutMeBackgroundImage }),
      
      setWallpapers: (wallpapers) => set({ wallpapers }),
      setCurrentWallpaperIndex: (currentWallpaperIndex) => set({ currentWallpaperIndex }),
      setAutoChangeWallpaper: (autoChangeWallpaper) => set({ autoChangeWallpaper }),
      setWallpaperIntervalMinutes: (wallpaperIntervalMinutes) => set({ wallpaperIntervalMinutes }),
    }),
    {
      name: 'sahil-portfolio-storage',
    }
  )
);
