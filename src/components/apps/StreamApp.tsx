import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Info, Plus, ThumbsUp, X, Github, ExternalLink, Home } from 'lucide-react';
import { usePortfolioStore } from '../../store/portfolioStore';
import { useOSStore } from '../../store/osStore';

export function StreamApp() {
  const { projects, skills, streamAppConfig } = usePortfolioStore();
  const { minimizeWindow, windows } = useOSStore();
  const [selectedProject, setSelectedProject] = useState<any | null>(null);

  const streamWindow = windows.find(w => w.appId === 'stream');

  // Map store projects to StreamApp format
  const streamProjects = projects.map((repo, i) => ({
    id: i,
    title: repo.name,
    category: 'Project',
    match: `${90 + (i % 10)}% Match`,
    year: new Date().getFullYear().toString(),
    age: 'All',
    seasons: '1 Season',
    desc: repo.desc,
    tech: repo.tech.split(',').map(t => t.trim()),
    github: repo.link.includes('github.com') ? (repo.link.startsWith('http') ? repo.link : `https://${repo.link}`) : '#',
    demo: repo.link.includes('github.com') ? '#' : (repo.link.startsWith('http') ? repo.link : `https://${repo.link}`),
    image: `https://picsum.photos/seed/${repo.name.replace(/\s+/g, '')}/800/450`,
  }));

  // Map skills to a similar format for a "Skills" row
  const streamSkills = skills.map((skill, i) => ({
    id: `skill-${i}`,
    title: skill.title,
    category: 'Skill',
    match: '100% Match',
    year: new Date().getFullYear().toString(),
    age: 'All',
    seasons: 'Mastered',
    desc: `Proficient in ${skill.skills}.`,
    tech: skill.skills.split(',').map(t => t.trim()),
    github: '#',
    demo: '#',
    image: `https://picsum.photos/seed/${skill.title.replace(/\s+/g, '')}/800/450`,
  }));

  const config = streamAppConfig || {
    heroTitle: "Sahil's Portfolio OS",
    heroDescription: "Experience a unique desktop-like portfolio built with React, Tailwind, and Framer Motion. Explore projects, skills, and more in an interactive environment.",
    heroBackgroundUrl: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop",
    heroLink: "https://github.com/itzsahil-prog"
  };

  return (
    <div className="h-full w-full bg-[#141414] text-white overflow-y-auto relative">
      {/* Navbar */}
      <div className="sticky top-0 z-50 bg-gradient-to-b from-black/80 to-transparent px-8 py-4 flex items-center gap-8">
        <h1 className="text-red-600 text-2xl font-bold tracking-tighter">SAHILFLIX</h1>
        <div className="flex gap-4 text-sm font-medium text-gray-300">
          <span className="text-white cursor-pointer flex items-center gap-1 hover:text-gray-300 transition-colors" onClick={() => streamWindow && minimizeWindow(streamWindow.id)}>
            <Home className="w-4 h-4" /> Home
          </span>
          <span className="hover:text-gray-400 cursor-pointer transition-colors">Projects</span>
          <span className="hover:text-gray-400 cursor-pointer transition-colors">Skills</span>
          <span className="hover:text-gray-400 cursor-pointer transition-colors">My List</span>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Hero Section */}
        <div className="relative h-[60vh] w-full mb-12">
          <div className="absolute inset-0">
            <img src={config.heroBackgroundUrl} alt="Hero" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#141414] via-[#141414]/60 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent" />
          </div>
          
          <div className="absolute bottom-[10%] md:bottom-[20%] left-4 md:left-8 max-w-xl">
            <h2 className="text-4xl md:text-6xl font-bold mb-4 capitalize">{config.heroTitle}</h2>
            <p className="text-sm md:text-lg text-gray-300 mb-6 line-clamp-3">{config.heroDescription}</p>
            <div className="flex gap-4">
              <a 
                href={config.heroLink} target="_blank" rel="noreferrer"
                className="flex items-center gap-2 bg-white text-black px-6 py-2 rounded font-bold hover:bg-white/80 transition-colors"
              >
                <Play className="w-5 h-5 fill-current" /> Play Demo
              </a>
              <button 
                onClick={() => {
                  if (streamProjects.length > 0) setSelectedProject(streamProjects[0]);
                }}
                className="flex items-center gap-2 bg-gray-500/50 text-white px-6 py-2 rounded font-bold hover:bg-gray-500/70 transition-colors"
              >
                <Info className="w-5 h-5" /> More Info
              </button>
            </div>
          </div>
        </div>

        {/* Rows */}
        <div className="px-4 md:px-8 pb-8">
          <h3 className="text-xl font-medium mb-4">My Projects</h3>
          <div className="flex gap-4 overflow-x-auto pb-8 scrollbar-hide snap-x">
            {streamProjects.map((project) => (
              <motion.div
                key={project.id}
                whileHover={{ scale: 1.08, zIndex: 40, y: -4 }}
                transition={{ duration: 0.2 }}
                className="relative min-w-[300px] h-[170px] rounded-md overflow-hidden cursor-pointer snap-center group shadow-lg hover:shadow-[0_10px_40px_rgba(229,9,20,0.3)] ring-1 ring-white/5 hover:ring-white/20"
                onClick={() => setSelectedProject(project)}
              >
                <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Play className="w-12 h-12 text-white/80 transform scale-75 group-hover:scale-100 transition-transform duration-300" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black via-black/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h4 className="font-bold capitalize text-lg">{project.title}</h4>
                  <div className="flex items-center gap-2 text-xs mt-1 text-gray-300">
                    <span className="text-green-500 font-medium">{project.match}</span>
                    <span className="border border-gray-500 px-1 rounded-sm">{project.age}</span>
                    <span>{project.seasons}</span>
                  </div>
                  <div className="flex items-center gap-3 mt-2">
                    {project.github !== '#' && (
                      <a href={project.github} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="flex items-center gap-1 text-white/70 hover:text-white transition-colors text-xs">
                        <Github className="w-3.5 h-3.5" /> Code
                      </a>
                    )}
                    {project.demo !== '#' && (
                      <a href={project.demo} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="flex items-center gap-1 text-white/70 hover:text-white transition-colors text-xs">
                        <ExternalLink className="w-3.5 h-3.5" /> Demo
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="px-4 md:px-8 pb-20">
          <h3 className="text-xl font-medium mb-4">My Skills</h3>
          <div className="flex gap-4 overflow-x-auto pb-8 scrollbar-hide snap-x">
            {streamSkills.map((skill) => (
              <motion.div
                key={skill.id}
                whileHover={{ scale: 1.08, zIndex: 40, y: -4 }}
                transition={{ duration: 0.2 }}
                className="relative min-w-[300px] h-[170px] rounded-md overflow-hidden cursor-pointer snap-center group shadow-lg hover:shadow-[0_10px_40px_rgba(229,9,20,0.3)] ring-1 ring-white/5 hover:ring-white/20"
                onClick={() => setSelectedProject(skill)}
              >
                <img src={skill.image} alt={skill.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Play className="w-12 h-12 text-white/80 transform scale-75 group-hover:scale-100 transition-transform duration-300" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black via-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h4 className="font-bold capitalize text-lg">{skill.title}</h4>
                  <div className="flex items-center gap-2 text-xs mt-1">
                    <span className="text-green-500 font-medium">{skill.match}</span>
                    <span className="border border-gray-500 px-1 rounded-sm">{skill.age}</span>
                    <span>{skill.seasons}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              onClick={() => setSelectedProject(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-4xl bg-[#181818] rounded-xl overflow-hidden shadow-2xl z-10"
            >
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 w-8 h-8 bg-[#181818] rounded-full flex items-center justify-center z-20 hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative h-[250px] md:h-[450px] w-full">
                <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-[#181818]/40 to-transparent" />
                
                <div className="absolute bottom-6 md:bottom-10 left-6 md:left-10 right-6">
                  <h2 className="text-3xl md:text-5xl font-bold mb-6 capitalize drop-shadow-lg">{selectedProject.title}</h2>
                  <div className="flex flex-wrap gap-3">
                    {selectedProject.demo !== '#' && (
                      <a href={selectedProject.demo} target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-white text-black px-6 py-2.5 rounded font-bold hover:bg-white/80 transition-colors">
                        <Play className="w-5 h-5 fill-current" /> Play Demo
                      </a>
                    )}
                    {selectedProject.github !== '#' && (
                      <a href={selectedProject.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-[#2b2b2b] text-white px-6 py-2.5 rounded font-bold hover:bg-[#2b2b2b]/80 transition-colors">
                        <Github className="w-5 h-5" /> Source Code
                      </a>
                    )}
                    <button className="w-11 h-11 border-2 border-gray-400 rounded-full flex items-center justify-center hover:border-white transition-colors bg-black/20 backdrop-blur-sm">
                      <Plus className="w-5 h-5" />
                    </button>
                    <button className="w-11 h-11 border-2 border-gray-400 rounded-full flex items-center justify-center hover:border-white transition-colors bg-black/20 backdrop-blur-sm">
                      <ThumbsUp className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="p-6 md:p-10 grid grid-cols-1 md:grid-cols-3 gap-8 overflow-y-auto max-h-[40vh] md:max-h-none">
                <div className="col-span-1 md:col-span-2">
                  <div className="flex items-center gap-3 text-sm md:text-base mb-6 font-medium">
                    <span className="text-green-500 font-bold">{selectedProject.match}</span>
                    <span className="text-gray-300">{selectedProject.year}</span>
                    <span className="border border-gray-600 px-1.5 rounded text-gray-300">{selectedProject.age}</span>
                    <span className="text-gray-300">{selectedProject.seasons}</span>
                  </div>
                  <p className="text-lg text-gray-200 leading-relaxed">{selectedProject.desc}</p>
                </div>
                <div className="col-span-1 text-sm space-y-4">
                  <div>
                    <span className="text-gray-500 block mb-2">Tech Stack: </span>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tech.map((t: string, i: number) => (
                        <span key={i} className="bg-white/10 text-gray-200 px-2.5 py-1 rounded text-xs font-medium">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="text-gray-500">Category: </span>
                    <span className="text-gray-200">{selectedProject.category}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
