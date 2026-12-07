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
        headline: "Live Online Coding Instructor | Python & C Programming | MERN Stack Developer",
        location: "Haryana, India",
        about: "Computer Science engineering student passionate about empowering K-12 students through live online coding classes. Proficient in delivering engaging lessons in Python, JavaScript, and Scratch, guiding interactive projects, and step-by-step debugging to build core problem-solving skills. Completed 6 technical internships across full-stack development, frontend engineering, and data analytics during the first year of B.Tech at MMDU.",
        connections: "500+",
        profileImageUrl: "https://github.com/itzsahil-prog.png"
      },
      experience: [
        { 
          role: "Web Developer Intern", 
          company: "Vault-Tec Security", 
          duration: "Aug 2025 - Sep 2025",
          description: "Built 2 security-focused web apps with role-based screens and input sanitization. Form submission errors fell by 50%, and the pages scored 92/100 on Google PageSpeed. Guided junior contributors in live interactive coding sessions, delivering programming fundamentals and simplifying complex technical concepts for learners."
        },
        { 
          role: "MERN Stack Developer Intern", 
          company: "Zidio Development", 
          duration: "Jul 2025 - Aug 2025",
          description: "Built 3 full-stack MERN apps with 12+ JWT-secured REST endpoints. API failures dropped by 40%, and indexing made MongoDB queries 35% faster. Explained technical architecture and API logic clearly to non-technical stakeholders, ensuring accessible, step-by-step technical communication."
        },
        { 
          role: "Web Developer Intern", 
          company: "SkillCraft Technology", 
          duration: "Jun 2025 - Jul 2025",
          description: "Delivered 5 interfaces that meet WCAG 2.1 (Lighthouse 94/100), connected 3 third-party REST APIs, and moved repeated code into ES6 modules, which cut duplication by 35%. Structured reusable module guidelines and curriculum implementation best practices to streamline codebase onboardings."
        },
        { 
          role: "Frontend Developer Intern", 
          company: "CodeAlpha", 
          duration: "May 2025 - Jun 2025",
          description: "Shipped 4 frontend projects, all on time. Event-driven JavaScript components cut data-entry steps by 60% and raised mobile session time by 28%."
        },
        { 
          role: "Data Analyst Intern", 
          company: "VST Infra & Steel Pvt. Ltd.", 
          duration: "May 2025 - Jun 2025",
          description: "Analysed 15,000+ rows in Python (Pandas) and Excel and found savings of ₹2L a year. Built 4 Power BI dashboards that brought reporting down from 3 hours to 20 minutes."
        },
        { 
          role: "Business Development Intern", 
          company: "VST Infra & Steel Pvt. Ltd.", 
          duration: "Jan 2026 - Feb 2026",
          description: "Wrote the market analysis across 3 verticals for the Q1 2026 strategy and worked with 10+ clients, which contributed to a 15% improvement in retention quarter on quarter."
        },
      ],
      education: [
        { 
          degree: "Bachelor of Technology — Computer Science & Engineering", 
          institution: "Maharishi Markandeshwar (Deemed to be) University, Haryana", 
          duration: "Aug 2024 - May 2028"
        }
      ],
      certifications: [
        { name: "Graph Theory Programming Camp", issuer: "AlgoUniversity", date: "Jan 2026" },
        { name: "Elite Coders Winter of Code", issuer: "United Latino Students Association", date: "Mar 2026" },
        { name: "Critical Thinking in the AI Era", issuer: "HP LIFE", date: "Feb 2026" },
        { name: "Professional Diploma in Agile and Project Management", issuer: "Udemy", date: "Jan 2026" },
        { name: "Microsoft Cybersecurity Architect SC-100 Cert Prep", issuer: "Microsoft Press / LinkedIn", date: "Mar 2026" },
        { name: "Data Visualization for Data Analysts and Analytics", issuer: "LinkedIn", date: "Mar 2026" },
        { name: "Artificial Intelligence and Business Strategy", issuer: "LinkedIn", date: "Mar 2026" },
        { name: "Generative AI for Business Leaders", issuer: "LinkedIn", date: "Feb 2026" },
        { name: "AI for Sustainability Hackathon 2026", issuer: "Canadian University Dubai", date: "Feb 2026" },
        { name: "Getting Started with Microsoft Excel", issuer: "Coursera", date: "Jan 2026" },
        { name: "Tata Group — GenAI Powered Data Analytics Job Simulation", issuer: "Forage", date: "2025" },
        { name: "AI Tools Workshop", issuer: "Be10x", date: "2025" },
        { name: "Databases, Bootstrap & jQuery in Web Design", issuer: "Online Course", date: "2025" },
      ],
      skills: [
        { title: "Languages", skills: "Python, C, JavaScript (ES6+), SQL, Scratch (Block-based)" },
        { title: "Frontend", skills: "React.js, Next.js, HTML5, CSS3, Bootstrap, jQuery, Responsive Web Design" },
        { title: "Backend", skills: "Node.js, Express.js, RESTful APIs, JWT Authentication, Middleware Design" },
        { title: "Databases", skills: "MongoDB, Firebase, MySQL" },
        { title: "Cloud & DevOps", skills: "Git, GitHub, Vercel, AWS, CI/CD Workflows" },
        { title: "Data & Analytics", skills: "Pandas, NumPy, Power BI, Microsoft Excel, Data Visualization" },
        { title: "Concepts", skills: "Data Structures, Algorithms, OOP, Debugging & Problem-Solving, Live Online Instruction" },
      ],
      contact: {
        email: "itzsahilg1@gmail.com",
        linkedin: "https://www.linkedin.com/in/sahilg-6099642bb",
        github: "https://github.com/itzsahil-prog",
        resumeUrl: "/resume/Sahil_Goyal_Resume.pdf",
        phone: "+91-8685088180",
        whatsapp: "https://wa.me/918685088180"
      },
      projects: [
        { 
          name: "SAHIL OS - Cyberpunk Portfolio", 
          tech: "React 19, TypeScript, Tailwind CSS, Framer Motion, Firebase, Zustand", 
          link: "https://github.com/itzsahil-prog/sahil-os-portfolio", 
          desc: "An interactive desktop OS portfolio with cyberpunk aesthetics. Features 60+ components, real-time Firebase integration, window management, command palette, and advanced animations. Built with React 19 and modern web technologies." 
        },
        { 
          name: "Amoura - Relationship-Tech Platform", 
          tech: "React.js, Node.js, MongoDB, WebSocket, JWT", 
          link: "https://github.com/itzsahil-prog", 
          desc: "Full-stack social platform with JWT auth, real-time WebSocket messaging and a MongoDB social-graph schema, aiming for sub-500 ms at 1,000 concurrent users. Currently in active development." 
        },
        { 
          name: "TerrorShield - Security Intelligence System", 
          tech: "Node.js, Python, NLP, React.js", 
          link: "https://github.com/itzsahil-prog", 
          desc: "Threat intelligence pipeline that ingests real-time OSINT feeds, flags anomalies with NLP, and shows alerts on a live React.js dashboard. Currently in progress." 
        },
        { 
          name: "Mediconnect - Symptom Recognition System", 
          tech: "React.js, Node.js, Decision-Tree Algorithm", 
          link: "https://github.com/itzsahil-prog", 
          desc: "Rule-based symptom engine that maps 100+ patterns to health recommendations (87% accuracy). The step-by-step React flow cut time to recommendation by 65% across 500+ test users." 
        },
        { 
          name: "PromptCoder", 
          tech: "Python, LLM APIs", 
          link: "https://github.com/itzsahil-prog", 
          desc: "Turns plain-English task descriptions into runnable Python scripts with inline comments, using LLM APIs. Automated code generation tool for rapid prototyping." 
        },
        { 
          name: "Stockagent", 
          tech: "Python, AI Agents, LLM", 
          link: "https://github.com/itzsahil-prog", 
          desc: "AI agent that pulls live market data, mixes rule-based checks with LLM reasoning, and writes buy/sell signals along with the reasoning behind each one." 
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
