import { useState, useEffect } from 'react';
import { Save, Plus, Trash2, Mail, Loader2 } from 'lucide-react';
import { usePortfolioStore, CustomApp, Project, Experience, Education, SkillCategory, ContactInfo } from '../../store/portfolioStore';
import { db } from '../../firebase';
import { collection, onSnapshot, query, orderBy, deleteDoc, doc } from 'firebase/firestore';

export function AdminApp() {
  const store = usePortfolioStore();
  
  const [profile, setProfile] = useState(store.profile);
  const [experience, setExperience] = useState<Experience[]>(store.experience);
  const [education, setEducation] = useState<Education[]>(store.education);
  const [skills, setSkills] = useState<SkillCategory[]>(store.skills);
  const [contact, setContact] = useState<ContactInfo>(store.contact);
  const [wallpapers, setWallpapers] = useState(store.wallpapers.join('\n'));
  const [autoChange, setAutoChange] = useState(store.autoChangeWallpaper);
  const [interval, setInterval] = useState(store.wallpaperIntervalMinutes);
  const [customApps, setCustomApps] = useState<CustomApp[]>(store.customApps);
  const [systemAppsConfig, setSystemAppsConfig] = useState(store.systemAppsConfig || {});
  const [streamAppConfig, setStreamAppConfig] = useState(store.streamAppConfig || {
    heroTitle: "Sahil's Portfolio OS",
    heroDescription: "Experience a unique desktop-like portfolio built with React, Tailwind, and Framer Motion. Explore projects, skills, and more in an interactive environment.",
    heroBackgroundUrl: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop",
    heroLink: "https://github.com/itzsahil-prog"
  });
  const [projects, setProjects] = useState<Project[]>(store.projects);
  const [saved, setSaved] = useState(false);
  const [messages, setMessages] = useState<any[]>([]);
  const [loadingMessages, setLoadingMessages] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'contact_messages'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setMessages(data);
      setLoadingMessages(false);
    }, (error) => {
      console.error("Error fetching contact messages:", error);
      setLoadingMessages(false);
    });
    return () => unsubscribe();
  }, []);

  const handleDeleteMessage = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'contact_messages', id));
    } catch (error) {
      console.error("Error deleting contact message:", error);
    }
  };

  const handleSave = () => {
    store.setProfile(profile);
    store.setExperience(experience);
    store.setEducation(education);
    store.setSkills(skills);
    store.setContact(contact);
    store.setWallpapers(wallpapers.split('\n').filter(w => w.trim() !== ''));
    store.setAutoChangeWallpaper(autoChange);
    store.setWallpaperIntervalMinutes(interval);
    store.setCustomApps(customApps);
    store.setSystemAppsConfig(systemAppsConfig);
    store.setStreamAppConfig(streamAppConfig);
    store.setProjects(projects);
    
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const updateSystemApp = (id: string, field: string, value: any) => {
    setSystemAppsConfig(prev => ({
      ...prev,
      [id]: {
        ...prev[id],
        [field]: value
      }
    }));
  };

  const addApp = () => {
    setCustomApps([...customApps, { id: `app-${Date.now()}`, title: 'New App', iconUrl: '', url: 'https://' }]);
  };

  const removeApp = (id: string) => {
    setCustomApps(customApps.filter(app => app.id !== id));
  };

  const updateApp = (id: string, field: keyof CustomApp, value: string) => {
    setCustomApps(customApps.map(app => app.id === id ? { ...app, [field]: value } : app));
  };

  const addProject = () => {
    setProjects([...projects, { name: 'New Project', tech: 'React, Node', link: 'https://', desc: 'Project description' }]);
  };

  const removeProject = (index: number) => {
    setProjects(projects.filter((_, i) => i !== index));
  };

  const updateProject = (index: number, field: keyof Project, value: string) => {
    setProjects(projects.map((p, i) => i === index ? { ...p, [field]: value } : p));
  };

  const addExperience = () => {
    setExperience([...experience, { role: 'New Role', company: 'Company', duration: '2023 - Present', description: 'Description' }]);
  };

  const removeExperience = (index: number) => {
    setExperience(experience.filter((_, i) => i !== index));
  };

  const updateExperience = (index: number, field: keyof Experience, value: string) => {
    setExperience(experience.map((e, i) => i === index ? { ...e, [field]: value } : e));
  };

  const addEducation = () => {
    setEducation([...education, { degree: 'New Degree', institution: 'Institution', duration: '2020 - 2024' }]);
  };

  const removeEducation = (index: number) => {
    setEducation(education.filter((_, i) => i !== index));
  };

  const updateEducation = (index: number, field: keyof Education, value: string) => {
    setEducation(education.map((e, i) => i === index ? { ...e, [field]: value } : e));
  };

  const addSkillCategory = () => {
    setSkills([...skills, { title: 'New Category', skills: 'Skill 1, Skill 2' }]);
  };

  const removeSkillCategory = (index: number) => {
    setSkills(skills.filter((_, i) => i !== index));
  };

  const updateSkillCategory = (index: number, field: keyof SkillCategory, value: string) => {
    setSkills(skills.map((s, i) => i === index ? { ...s, [field]: value } : s));
  };

  return (
    <div className="h-full w-full bg-white text-gray-800 overflow-y-auto p-6">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex justify-between items-center border-b pb-4">
          <h1 className="text-2xl font-bold">Portfolio Admin</h1>
          <button
            onClick={handleSave}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors"
          >
            <Save className="w-4 h-4" />
            {saved ? 'Saved!' : 'Save Changes'}
          </button>
        </div>

        <div className="space-y-6">
          <section className="bg-gray-50 p-6 rounded-lg border border-gray-200">
            <h2 className="text-xl font-semibold mb-4">About Me</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Profile Image URL</label>
                <input
                  type="text"
                  value={profile.profileImageUrl || ''}
                  onChange={(e) => setProfile({ ...profile, profileImageUrl: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-md bg-white"
                  placeholder="https://github.com/itzsahil-prog.png"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input
                  type="text"
                  value={profile.name || ''}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-md bg-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Headline</label>
                <input
                  type="text"
                  value={profile.headline || ''}
                  onChange={(e) => setProfile({ ...profile, headline: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-md bg-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                <input
                  type="text"
                  value={profile.location || ''}
                  onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-md bg-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Connections</label>
                <input
                  type="text"
                  value={profile.connections || ''}
                  onChange={(e) => setProfile({ ...profile, connections: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-md bg-white"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">About</label>
                <textarea
                  value={profile.about || ''}
                  onChange={(e) => setProfile({ ...profile, about: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-md h-32 bg-white"
                />
              </div>
            </div>
          </section>

          <section className="bg-gray-50 p-6 rounded-lg border border-gray-200">
            <h2 className="text-xl font-semibold mb-4">Contact Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  value={contact.email || ''}
                  onChange={(e) => setContact({ ...contact, email: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-md bg-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                <input
                  type="text"
                  value={contact.phone || ''}
                  onChange={(e) => setContact({ ...contact, phone: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-md bg-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">WhatsApp URL</label>
                <input
                  type="text"
                  value={contact.whatsapp || 'https://wa.me/qr/OSIMOJGG2WROE1'}
                  onChange={(e) => setContact({ ...contact, whatsapp: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-md bg-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">LinkedIn URL</label>
                <input
                  type="text"
                  value={contact.linkedin || 'www.linkedin.com/in/sahil-g-6099642bb'}
                  onChange={(e) => setContact({ ...contact, linkedin: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-md bg-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">GitHub URL</label>
                <input
                  type="text"
                  value={contact.github || ''}
                  onChange={(e) => setContact({ ...contact, github: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-md bg-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Resume URL (PDF)</label>
                <input
                  type="text"
                  value={contact.resumeUrl || ''}
                  onChange={(e) => setContact({ ...contact, resumeUrl: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-md bg-white"
                />
              </div>
            </div>
          </section>

          <section className="bg-gray-50 p-6 rounded-lg border border-gray-200">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">Custom Apps (Links)</h2>
              <button onClick={addApp} className="flex items-center gap-1 text-sm bg-gray-200 hover:bg-gray-300 px-3 py-1.5 rounded-md transition-colors">
                <Plus className="w-4 h-4" /> Add App
              </button>
            </div>
            
            <div className="space-y-4">
              {customApps.length === 0 && <p className="text-sm text-gray-500 italic">No custom apps added yet.</p>}
              {customApps.map((app) => (
                <div key={app.id} className="flex flex-col md:flex-row gap-4 items-start md:items-center bg-white p-4 rounded-md border border-gray-200">
                  <div className="flex-1 w-full">
                    <label className="block text-xs font-medium text-gray-500 mb-1">App Title</label>
                    <input
                      type="text"
                      value={app.title || ''}
                      onChange={(e) => updateApp(app.id, 'title', e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded-md text-sm"
                    />
                  </div>
                  <div className="flex-1 w-full">
                    <label className="block text-xs font-medium text-gray-500 mb-1">Icon URL (Image)</label>
                    <input
                      type="text"
                      value={app.iconUrl || ''}
                      onChange={(e) => updateApp(app.id, 'iconUrl', e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded-md text-sm"
                      placeholder="https://..."
                    />
                  </div>
                  <div className="flex-1 w-full">
                    <label className="block text-xs font-medium text-gray-500 mb-1">Target URL</label>
                    <input
                      type="text"
                      value={app.url || ''}
                      onChange={(e) => updateApp(app.id, 'url', e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded-md text-sm"
                      placeholder="https://..."
                    />
                  </div>
                  <button onClick={() => removeApp(app.id)} className="mt-5 p-2 text-red-500 hover:bg-red-50 rounded-md transition-colors">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-gray-50 p-6 rounded-lg border border-gray-200">
            <h2 className="text-xl font-semibold mb-4">System Apps Configuration</h2>
            <p className="text-sm text-gray-500 mb-4">Enable, disable, or rename built-in apps.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.values(systemAppsConfig || {}).map((app: any) => (
                <div key={app.id} className="bg-white p-4 rounded-md border border-gray-200 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-800">{app.id}</span>
                    <label className="flex items-center cursor-pointer">
                      <div className="relative">
                        <input 
                          type="checkbox" 
                          className="sr-only" 
                          checked={app.enabled}
                          onChange={(e) => updateSystemApp(app.id, 'enabled', e.target.checked)}
                        />
                        <div className={`block w-10 h-6 rounded-full transition-colors ${app.enabled ? 'bg-blue-500' : 'bg-gray-300'}`}></div>
                        <div className={`dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${app.enabled ? 'transform translate-x-4' : ''}`}></div>
                      </div>
                    </label>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">Display Title</label>
                    <input
                      type="text"
                      value={app.title || ''}
                      onChange={(e) => updateSystemApp(app.id, 'title', e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded-md text-sm"
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-gray-50 p-6 rounded-lg border border-gray-200">
            <h2 className="text-xl font-semibold mb-4">Stream App (SahilFlix) Configuration</h2>
            <p className="text-sm text-gray-500 mb-4">Configure the hero section of the Stream App.</p>
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Hero Title</label>
                <input
                  type="text"
                  value={streamAppConfig.heroTitle || ''}
                  onChange={(e) => setStreamAppConfig({ ...streamAppConfig, heroTitle: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-md bg-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Hero Description</label>
                <textarea
                  value={streamAppConfig.heroDescription || ''}
                  onChange={(e) => setStreamAppConfig({ ...streamAppConfig, heroDescription: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-md h-24 bg-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Hero Background Image URL</label>
                <input
                  type="text"
                  value={streamAppConfig.heroBackgroundUrl || ''}
                  onChange={(e) => setStreamAppConfig({ ...streamAppConfig, heroBackgroundUrl: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-md bg-white"
                  placeholder="https://..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Hero Button Link (e.g., GitHub profile)</label>
                <input
                  type="text"
                  value={streamAppConfig.heroLink || ''}
                  onChange={(e) => setStreamAppConfig({ ...streamAppConfig, heroLink: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-md bg-white"
                  placeholder="https://..."
                />
              </div>
            </div>
          </section>

          <section className="bg-gray-50 p-6 rounded-lg border border-gray-200">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">Projects</h2>
              <button onClick={addProject} className="flex items-center gap-1 text-sm bg-gray-200 hover:bg-gray-300 px-3 py-1.5 rounded-md transition-colors">
                <Plus className="w-4 h-4" /> Add Project
              </button>
            </div>
            
            <div className="space-y-4">
              {projects.length === 0 && <p className="text-sm text-gray-500 italic">No projects added yet.</p>}
              {projects.map((project, index) => (
                <div key={index} className="flex flex-col gap-4 bg-white p-4 rounded-md border border-gray-200 relative">
                  <button onClick={() => removeProject(index)} className="absolute top-4 right-4 p-2 text-red-500 hover:bg-red-50 rounded-md transition-colors">
                    <Trash2 className="w-5 h-5" />
                  </button>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pr-10">
                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1">Project Name</label>
                      <input
                        type="text"
                        value={project.name || ''}
                        onChange={(e) => updateProject(index, 'name', e.target.value)}
                        className="w-full p-2 border border-gray-300 rounded-md text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1">Technologies (comma separated)</label>
                      <input
                        type="text"
                        value={project.tech || ''}
                        onChange={(e) => updateProject(index, 'tech', e.target.value)}
                        className="w-full p-2 border border-gray-300 rounded-md text-sm"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs font-medium text-gray-500 mb-1">Link (GitHub or Live Demo)</label>
                      <input
                        type="text"
                        value={project.link || ''}
                        onChange={(e) => updateProject(index, 'link', e.target.value)}
                        className="w-full p-2 border border-gray-300 rounded-md text-sm"
                        placeholder="https://..."
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs font-medium text-gray-500 mb-1">Description</label>
                      <textarea
                        value={project.desc || ''}
                        onChange={(e) => updateProject(index, 'desc', e.target.value)}
                        className="w-full p-2 border border-gray-300 rounded-md text-sm h-24"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-gray-50 p-6 rounded-lg border border-gray-200">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">Experience</h2>
              <button onClick={addExperience} className="flex items-center gap-1 text-sm bg-gray-200 hover:bg-gray-300 px-3 py-1.5 rounded-md transition-colors">
                <Plus className="w-4 h-4" /> Add Experience
              </button>
            </div>
            <div className="space-y-4">
              {experience.length === 0 && <p className="text-sm text-gray-500 italic">No experience added yet.</p>}
              {experience.map((exp, index) => (
                <div key={index} className="flex flex-col gap-4 bg-white p-4 rounded-md border border-gray-200 relative">
                  <button onClick={() => removeExperience(index)} className="absolute top-4 right-4 p-2 text-red-500 hover:bg-red-50 rounded-md transition-colors">
                    <Trash2 className="w-5 h-5" />
                  </button>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pr-10">
                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1">Role</label>
                      <input type="text" value={exp.role || ''} onChange={(e) => updateExperience(index, 'role', e.target.value)} className="w-full p-2 border border-gray-300 rounded-md text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1">Company</label>
                      <input type="text" value={exp.company || ''} onChange={(e) => updateExperience(index, 'company', e.target.value)} className="w-full p-2 border border-gray-300 rounded-md text-sm" />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs font-medium text-gray-500 mb-1">Duration</label>
                      <input type="text" value={exp.duration || ''} onChange={(e) => updateExperience(index, 'duration', e.target.value)} className="w-full p-2 border border-gray-300 rounded-md text-sm" />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs font-medium text-gray-500 mb-1">Description</label>
                      <textarea value={exp.description || ''} onChange={(e) => updateExperience(index, 'description', e.target.value)} className="w-full p-2 border border-gray-300 rounded-md text-sm h-20" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-gray-50 p-6 rounded-lg border border-gray-200">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">Education</h2>
              <button onClick={addEducation} className="flex items-center gap-1 text-sm bg-gray-200 hover:bg-gray-300 px-3 py-1.5 rounded-md transition-colors">
                <Plus className="w-4 h-4" /> Add Education
              </button>
            </div>
            <div className="space-y-4">
              {education.length === 0 && <p className="text-sm text-gray-500 italic">No education added yet.</p>}
              {education.map((edu, index) => (
                <div key={index} className="flex flex-col gap-4 bg-white p-4 rounded-md border border-gray-200 relative">
                  <button onClick={() => removeEducation(index)} className="absolute top-4 right-4 p-2 text-red-500 hover:bg-red-50 rounded-md transition-colors">
                    <Trash2 className="w-5 h-5" />
                  </button>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pr-10">
                    <div className="md:col-span-2">
                      <label className="block text-xs font-medium text-gray-500 mb-1">Degree</label>
                      <input type="text" value={edu.degree || ''} onChange={(e) => updateEducation(index, 'degree', e.target.value)} className="w-full p-2 border border-gray-300 rounded-md text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1">Institution</label>
                      <input type="text" value={edu.institution || ''} onChange={(e) => updateEducation(index, 'institution', e.target.value)} className="w-full p-2 border border-gray-300 rounded-md text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1">Duration</label>
                      <input type="text" value={edu.duration || ''} onChange={(e) => updateEducation(index, 'duration', e.target.value)} className="w-full p-2 border border-gray-300 rounded-md text-sm" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-gray-50 p-6 rounded-lg border border-gray-200">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">Skills</h2>
              <button onClick={addSkillCategory} className="flex items-center gap-1 text-sm bg-gray-200 hover:bg-gray-300 px-3 py-1.5 rounded-md transition-colors">
                <Plus className="w-4 h-4" /> Add Category
              </button>
            </div>
            <div className="space-y-4">
              {skills.length === 0 && <p className="text-sm text-gray-500 italic">No skills added yet.</p>}
              {skills.map((skill, index) => (
                <div key={index} className="flex flex-col gap-4 bg-white p-4 rounded-md border border-gray-200 relative">
                  <button onClick={() => removeSkillCategory(index)} className="absolute top-4 right-4 p-2 text-red-500 hover:bg-red-50 rounded-md transition-colors">
                    <Trash2 className="w-5 h-5" />
                  </button>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pr-10">
                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1">Category Title</label>
                      <input type="text" value={skill.title || ''} onChange={(e) => updateSkillCategory(index, 'title', e.target.value)} className="w-full p-2 border border-gray-300 rounded-md text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1">Skills (comma separated)</label>
                      <input type="text" value={skill.skills || ''} onChange={(e) => updateSkillCategory(index, 'skills', e.target.value)} className="w-full p-2 border border-gray-300 rounded-md text-sm" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-gray-50 p-6 rounded-lg border border-gray-200">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Mail className="w-5 h-5 text-blue-600" /> Messages Inbox ({messages.length})
            </h2>
            <p className="text-sm text-gray-500 mb-4">View and manage form submissions sent to the contact form.</p>
            <div className="space-y-4">
              {loadingMessages ? (
                <div className="flex justify-center items-center py-8">
                  <Loader2 className="w-6 h-6 text-blue-500 animate-spin" />
                </div>
              ) : messages.length === 0 ? (
                <div className="text-center py-8 text-gray-400 text-sm">
                  No contact submissions yet.
                </div>
              ) : (
                messages.map((msg) => (
                  <div key={msg.id} className="bg-white p-4 rounded-md border border-gray-200 relative group transition-all hover:shadow-sm">
                    <button 
                      onClick={() => handleDeleteMessage(msg.id)}
                      className="absolute top-4 right-4 text-red-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity p-1 bg-red-50 hover:bg-red-100 rounded"
                      title="Delete message"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold text-gray-800 text-sm">{msg.name}</span>
                        <span className="text-gray-400 text-xs">•</span>
                        <span className="text-blue-600 text-xs font-semibold">{msg.email}</span>
                        <span className="text-gray-400 text-xs">•</span>
                        <span className="text-gray-400 text-xs">
                          {msg.createdAt?.toDate ? msg.createdAt.toDate().toLocaleString() : 'Just now'}
                        </span>
                      </div>
                      <div className="text-gray-700 font-semibold text-sm">Subject: {msg.subject}</div>
                      <div className="text-gray-600 text-sm whitespace-pre-wrap bg-gray-50 p-3 rounded mt-1 border border-gray-100">
                        {msg.message}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>

          <section className="bg-gray-50 p-6 rounded-lg border border-gray-200">
            <h2 className="text-xl font-semibold mb-4">Wallpaper Automation</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={autoChange}
                    onChange={(e) => setAutoChange(e.target.checked)}
                    className="w-4 h-4 text-blue-600"
                  />
                  <span className="text-sm font-medium text-gray-700">Enable Automatic Wallpaper Changing</span>
                </label>
              </div>
              
              {autoChange && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Change Interval (Minutes)</label>
                  <input
                    type="number"
                    min="1"
                    value={interval}
                    onChange={(e) => setInterval(Number(e.target.value))}
                    className="w-full md:w-1/3 p-2 border border-gray-300 rounded-md bg-white"
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Wallpaper URLs (One per line)</label>
                <textarea
                  value={wallpapers}
                  onChange={(e) => setWallpapers(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md h-48 bg-white font-mono text-sm"
                  placeholder="https://example.com/image1.jpg&#10;https://example.com/image2.jpg"
                />
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
