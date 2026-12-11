import { ExternalLink, Linkedin, MapPin } from 'lucide-react';
import { usePortfolioStore } from '../../store/portfolioStore';

export function LinkedinApp() {
  const { profile, contact } = usePortfolioStore();

  return (
    <div className="h-full w-full bg-[#f3f2ef] flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-md overflow-hidden max-w-md w-full border border-gray-200">
        <div className="h-24 bg-[#0a66c2] relative">
          <Linkedin className="absolute top-4 right-4 w-6 h-6 text-white/50" />
        </div>
        <div className="px-6 pb-6 relative">
          <div className="w-20 h-20 bg-white rounded-full p-1 absolute -top-10 border-2 border-white shadow-sm flex items-center justify-center overflow-hidden">
            <img 
              loading="lazy"
              src={profile.profileImageUrl || "https://github.com/itzsahil-prog.png"} 
              alt={profile.name} 
              className="w-full h-full bg-blue-50 object-cover"
            />
          </div>
          <div className="mt-12">
            <h1 className="text-2xl font-bold text-gray-900">{profile.name}</h1>
            <p className="text-gray-800 font-medium mt-1">{profile.headline}</p>
            <div className="flex items-center gap-2 text-sm text-gray-500 mt-2">
              <MapPin className="w-4 h-4" />
              <span>{profile.location}</span>
            </div>
          </div>
          <div className="mt-6">
            <a 
              href={contact.linkedin} 
              target="_blank" 
              rel="noreferrer"
              className="w-full bg-[#0a66c2] hover:bg-[#004182] text-white px-4 py-2.5 rounded-full font-semibold transition-colors flex items-center justify-center gap-2"
            >
              View Full Profile <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
