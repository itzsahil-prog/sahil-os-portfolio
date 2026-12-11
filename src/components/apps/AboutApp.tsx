import { User, Briefcase, Code, ExternalLink, Globe, MapPin, Users, Home, LogOut, Award } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import type { Certification, Experience, Project } from '../../store/portfolioStore';
import { usePortfolioStore } from '../../store/portfolioStore';
import { useOSStore } from '../../store/osStore';
import { motion } from 'motion/react';

export function AboutApp() {
  const { profile, experience, certifications, projects, contact, aboutMeBackgroundImage } = usePortfolioStore();
  const { minimizeWindow, windows, logout } = useOSStore();
  
  const aboutWindow = windows.find(w => w.appId === 'about');
  const bgImg = aboutMeBackgroundImage || 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop';

  return (
    <>
      <Helmet>
        <title>About Sahil Goyal - Developer Profile | SAHIL OS</title>
        <meta name="description" content="Learn about Sahil Goyal - a full-stack developer with 6 internships, multiple certifications, and expertise in React, TypeScript, Python, and modern web technologies." />
      </Helmet>
      <div className="h-full w-full overflow-y-auto relative text-white">
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('${bgImg}')` }}
      >
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      </div>

      <div className="max-w-5xl mx-auto p-4 md:p-8 relative z-10">
        <div className="flex items-center justify-between mb-8 md:mb-12">
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => aboutWindow && minimizeWindow(aboutWindow.id)}
            className="flex items-center gap-2 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 backdrop-blur-md px-4 py-2 rounded-full transition-all w-fit text-sm md:text-base font-medium"
          >
            <Home className="w-4 h-4" /> Home
          </motion.button>

          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={logout}
            className="flex items-center gap-2 text-red-400 hover:text-red-300 bg-white/10 hover:bg-white/20 backdrop-blur-md px-4 py-2 rounded-full transition-all w-fit text-sm md:text-base font-medium"
          >
            <LogOut className="w-4 h-4" /> Sign Out
          </motion.button>
        </div>

        <div className="space-y-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl overflow-hidden border border-white/20"
          >
            <div 
              className="h-32 md:h-48 relative bg-cover bg-center"
              style={{ backgroundImage: `url('${bgImg}')` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/70 to-purple-600/70" />
              <a href={contact.resumeUrl} target="_blank" rel="noreferrer" className="absolute top-4 right-4 bg-black/30 hover:bg-black/50 backdrop-blur-md text-white px-4 py-2 rounded-full text-xs md:text-sm font-medium flex items-center gap-2 transition-all hover:scale-105">
                <Globe className="w-4 h-4" /> View Resume
              </a>
            </div>
            <div className="px-4 md:px-10 pb-8 relative">
              <div className="flex flex-col md:flex-row items-center md:items-end gap-4 md:gap-6 -mt-16 md:-mt-24 relative z-10">
                <motion.img 
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.2, type: "spring" }}
                  src={profile.profileImageUrl || "https://github.com/itzsahil-prog.png"} 
                  alt={profile.name} 
                  className="w-32 h-32 md:w-48 md:h-48 rounded-full border-4 border-[#1a1a1a] bg-[#1a1a1a] object-cover shadow-xl"
                />
                <div className="flex-1 text-center md:text-left mb-2 md:mb-4">
                  <h1 className="text-2xl md:text-4xl font-bold text-white tracking-tight">{profile.name}</h1>
                  <p className="text-blue-300 text-base md:text-lg mt-1 font-medium">{profile.headline}</p>
                </div>
                <div className="mb-2 md:mb-4">
                  <a href={contact.linkedin} target="_blank" rel="noreferrer" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 md:py-2.5 rounded-full font-medium transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(37,99,235,0.4)] flex items-center gap-2 w-fit mx-auto md:mx-0">
                    Connect <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
              
              <div className="mt-6 flex flex-wrap items-center justify-center md:justify-start gap-3 md:gap-4 text-xs md:text-sm text-gray-300">
                <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 md:w-4 md:h-4" /> {profile.location}</span>
                <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5 md:w-4 md:h-4" /> {profile.connections} connections</span>
              </div>

              <div className="mt-8 pt-8 border-t border-white/10">
                <h2 className="text-lg md:text-xl font-semibold mb-3 md:mb-4 text-white flex items-center gap-2 justify-center md:justify-start">
                  <User className="w-5 h-5 text-blue-400" /> About Me
                </h2>
                <p className="text-gray-300 leading-relaxed text-base md:text-lg text-center md:text-left">{profile.about}</p>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white/10 backdrop-blur-md rounded-2xl shadow-xl p-5 md:p-8 border border-white/20 flex flex-col"
            >
              <h2 className="text-lg md:text-xl font-semibold mb-5 md:mb-6 flex items-center gap-2 text-white">
                <Briefcase className="w-5 h-5 text-purple-400" /> Experience
              </h2>
              <div className="space-y-6 md:space-y-8 flex-1">
                {experience.map((exp: Experience, i: number) => (
                  <div key={i} className="flex gap-3 md:gap-4 group">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-white/5 rounded-xl flex items-center justify-center flex-shrink-0 border border-white/10 group-hover:bg-white/10 transition-colors">
                      <Briefcase className="w-5 h-5 md:w-6 md:h-6 text-purple-300" />
                    </div>
                    <div>
                      <h3 className="font-bold text-base md:text-lg text-white group-hover:text-purple-300 transition-colors">{exp.role}</h3>
                      <p className="text-gray-300 font-medium text-sm md:text-base">{exp.company}</p>
                      <p className="text-xs md:text-sm text-gray-400 mt-1">{exp.duration}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-white/10 backdrop-blur-md rounded-2xl shadow-xl p-5 md:p-8 border border-white/20 flex flex-col"
            >
              <div className="flex justify-between items-center mb-5 md:mb-6">
                <h2 className="text-lg md:text-xl font-semibold flex items-center gap-2 text-white">
                  <Code className="w-5 h-5 text-blue-400" /> Featured Projects
                </h2>
                <a href={contact.github} target="_blank" rel="noreferrer" className="text-xs md:text-sm text-blue-300 hover:text-blue-200 hover:underline flex items-center gap-1">
                  View GitHub <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <div className="grid grid-cols-1 gap-4 flex-1">
                {projects.slice(0, 3).map((proj: Project, i: number) => (
                  <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-4 md:p-5 hover:bg-white/10 transition-all cursor-pointer group hover:-translate-y-1">
                    <h3 className="font-bold text-blue-300 flex items-center gap-2 text-base md:text-lg">
                      {proj.name} <ExternalLink className="w-3.5 h-3.5 md:w-4 md:h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-xs md:text-sm text-gray-300 mt-2 line-clamp-2">{proj.desc}</p>
                    <div className="mt-3 md:mt-4 flex flex-wrap gap-2">
                      {(proj.tech ?? '').split(',').filter(Boolean).map((t: string, j: number) => (
                        <span key={j} className="text-[10px] md:text-xs font-medium text-gray-300 bg-white/10 px-2 py-1 md:px-2.5 md:py-1 rounded-md">
                          {t.trim()}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
          {certifications && certifications.length > 0 && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="bg-white/10 backdrop-blur-md rounded-2xl shadow-xl p-5 md:p-8 border border-white/20 flex flex-col"
            >
              <h2 className="text-lg md:text-xl font-semibold mb-5 md:mb-6 flex items-center gap-2 text-white">
                <Award className="w-5 h-5 text-purple-400" /> Certifications & Tech Accreditations
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {certifications.map((cert: Certification, i: number) => (
                  <div key={i} className="bg-white/5 border border-white/10 hover:bg-white/10 transition-all rounded-xl p-4 flex flex-col justify-between group">
                    <div>
                      <h3 className="font-bold text-sm md:text-base text-white group-hover:text-purple-300 transition-colors">{cert.name}</h3>
                      <p className="text-xs md:text-sm text-gray-300 mt-1">{cert.issuer}</p>
                      <p className="text-[10px] md:text-xs text-gray-400 mt-2 font-medium">Issued {cert.date}</p>
                    </div>
                    {cert.credentialUrl && (
                      <div className="mt-4 pt-2.5 border-t border-white/5 flex justify-end">
                        <a href={cert.credentialUrl} target="_blank" rel="noreferrer" className="text-xs font-semibold text-purple-400 hover:text-purple-300 flex items-center gap-1">
                          Verify Credential <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          )}

        </div>
      </div>
    </div>
    </>
  );
}
