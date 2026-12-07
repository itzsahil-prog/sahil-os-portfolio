import { FileText, Download, Printer } from 'lucide-react';
import { usePortfolioStore } from '../../store/portfolioStore';

export function ResumeApp() {
  const { profile, contact, experience, skills, education } = usePortfolioStore();

  return (
    <div className="h-full w-full bg-gray-100 flex flex-col">
      <div className="bg-white border-b px-4 py-2 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-2 text-gray-700">
          <FileText className="w-5 h-5 text-red-500" />
          <span className="font-medium">{profile.name.replace(/\s+/g, '_')}_Resume.pdf</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 text-gray-700 border border-gray-300 rounded text-sm hover:bg-gray-200 transition-colors"
          >
            <Printer className="w-4 h-4" /> Print
          </button>
          <a href={contact.resumeUrl} download="Sahil_Goyal_Resume.pdf" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-3 py-1.5 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
            <Download className="w-4 h-4" /> Download PDF
          </a>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-8 flex justify-center">
        <div className="bg-white w-full max-w-3xl shadow-lg p-12 text-gray-800">
          <h1 className="text-4xl font-bold mb-2">{profile.name}</h1>
          <p className="text-gray-600 mb-8 border-b pb-4">
            {profile.headline}<br/>
            <a href={`mailto:${contact.email}`} className="hover:text-blue-600 hover:underline transition-colors">{contact.email}</a> | <a href={contact.linkedin} target="_blank" rel="noreferrer" className="hover:text-blue-600 hover:underline transition-colors">{contact.linkedin.replace('https://', '')}</a>
          </p>

          <section className="mb-8">
            <h2 className="text-xl font-bold mb-4 text-blue-600 uppercase tracking-wider">Experience</h2>
            {experience.map((exp, i) => (
              <div key={i} className="mb-4">
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-bold text-lg">{exp.role}</h3>
                  <span className="text-gray-500 text-sm">{exp.duration}</span>
                </div>
                <p className="text-gray-700 text-sm mb-2">{exp.company}</p>
                <ul className="list-disc list-inside text-gray-600 text-sm space-y-1">
                  {exp.description.split('\n').map((line, j) => (
                    <li key={j}>{line}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold mb-4 text-blue-600 uppercase tracking-wider">Skills</h2>
            <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
              {skills.map((skill, i) => (
                <div key={i}>
                  <h4 className="font-bold text-gray-800 mb-2">{skill.title}</h4>
                  <p>{skill.skills}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-4 text-blue-600 uppercase tracking-wider">Education</h2>
            {education.map((edu, i) => (
              <div key={i} className="mb-4">
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-bold text-lg">{edu.degree}</h3>
                  <span className="text-gray-500 text-sm">{edu.duration}</span>
                </div>
                <p className="text-gray-700 text-sm">{edu.institution}</p>
              </div>
            ))}
          </section>
        </div>
      </div>
    </div>
  );
}
