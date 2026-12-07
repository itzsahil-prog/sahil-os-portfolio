/**
 * Centralized Portfolio Data
 * Single source of truth for all portfolio information
 * Used by: AI Assistant, Website Components, Admin Panel
 */

export const portfolioData = {
  profile: {
    name: "Sahil Goyal",
    headline: "Live Online Coding Instructor | Python & C Programming | MERN Stack Developer",
    title: "Full-Stack Software Engineer | AI & Automation Developer",
    location: "Ambala, Haryana, India",
    about: `Computer Science engineering student passionate about empowering K-12 students through live online coding classes. Proficient in delivering engaging lessons in Python, JavaScript, and Scratch, guiding interactive projects, and step-by-step debugging to build core problem-solving skills. Completed 6 technical internships across full-stack development, frontend engineering, and data analytics during the first year of B.Tech at MMDU.`,
    connections: "500+",
    profileImageUrl: "https://github.com/itzsahil-prog.png",
    availability: "Open to Work",
    cgpa: 7.98,
  },

  contact: {
    email: "itzsahilg1@gmail.com",
    phone: "+91-8685088180",
    linkedin: "https://www.linkedin.com/in/sahilg-6099642bb",
    github: "https://github.com/itzsahil-prog",
    whatsapp: "https://wa.me/918685088180",
    resumeUrl: "/resume/Sahil_Goyal_Resume.pdf",
  },

  experience: [
    {
      role: "Web Developer Intern",
      company: "Vault-Tec Security",
      duration: "Aug 2025 - Sep 2025",
      description: "Built 2 security-focused web apps with role-based screens and input sanitization. Form submission errors fell by 50%, and the pages scored 92/100 on Google PageSpeed. Guided junior contributors in live interactive coding sessions, delivering programming fundamentals and simplifying complex technical concepts for learners.",
    },
    {
      role: "MERN Stack Developer Intern",
      company: "Zidio Development",
      duration: "Jul 2025 - Aug 2025",
      description: "Built 3 full-stack MERN apps with 12+ JWT-secured REST endpoints. API failures dropped by 40%, and indexing made MongoDB queries 35% faster. Explained technical architecture and API logic clearly to non-technical stakeholders, ensuring accessible, step-by-step technical communication.",
    },
    {
      role: "Web Developer Intern",
      company: "SkillCraft Technology",
      duration: "Jun 2025 - Jul 2025",
      description: "Delivered 5 interfaces that meet WCAG 2.1 (Lighthouse 94/100), connected 3 third-party REST APIs, and moved repeated code into ES6 modules, which cut duplication by 35%. Structured reusable module guidelines and curriculum implementation best practices to streamline codebase onboardings.",
    },
    {
      role: "Frontend Developer Intern",
      company: "CodeAlpha",
      duration: "May 2025 - Jun 2025",
      description: "Shipped 4 frontend projects, all on time. Event-driven JavaScript components cut data-entry steps by 60% and raised mobile session time by 28%.",
    },
    {
      role: "Data Analyst Intern",
      company: "VST Infra & Steel Pvt. Ltd.",
      duration: "May 2025 - Jun 2025",
      description: "Analysed 15,000+ rows in Python (Pandas) and Excel and found savings of ₹2L a year. Built 4 Power BI dashboards that brought reporting down from 3 hours to 20 minutes.",
    },
    {
      role: "Business Development Intern",
      company: "VST Infra & Steel Pvt. Ltd.",
      duration: "Jan 2026 - Feb 2026",
      description: "Wrote the market analysis across 3 verticals for the Q1 2026 strategy and worked with 10+ clients, which contributed to a 15% improvement in retention quarter on quarter.",
    },
  ],

  education: [
    {
      degree: "Bachelor of Technology — Computer Science & Engineering",
      institution: "Maharishi Markandeshwar (Deemed to be) University, Haryana",
      duration: "Aug 2024 - May 2028",
      cgpa: 7.98,
    },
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
    { title: "Languages", skills: "JavaScript, TypeScript, Python, C, SQL, HTML, CSS" },
    { title: "Frontend", skills: "React.js, Next.js, Tailwind CSS, Bootstrap, Motion/Framer Motion, Responsive Web Design" },
    { title: "Backend", skills: "Node.js, Express.js, RESTful APIs, JWT Authentication, Middleware Design" },
    { title: "Databases", skills: "MongoDB, Firebase, MySQL" },
    { title: "Cloud & DevOps", skills: "Git, GitHub, Vercel, AWS, CI/CD Workflows" },
    { title: "Data & Analytics", skills: "Pandas, NumPy, Power BI, Microsoft Excel, Data Visualization" },
    { title: "Concepts", skills: "Data Structures, Algorithms, OOP, Debugging & Problem-Solving, Live Online Instruction" },
  ],

  projects: [
    {
      name: "SAHIL OS - Cyberpunk Portfolio",
      tech: "React 19, TypeScript, Tailwind CSS, Framer Motion, Firebase, Zustand",
      link: "https://github.com/itzsahil-prog/sahil-os-portfolio",
      desc: "An interactive desktop OS portfolio with cyberpunk aesthetics. Features 24+ functional apps, real-time Firebase integration, window management, command palette, and advanced animations. Built with React 19 and modern web technologies.",
      featured: true,
    },
    {
      name: "Amoura - Relationship-Tech Platform",
      tech: "React.js, Node.js, MongoDB, WebSocket, JWT",
      link: "https://github.com/itzsahil-prog",
      desc: "Full-stack social platform with JWT auth, real-time WebSocket messaging and a MongoDB social-graph schema, aiming for sub-500 ms at 1,000 concurrent users. Currently in active development.",
      featured: true,
    },
    {
      name: "TerrorShield - Security Intelligence System",
      tech: "Node.js, Python, NLP, React.js",
      link: "https://github.com/itzsahil-prog",
      desc: "Threat intelligence pipeline that ingests real-time OSINT feeds, flags anomalies with NLP, and shows alerts on a live React.js dashboard. Currently in progress.",
      featured: true,
    },
    {
      name: "Mediconnect - Symptom Recognition System",
      tech: "React.js, Node.js, Decision-Tree Algorithm",
      link: "https://github.com/itzsahil-prog",
      desc: "Rule-based symptom engine that maps 100+ patterns to health recommendations (87% accuracy). The step-by-step React flow cut time to recommendation by 65% across 500+ test users.",
      featured: false,
    },
    {
      name: "PromptCoder",
      tech: "Python, LLM APIs",
      link: "https://github.com/itzsahil-prog",
      desc: "Turns plain-English task descriptions into runnable Python scripts with inline comments, using LLM APIs. Automated code generation tool for rapid prototyping.",
      featured: false,
    },
    {
      name: "Stockagent",
      tech: "Python, AI Agents, LLM",
      link: "https://github.com/itzsahil-prog",
      desc: "AI agent that pulls live market data, mixes rule-based checks with LLM reasoning, and writes buy/sell signals along with the reasoning behind each one.",
      featured: false,
    },
  ],

  stats: {
    totalProjects: 6,
    totalInternships: 6,
    totalCertifications: 13,
    totalSkills: 44,
    yearsOfExperience: 2,
  },

  tags: [
    "Full Stack Developer",
    "React",
    "TypeScript",
    "Python",
    "Node.js",
    "MERN Stack",
    "AI Integration",
    "Live Coding Instructor",
  ],
};

// Helper functions to get specific data
export const getFeaturedProjects = () => 
  portfolioData.projects.filter(p => p.featured);

export const getAllSkills = () => 
  portfolioData.skills.flatMap(category => 
    category.skills.split(', ').map(skill => skill.trim())
  );

export const getRecentExperience = (count = 3) => 
  portfolioData.experience.slice(0, count);

export const getTotalYearsOfExperience = () => {
  // Calculate based on first internship date
  const firstInternship = new Date('2025-05-01');
  const now = new Date();
  return Math.floor((now.getTime() - firstInternship.getTime()) / (1000 * 60 * 60 * 24 * 365 * 1000));
};
