import { useState } from 'react';
import { Search, ArrowLeft, ArrowRight, RotateCw, Home, Star } from 'lucide-react';
import { usePortfolioStore } from '../../store/portfolioStore';

export function BrowserApp() {
  const { profile } = usePortfolioStore();
  const [url, setUrl] = useState('https://www.google.com/webhp?igu=1');
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    let newUrl = input.trim();
    
    // Check if it's a URL or a search term
    const isUrl = /^(https?:\/\/)?([\w-]+\.)+[\w-]+(\/[\w-./?%&=]*)?$/i.test(newUrl);
    
    if (isUrl) {
      if (!newUrl.startsWith('http://') && !newUrl.startsWith('https://')) {
        newUrl = 'https://' + newUrl;
      }
    } else {
      // It's a search term, use Google Search with igu=1 to allow iframe
      newUrl = `https://www.google.com/search?igu=1&q=${encodeURIComponent(newUrl)}`;
    }
    
    setUrl(newUrl);
    setIsLoading(true);
  };

  const goHome = () => {
    setUrl('https://www.google.com/webhp?igu=1');
    setInput('');
  };

  const reload = () => {
    setIsLoading(true);
    // Force iframe reload by slightly modifying the URL or just relying on onLoad
    setUrl(url);
  };

  return (
    <div className="h-full w-full bg-white flex flex-col text-gray-800">
      {/* Browser Chrome */}
      <div className="bg-[#f1f3f4] border-b border-gray-300 flex flex-col">
        {/* Tabs */}
        <div className="flex items-end px-2 pt-2 gap-1">
          <div className="bg-white rounded-t-lg px-4 py-1.5 text-xs flex items-center gap-2 max-w-[200px] border-t border-x border-gray-200 relative z-10">
            <div className="w-3 h-3 rounded-full bg-blue-500 flex-shrink-0" />
            <span className="truncate">{profile.name} - Browser</span>
          </div>
          <div className="w-6 h-6 rounded hover:bg-gray-200 flex items-center justify-center cursor-pointer mb-1">
            <span className="text-xl leading-none mb-1">+</span>
          </div>
        </div>
        
        {/* Toolbar */}
        <div className="flex items-center gap-2 px-2 py-1.5 bg-white border-b border-gray-200">
          <div className="flex items-center gap-1">
            <button className="p-1.5 rounded-full hover:bg-gray-100 text-gray-400 cursor-not-allowed"><ArrowLeft className="w-4 h-4" /></button>
            <button className="p-1.5 rounded-full hover:bg-gray-100 text-gray-400 cursor-not-allowed"><ArrowRight className="w-4 h-4" /></button>
            <button onClick={reload} className="p-1.5 rounded-full hover:bg-gray-100 text-gray-600"><RotateCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} /></button>
            <button onClick={goHome} className="p-1.5 rounded-full hover:bg-gray-100 text-gray-600"><Home className="w-4 h-4" /></button>
          </div>
          
          <form onSubmit={handleSubmit} className="flex-1 flex items-center relative">
            <div className="absolute left-3 flex items-center justify-center">
              <Search className="w-3.5 h-3.5 text-gray-500" />
            </div>
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Search Google or type a URL"
              className="w-full bg-[#f1f3f4] border border-transparent rounded-full pl-9 pr-8 py-1.5 text-sm focus:bg-white focus:border-blue-300 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
            />
            <div className="absolute right-3 flex items-center justify-center">
              <Star className="w-3.5 h-3.5 text-gray-400 hover:text-gray-600 cursor-pointer" />
            </div>
          </form>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 bg-white relative">
        <iframe 
          src={url} 
          className="w-full h-full border-none"
          title="Browser Content"
          onLoad={() => setIsLoading(false)}
          sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
        />
      </div>
    </div>
  );
}
