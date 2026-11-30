import { useState, useEffect } from 'react';
import { MapPin, Users, BookOpen, Star, Loader2, Building2, Clock, Mail, Link as LinkIcon, Linkedin, ShieldCheck } from 'lucide-react';
import { LoadingSkeleton } from '../ui/LoadingSkeleton';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import 'github-markdown-css/github-markdown-dark.css';

const DEFAULT_README = `<h1 align="center">Hi 👋, I'm Sahil</h1>\n\n<h3 align="center" style="color: #00ffff;">AI Enthusiast</h3>\n\n---\n\n## 💫 About Me\n\n🎓 **B.Tech CSE (2024-2028)** at Maharishi Markandeshwar University, Haryana\n\n💻 **Full Stack Developer** (MERN Stack)\n\n🤖 **AI + Automation System Builder**\n\n📊 **Data Analytics** (Pandas, Excel, Power BI)\n\n🚀 **Building Projects:** Amoura & TerrorShield\n\n🧠 **Focused on Consistency, Growth & Innovation**\n\n---\n\n## 🚀 Latest Projects\n\n### 🌐 AI Portfolio & Dashboard\n\n<p align="center">\n  <a href="https://sites.google.com/view/sahil-developer" target="_blank">\n    <img src="https://img.shields.io/badge/LAUNCH_PORTFOLIO-black?style=for-the-badge&logo=vercel" alt="Launch Portfolio"/>\n  </a>\n</p>\n\n---\n\n## 🧬 Tech Arsenal\n\n<p align="center">\n  <img src="https://skillicons.dev/icons?i=react,nodejs,express,mongodb,nextjs,python,java,cpp,js,aws,firebase,git,github,bootstrap" alt="Tech Stack" />\n</p>\n\n---\n\n## 📊 GitHub Analytics\n\n<p align="center">\n  <img src="https://github-readme-streak-stats.herokuapp.com/?user=itzsahil-prog&theme=dark&hide_border=true&background=0d1117" alt="GitHub Streak" />\n</p>`;

