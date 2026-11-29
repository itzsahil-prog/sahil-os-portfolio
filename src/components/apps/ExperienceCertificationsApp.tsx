import { useState } from 'react';
import { usePortfolioStore } from '../../store/portfolioStore';
import { Briefcase, Award, Plus, Trash2, ExternalLink, Calendar, PlusCircle, CheckCircle, GripVertical } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';

export function ExperienceCertificationsApp() {
  const { experience, certifications, setExperience, setCertifications } = usePortfolioStore();
  const [activeTab, setActiveTab] = useState<'experience' | 'certifications'>('experience');

  // Experience Form State
  const [role, setRole] = useState('');
  const [company, setCompany] = useState('');
  const [duration, setDuration] = useState('');
  const [description, setDescription] = useState('');
  const [expSuccess, setExpSuccess] = useState(false);

  // Certifications Form State
  const [certName, setCertName] = useState('');
  const [issuer, setIssuer] = useState('');
  const [certDate, setCertDate] = useState('');
  const [credentialUrl, setCredentialUrl] = useState('');
  const [certSuccess, setCertSuccess] = useState(false);

  // Drag and Drop State
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  const handleDragStart = (index: number) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number, listType: 'experience' | 'certifications') => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === index) return;

    if (listType === 'experience') {
      const newList = [...experience];
      const draggedItem = newList[draggedIndex];
      newList.splice(draggedIndex, 1);
      newList.splice(index, 0, draggedItem);
      setDraggedIndex(index);
      setExperience(newList);
    } else {
      const newList = [...certifications];
      const draggedItem = newList[draggedIndex];
      newList.splice(draggedIndex, 1);
      newList.splice(index, 0, draggedItem);
      setDraggedIndex(index);
      setCertifications(newList);
    }
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };

  const handleAddExperience = (e: React.FormEvent) => {
    e.preventDefault();
    if (!role.trim() || !company.trim() || !duration.trim()) return;

    const newExp = {
      role: role.trim(),
      company: company.trim(),
      duration: duration.trim(),
      description: description.trim(),
    };

    setExperience([...experience, newExp]);
    
    // Reset fields
    setRole('');
    setCompany('');
    setDuration('');
    setDescription('');
    
    setExpSuccess(true);
    setTimeout(() => setExpSuccess(false), 3000);
  };

  const handleDeleteExperience = (index: number) => {
    const updated = experience.filter((_, i) => i !== index);
    setExperience(updated);
  };

  const handleAddCertification = (e: React.FormEvent) => {
    e.preventDefault();
    if (!certName.trim() || !issuer.trim() || !certDate.trim()) return;

    const newCert = {
      name: certName.trim(),
      issuer: issuer.trim(),
      date: certDate.trim(),
      credentialUrl: credentialUrl.trim() || undefined,
    };

    setCertifications([...certifications, newCert]);

    // Reset fields
    setCertName('');
    setIssuer('');
    setCertDate('');
    setCredentialUrl('');

    setCertSuccess(true);
    setTimeout(() => setCertSuccess(false), 3000);
  };

  const handleDeleteCertification = (index: number) => {
    const updated = certifications.filter((_, i) => i !== index);
    setCertifications(updated);
  };

  return (
    <div className="h-full w-full bg-[#f8fafc] flex flex-col text-gray-800">
      {/* Tab bar header */}
      <div className="bg-white border-b border-slate-200 px-6 py-2 flex flex-col sm:flex-row items-center justify-between gap-4 flex-shrink-0">
        <div className="flex gap-2">
          <button
            onClick={() => {
              setActiveTab('experience');
              setDraggedIndex(null);
            }}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${
              activeTab === 'experience'
                ? 'bg-blue-50 text-blue-600 shadow-sm'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Briefcase className="w-4 h-4" />
            Experience
          </button>
          <button
            onClick={() => {
              setActiveTab('certifications');
              setDraggedIndex(null);
            }}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${
              activeTab === 'certifications'
                ? 'bg-purple-50 text-purple-600 shadow-sm'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Award className="w-4 h-4" />
            Certifications
          </button>
        </div>
        <div className="text-xs text-slate-500 font-medium flex items-center gap-2">
          <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full text-[10px] font-bold border border-emerald-200">
            Active Session
          </span>
          <span>Managing Sahil's Professional Credentials</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main List Section */}
          <div className="lg:col-span-7 space-y-6">
            {activeTab === 'experience' ? (
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <Briefcase className="w-5 h-5 text-blue-500" /> Current Work Experience ({experience.length})
                  </h3>
                  {experience.length > 1 && (
                    <span className="bg-blue-50 text-blue-600 text-[10px] font-bold px-2.5 py-1 rounded-full border border-blue-100 select-none animate-pulse">
                      ⚡ Grab to Drag & Sort
                    </span>
                  )}
                </div>

                {experience.length === 0 ? (
                  <div className="bg-white border border-slate-200 border-dashed rounded-xl p-8 text-center text-slate-400">
                    No work experience listed yet. Add one on the right to populate.
                  </div>
                ) : (
                  <div className="space-y-4">
                    {experience.map((exp, index) => {
                      const isDraggingThis = draggedIndex === index;
                      return (
                        <motion.div
                          layout
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: isDraggingThis ? 0.4 : 1, y: 0 }}
                          key={index}
                          draggable
                          onDragStart={() => handleDragStart(index)}
                          onDragOver={(e) => handleDragOver(e, index, 'experience')}
                          onDragEnd={handleDragEnd}
                          className={cn(
                            "bg-white border rounded-xl p-5 shadow-sm relative group hover:shadow-md transition-all flex items-start gap-4 cursor-grab active:cursor-grabbing hover:border-blue-300",
                            isDraggingThis ? "border-dashed border-blue-400 bg-blue-50/20" : "border-slate-200"
                          )}
                        >
                          <div className="flex items-center self-stretch text-slate-300 group-hover:text-slate-400 transition-colors pointer-events-none select-none">
                            <GripVertical className="w-4 h-4 cursor-grab" />
                          </div>
                          
                          <button
                            onClick={() => handleDeleteExperience(index)}
                            className="absolute right-4 top-4 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all p-1.5 hover:bg-red-50 rounded-lg"
                            title="Delete Experience"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                          
                          <div className="flex-1 flex gap-4 select-text">
                            <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center flex-shrink-0 font-bold border border-blue-100 select-none">
                              {exp.company ? exp.company.charAt(0).toUpperCase() : 'W'}
                            </div>
                            <div className="flex-1 pr-6">
                              <h4 className="font-bold text-slate-800 text-lg leading-snug">{exp.role}</h4>
                              <p className="text-blue-600 text-sm font-semibold mt-0.5">{exp.company}</p>
                              <span className="inline-flex items-center gap-1.5 text-xs text-slate-400 bg-slate-100 px-2.5 py-1 rounded-full mt-2 font-medium select-none">
                                <Calendar className="w-3 h-3" /> {exp.duration}
                              </span>
                              {exp.description && (
                                <p className="text-slate-600 text-sm mt-3 leading-relaxed whitespace-pre-line border-t border-slate-100 pt-3">
                                  {exp.description}
                                </p>
                              )}
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : (
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <Award className="w-5 h-5 text-purple-500" /> Professional Certifications ({certifications.length})
                  </h3>
                  {certifications.length > 1 && (
                    <span className="bg-purple-50 text-purple-600 text-[10px] font-bold px-2.5 py-1 rounded-full border border-purple-100 select-none animate-pulse">
                      ⚡ Grab to Drag & Sort
                    </span>
                  )}
                </div>

                {certifications.length === 0 ? (
                  <div className="bg-white border border-slate-200 border-dashed rounded-xl p-8 text-center text-slate-400">
                    No certifications listed yet. Add one on the right to populate.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {certifications.map((cert, index) => {
                      const isDraggingThis = draggedIndex === index;
                      return (
                        <motion.div
                          layout
                          initial={{ opacity: 0, scale: 0.98 }}
                          animate={{ opacity: isDraggingThis ? 0.4 : 1, scale: 1 }}
                          key={index}
                          draggable
                          onDragStart={() => handleDragStart(index)}
                          onDragOver={(e) => handleDragOver(e, index, 'certifications')}
                          onDragEnd={handleDragEnd}
                          className={cn(
                            "bg-white border rounded-xl p-5 shadow-sm relative group hover:shadow-md transition-all flex flex-col justify-between cursor-grab active:cursor-grabbing hover:border-purple-300",
                            isDraggingThis ? "border-dashed border-purple-400 bg-purple-50/20" : "border-slate-200"
                          )}
                        >
                          <button
                            onClick={() => handleDeleteCertification(index)}
                            className="absolute right-4 top-4 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all p-1.5 hover:bg-red-50 rounded-lg select-none"
                            title="Delete Certification"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                          <div className="select-text">
                            <div className="flex justify-between items-start mb-3 select-none">
                              <div className="w-10 h-10 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center font-semibold border border-purple-100">
                                <Award className="w-5 h-5" />
                              </div>
                              <div className="text-slate-300 group-hover:text-slate-400 transition-colors pointer-events-none pr-6">
                                <GripVertical className="w-4 h-4" />
                              </div>
                            </div>
                            <h4 className="font-bold text-slate-800 leading-snug group-hover:text-purple-600 transition-colors">{cert.name}</h4>
                            <p className="text-slate-500 text-sm mt-1">{cert.issuer}</p>
                            <p className="text-xs text-slate-400 mt-2 select-none">Issued: {cert.date}</p>
                          </div>
                          {cert.credentialUrl && (
                            <div className="mt-4 pt-3 border-t border-slate-100 flex justify-end select-none">
                              <a
                                href={cert.credentialUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="text-xs font-semibold text-purple-600 hover:text-purple-700 flex items-center gap-1 hover:underline pointer-events-auto"
                              >
                                Verify Credential <ExternalLink className="w-3 h-3" />
                              </a>
                            </div>
                          )}
                        </motion.div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Form Side Panel */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            {activeTab === 'experience' ? (
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
                  <PlusCircle className="w-5 h-5 text-blue-500" /> New Experience
                </h3>
                <p className="text-xs text-slate-500 mb-6">Expand your portfolio by introducing professional roles, internships, or startup adventures.</p>
                
                <form onSubmit={handleAddExperience} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Role / Job Title</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Lead Devops Architect"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-50/50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Company or Project</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Google, GitHub, Freelance"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-50/50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Duration / Period</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. June 2023 - Present"
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-50/50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Description (Optional)</label>
                    <textarea
                      rows={4}
                      placeholder="Detail outstanding accomplishments, technologies used, or team leadership milestones..."
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-50/50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm text-slate-800 resize-none"
                    />
                  </div>

                  <AnimatePresence>
                    {expSuccess && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="bg-emerald-50 text-emerald-700 text-xs font-semibold p-3.5 rounded-xl border border-emerald-200 flex items-center gap-2"
                      >
                        <CheckCircle className="w-4 h-4" /> Added experience to your permanent portfolio state!
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <button
                    type="submit"
                    className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl text-sm transition-all duration-150 flex items-center justify-center gap-2 shadow-sm shadow-blue-200"
                  >
                    <Plus className="w-4 h-4" /> Add Experience
                  </button>
                </form>
              </div>
            ) : (
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
                  <PlusCircle className="w-5 h-5 text-purple-500" /> New Certification
                </h3>
                <p className="text-xs text-slate-500 mb-6">Demonstrate your authority by adding badges, certificates, degrees, or verified credentials.</p>
                
                <form onSubmit={handleAddCertification} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Certification & Award Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. AWS Certified Solutions Architect"
                      value={certName}
                      onChange={(e) => setCertName(e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-50/50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all text-sm text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Issuing Organization</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Amazon Web Services (AWS)"
                      value={issuer}
                      onChange={(e) => setIssuer(e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-50/50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all text-sm text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Date of Issue</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. March 2024"
                      value={certDate}
                      onChange={(e) => setCertDate(e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-50/50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all text-sm text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Verification URL (Optional)</label>
                    <input
                      type="url"
                      placeholder="e.g. https://credly.com/certs/..."
                      value={credentialUrl}
                      onChange={(e) => setCredentialUrl(e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-50/50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all text-sm text-slate-800"
                    />
                  </div>

                  <AnimatePresence>
                    {certSuccess && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="bg-emerald-50 text-emerald-700 text-xs font-semibold p-3.5 rounded-xl border border-emerald-200 flex items-center gap-2"
                      >
                        <CheckCircle className="w-4 h-4" /> Added accreditation to your permanent portfolio state!
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <button
                    type="submit"
                    className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-xl text-sm transition-all duration-150 flex items-center justify-center gap-2 shadow-sm shadow-purple-200"
                  >
                    <Plus className="w-4 h-4" /> Add Certification
                  </button>
                </form>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
