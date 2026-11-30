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
        headline: "Full-Stack Developer | MERN Developer | AI Application Developer",
        location: "Haryana, India",
        about: "Passionate software engineer specializing in MERN stack development and AI-powered applications. Currently pursuing B.Tech in Computer Science and Engineering at MMDU Haryana. I build scalable web applications with modern technologies, focusing on creating immersive user experiences with clean, maintainable code. Founder of VeloxCode Agency.",
        connections: "500+",
        profileImageUrl: "https://github.com/itzsahil-prog.png"
      },
      experience: [
        // TODO: Add your actual work experience here
        // If you have internships or jobs, replace these placeholders
        // If you're a student with no experience, we'll showcase projects instead
        { 
          role: "Founder & Lead Developer", 
          company: "VeloxCode Agency", 
          duration: "2023 - Present", 
          description: "Founded and leading a development agency focused on creating modern web applications for clients. Specializing in MERN stack development and AI-powered solutions." 
        },
        // Add more experiences as needed
      ],
      education: [
        { 
          degree: "B.Tech in Computer Science and Engineering", 
          institution: "Maharishi Markandeshwar (Deemed to be University) - MMDU", 
          duration: "20XX - 20XX" // TODO: Add your actual years (e.g., "2021 - 2025")
        }
      ],
      // TODO: Add your actual certifications here
      // If you don't have any certifications yet, we'll leave this empty or add "In Progress" items
      certifications: [
        // Example format:
        // { name: "Certificate Name", issuer: "Issuer", date: "2024", credentialUrl: "https://verify-link.com" },
      ],
      skills: [
        { title: "Programming Languages", skills: "JavaScript, TypeScript, Python" },
        { title: "Frontend Development", skills: "React, HTML5, CSS3, Tailwind CSS, Framer Motion, Zustand" },
        { title: "Backend Development", skills: "Node.js, Express.js, FastAPI, RESTful APIs" },
        { title: "Databases", skills: "MongoDB, Firebase Firestore, PostgreSQL" },
        { title: "AI & Automation", skills: "OpenAI API, Google Gemini API, Prompt Engineering" },
        { title: "Tools & Platforms", skills: "Git & GitHub, VS Code, Postman, Vercel, Firebase" },
        { title: "Data Analytics", skills: "Power BI, Data Visualization" },
        // TODO: Only keep skills you actually use - remove any you haven't worked with
      ],
      contact: {
        email: "itzsahilg1@gmail.com",
        linkedin: "https://www.linkedin.com/in/sahil-g-6099642bb",
        github: "https://github.com/itzsahil-prog",
        resumeUrl: "/resume/Sahil_Goyal_Resume.pdf", // TODO: Add your actual resume PDF to public/resume/
        phone: "8685088180",
        whatsapp: "https://wa.me/918685088180" // Updated to standard WhatsApp format
      },
      // TODO: Add your actual projects here - especially Khetopedia, RemoteX, and NodeDR
      projects: [
        { 
          name: "SAHIL OS - Cyberpunk Portfolio", 
          tech: "React, TypeScript, Tailwind CSS, Framer Motion, Firebase, Zustand", 
          link: "https://github.com/itzsahil-prog/sahil-os-portfolio", 
          desc: "An interactive desktop OS portfolio with cyberpunk aesthetics. Features 60+ components, real-time Firebase integration, window management, and advanced animations. Built with React 19 and modern web technologies." 
        },
        { 
          name: "Khetopedia", 
          tech: "MERN Stack", // TODO: Add actual tech stack
          link: "#", // TODO: Add GitHub/live URL
          desc: "TODO: Add description - What is Khetopedia? What problem does it solve?" 
        },
        { 
          name: "RemoteX", 
          tech: "TODO", // TODO: Add actual tech stack
          link: "#", // TODO: Add GitHub/live URL
          desc: "TODO: Add description - What is RemoteX? What functionality does it provide?" 
        },
        { 
          name: "NodeDR Restaurant OS", 
          tech: "Node.js, Express, MongoDB", // TODO: Verify tech stack
          link: "#", // TODO: Add GitHub/live URL
          desc: "TODO: Add description - Restaurant management system? POS? What features does it have?" 
        },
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