export function GithubApp() {
  const [repos, setRepos] = useState<any[]>([]);
  const [profile, setProfile] = useState<any>(null);
  const [readme, setReadme] = useState<string>(DEFAULT_README);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGithubData = async () => {
      try {
        const [profileRes, reposRes] = await Promise.all([
          fetch('https://api.github.com/users/itzsahil-prog'),
          fetch('https://api.github.com/users/itzsahil-prog/repos?sort=updated&per_page=6')
        ]);
        
        if (profileRes.ok) setProfile(await profileRes.json());
        if (reposRes.ok) setRepos(await reposRes.json());

        const readmeUrls = [
          'https://raw.githubusercontent.com/itzsahil-prog/itzsahil-prog/main/README.md',
          'https://raw.githubusercontent.com/itzsahil-prog/itzsahil-prog/main/ReadMe.md',
          'https://raw.githubusercontent.com/itzsahil-prog/itzsahil-prog/master/README.md',
          'https://raw.githubusercontent.com/itzsahil-prog/itzsahil-prog/master/ReadMe.md'
        ];

        let fetchedReadme = null;
        for (const url of readmeUrls) {
          const res = await fetch(url);
          if (res.ok) {
            const text = await res.text();
            if (!text.includes('404: Not Found')) {
              fetchedReadme = text;
              break;
            }
          }
        }

        if (fetchedReadme) {
          setReadme(fetchedReadme);
        }
      } catch (error) {
        console.error("Failed to fetch GitHub data", error);
      } finally {
        setLoading(false);
      }
    };
    fetchGithubData();
  }, []);

  if (loading) {
    return (
      <div className="h-full w-full bg-[#0d1117] p-4 md:p-8">
        <div className="max-w-[1280px] mx-auto">
          <LoadingSkeleton variant="list" count={3} />
        </div>
      </div>
    );
  }

  return (
    <div className="h-full w-full bg-[#0d1117] text-[#c9d1d9] overflow-y-auto p-4 md:p-8 font-sans">
      <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row gap-8">
        {/* Sidebar / Profile */}
        <div className="w-full md:w-[296px] flex-shrink-0 flex flex-col items-center md:items-start">
          <div className="relative mb-4 w-full max-w-[296px]">
            <img
              src={profile?.avatar_url || "https://github.com/itzsahil-prog.png"}
              alt={profile?.name || "Sahil Goyal"}
              className="w-full aspect-square rounded-full border border-[#30363d] object-cover"
            />
            <div className="absolute bottom-8 right-8 w-10 h-10 bg-[#0d1117] rounded-full flex items-center justify-center border border-[#30363d]">
              <span className="text-xl">🎯</span>
            </div>
          </div>
          
          <div className="w-full mb-4">
            <h1 className="text-2xl font-bold text-[#c9d1d9] leading-tight">{profile?.name || "Sahil Goyal"}</h1>
            <h2 className="text-xl text-[#8b949e] font-light leading-tight">{profile?.login || "itzsahil-prog"} · he/him</h2>
          </div>
          
          <a
            href={profile?.html_url || "https://github.com/itzsahil-prog"}
            target="_blank"
            rel="noreferrer"
            className="w-full bg-[#21262d] hover:bg-[#30363d] border border-[#363b42] text-[#c9d1d9] px-4 py-1.5 rounded-md text-sm font-semibold transition-colors flex items-center justify-center mb-4"
          >
            Follow
          </a>

          <p className="text-sm mb-4 text-left text-[#c9d1d9]">
            {profile?.bio || "🚀 Software Developer ,Founder & CEO of VeloxCode , Co-Founder & CFO of InfYNova, Agency, building scalable MERN solutions and pursuing B.Tech CSE"}
          </p>

          <div className="flex items-center gap-1 text-sm text-[#8b949e] mb-4 hover:text-[#58a6ff] cursor-pointer transition-colors">
            <Users className="w-4 h-4" /> 
            <span className="font-semibold text-[#c9d1d9]">{profile?.followers || 6}</span> followers · 
            <span className="font-semibold text-[#c9d1d9]">{profile?.following || 9}</span> following
          </div>

          <div className="w-full flex flex-col gap-2 text-sm text-[#c9d1d9] mb-6">
            <div className="flex items-center gap-2">
              <Building2 className="w-4 h-4 text-[#8b949e]" /> <span>VeloxCodeAgency</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#8b949e]" /> <span>Mullana, Ambala</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#8b949e]" /> <span>Local time</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#8b949e]" /> <a href="mailto:itzsahilg1@gmail.com" className="hover:text-[#58a6ff] hover:underline">itzsahilg1@gmail.com</a>
            </div>
            <div className="flex items-center gap-2">
              <LinkIcon className="w-4 h-4 text-[#8b949e]" /> <a href="http://www.veloxcodeagency.in" target="_blank" rel="noreferrer" className="hover:text-[#58a6ff] hover:underline">www.veloxcodeagency.in</a>
            </div>
            <div className="flex items-center gap-2">
              <Linkedin className="w-4 h-4 text-[#8b949e]" /> <a href="https://linkedin.com/in/sahil-goyal-6099642bb" target="_blank" rel="noreferrer" className="hover:text-[#58a6ff] hover:underline">in/sahil-goyal-6099642bb</a>
            </div>
            <div className="flex items-center gap-2">
              <LinkIcon className="w-4 h-4 text-[#8b949e]" /> <a href="https://orcid.org/0009-0009-3853-9021" target="_blank" rel="noreferrer" className="hover:text-[#58a6ff] hover:underline truncate max-w-[220px]">https://orcid.org/0009-0009-3853-9021</a>
            </div>
            <div className="flex items-center gap-2">
              <LinkIcon className="w-4 h-4 text-[#8b949e]" /> <a href="https://www.infynova.iin" target="_blank" rel="noreferrer" className="hover:text-[#58a6ff] hover:underline">https://www.infynova.iin</a>
            </div>
            <div className="flex items-center gap-2">
              <LinkIcon className="w-4 h-4 text-[#8b949e]" /> <a href="https://sites.google.com/view/sahil-developer" target="_blank" rel="noreferrer" className="hover:text-[#58a6ff] hover:underline truncate max-w-[220px]">https://sites.google.com/view/sahil-developer</a>
            </div>
          </div>

          <div className="w-full border-t border-[#21262d] pt-4 mb-4">
            <h3 className="text-sm font-semibold text-[#c9d1d9] mb-2">Achievements</h3>
            <div className="flex gap-2">
              <img src="https://github.githubassets.com/assets/pull-shark-default-498c279a747d.png" alt="Pull Shark" className="w-16 h-16" />
            </div>
          </div>

          <div className="w-full border-t border-[#21262d] pt-4">
            <h3 className="text-sm font-semibold text-[#c9d1d9] mb-2">Highlights</h3>
            <div className="flex items-center gap-2 text-sm text-[#c9d1d9]">
              <ShieldCheck className="w-4 h-4 text-[#8b949e]" /> Developer Program Member
            </div>
            <div className="text-xs text-[#8b949e] mt-1 hover:text-[#58a6ff] cursor-pointer">Block or Report</div>
          </div>
        </div>

        {/* Main Content / Repos */}
        <div className="w-full md:flex-1 flex flex-col gap-6">
          {readme && (
            <div className="border border-[#30363d] rounded-md bg-[#0d1117] overflow-hidden">
              <div className="text-xs text-[#c9d1d9] px-4 py-3 font-semibold border-b border-[#30363d] bg-[#0d1117] flex items-center gap-2">
                <span className="font-semibold">itzsahil-prog</span> <span className="text-[#8b949e] font-normal">/</span> <span className="text-[#8b949e] font-normal">ReadMe.md</span>
              </div>
              <div className="p-8">
                <div className="markdown-body" style={{ backgroundColor: 'transparent', color: '#c9d1d9' }}>
                  <Markdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]}>{readme}</Markdown>
                </div>
              </div>
            </div>
          )}

          <div>
            <div className="flex items-center gap-2 mb-4">
              <h3 className="text-base font-normal text-[#c9d1d9]">Pinned</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {repos.map((repo, i) => (
                <div key={i} className="border border-[#30363d] rounded-md p-4 flex flex-col justify-between bg-[#0d1117] hover:bg-[#161b22] transition-colors">
                  <div>
                    <a href={repo.html_url} target="_blank" rel="noreferrer" className="text-[#58a6ff] font-semibold hover:underline flex items-center gap-2 break-all">
                      <BookOpen className="w-4 h-4 text-[#8b949e] flex-shrink-0" /> {repo.name}
                    </a>
                    <p className="text-xs text-[#8b949e] mt-2 line-clamp-2">{repo.description || "No description provided."}</p>
                  </div>
                  <div className="flex items-center gap-4 mt-4 text-xs text-[#8b949e]">
                    {repo.language && (
                      <div className="flex items-center gap-1">
                        <span className={`w-3 h-3 rounded-full ${repo.language === 'TypeScript' ? 'bg-[#3178c6]' : repo.language === 'JavaScript' ? 'bg-[#f1e05a]' : repo.language === 'HTML' ? 'bg-[#e34c26]' : repo.language === 'CSS' ? 'bg-[#563d7c]' : 'bg-[#8b949e]'}`}></span>
                        {repo.language}
                      </div>
                    )}
                    <div className="flex items-center gap-1 hover:text-[#58a6ff] cursor-pointer">
                      <Star className="w-4 h-4" /> {repo.stargazers_count}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
