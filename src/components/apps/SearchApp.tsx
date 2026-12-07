import { useState, useRef, useEffect } from 'react';
import { Search, Mic, Grid, X } from 'lucide-react';
import { useOSStore } from '../../store/osStore';
import { usePortfolioStore } from '../../store/portfolioStore';

export function SearchApp() {
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const { userName, openWindow } = useOSStore();
  const { profile, projects, skills, contact } = usePortfolioStore();
  const inputRef = useRef<HTMLDivElement>(null);

  const SEARCH_DATA = [
    { title: `${profile.name} - Portfolio`, desc: profile.headline, type: 'about', appId: 'about' as const, appTitle: 'About Me' },
    ...projects.map(p => ({ title: p.name, desc: p.desc, type: 'project', appId: 'stream' as const, appTitle: 'Stream App' })),
    ...skills.map(s => ({ title: s.title, desc: s.skills, type: 'skill', appId: 'stream' as const, appTitle: 'Stream App' })),
    { title: `Contact ${profile.name}`, desc: `${contact.email} | LinkedIn: ${contact.linkedin}`, type: 'contact', appId: 'contact' as const, appTitle: 'Contact' },
    { title: 'Terminal Commands', desc: 'help, about, projects, skills, contact, open, clear, whoami', type: 'terminal', appId: 'terminal' as const, appTitle: 'Terminal' },
    { title: 'Public Feedback', desc: 'Leave a comment or feedback for everyone to see.', type: 'feedback', appId: 'feedback' as const, appTitle: 'Feedback' },
  ];

  const results = query 
    ? SEARCH_DATA.filter(item => 
        item.title.toLowerCase().includes(query.toLowerCase()) || 
        item.desc.toLowerCase().includes(query.toLowerCase()) ||
        item.type.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const suggestions = query ? Array.from(new Set(results.map(r => r.title))) : [];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (inputRef.current && !inputRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (searchQuery: string) => {
    if (!searchQuery) return;
    setQuery(searchQuery);
    setIsSearching(true);
    setShowSuggestions(false);
  };

  return (
    <div className="h-full w-full bg-[#202124] text-white overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-4">
          <span className="text-xl font-medium tracking-tighter hidden sm:block">Sahil<span className="text-blue-400">Search</span></span>
        </div>
        <div className="flex items-center gap-2 sm:gap-4">
          <span className="text-xs sm:text-sm hover:underline cursor-pointer">Gmail</span>
          <span className="text-xs sm:text-sm hover:underline cursor-pointer">Images</span>
          <Grid className="w-4 h-4 sm:w-5 sm:h-5 cursor-pointer hover:text-gray-300" />
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-blue-600 flex items-center justify-center font-medium text-sm">
            {userName.charAt(0).toUpperCase()}
          </div>
        </div>
      </div>

      {!isSearching ? (
        <div className="flex flex-col items-center justify-center mt-16 sm:mt-32 px-4">
          <h1 className="text-5xl sm:text-6xl font-medium tracking-tighter mb-8">
            <span className="text-blue-500">S</span>
            <span className="text-red-500">a</span>
            <span className="text-yellow-500">h</span>
            <span className="text-blue-500">i</span>
            <span className="text-green-500">l</span>
          </h1>
          
          <div ref={inputRef} className="w-full max-w-2xl relative">
            <div className={`flex items-center bg-[#303134] border ${showSuggestions && suggestions.length > 0 ? 'border-transparent rounded-t-3xl shadow-lg' : 'border-[#5f6368] rounded-full hover:bg-[#3c4043]'} transition-colors relative z-20`}>
              <Search className="w-5 h-5 text-gray-400 ml-4" />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setShowSuggestions(true);
                }}
                onFocus={() => setShowSuggestions(true)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch(query)}
                className="w-full bg-transparent py-3 px-3 outline-none text-white"
              />
              {query && (
                <X className="w-5 h-5 text-gray-400 cursor-pointer mr-2 hover:text-white" onClick={() => { setQuery(''); setShowSuggestions(false); }} />
              )}
              <Mic className="w-5 h-5 text-blue-400 cursor-pointer mr-4" />
            </div>

            {/* Autocomplete Dropdown */}
            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute top-full left-0 right-0 bg-[#303134] border-t border-[#5f6368] rounded-b-3xl pb-2 shadow-2xl z-10">
                {suggestions.map((suggestion, i) => (
                  <div 
                    key={i} 
                    onClick={() => handleSearch(suggestion)}
                    className="px-4 py-2 hover:bg-[#3c4043] cursor-pointer flex items-center gap-3 text-gray-200"
                  >
                    <Search className="w-4 h-4 text-gray-400" />
                    <span>{suggestion}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex gap-4 mt-8">
            <button 
              onClick={() => handleSearch(query)}
              className="bg-[#303134] hover:border-[#5f6368] border border-transparent px-4 py-2 rounded text-sm transition-colors"
            >
              Sahil Search
            </button>
            <button
              onClick={() => openWindow('stream', 'Stream App')}
              className="bg-[#303134] hover:border-[#5f6368] border border-transparent px-4 py-2 rounded text-sm transition-colors"
            >
              I'm Feeling Lucky
            </button>
          </div>
        </div>
      ) : (
        <div className="px-4 sm:px-8 md:px-32 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 mb-8">
            <h1 className="text-2xl font-medium tracking-tighter cursor-pointer" onClick={() => { setIsSearching(false); setQuery(''); }}>
              <span className="text-blue-500">S</span>
              <span className="text-red-500">a</span>
              <span className="text-yellow-500">h</span>
              <span className="text-blue-500">i</span>
              <span className="text-green-500">l</span>
            </h1>
            <div className="flex-1 max-w-2xl relative" ref={inputRef}>
              <div className={`flex items-center bg-[#303134] border ${showSuggestions && suggestions.length > 0 ? 'border-transparent rounded-t-2xl shadow-lg' : 'border-transparent rounded-full hover:bg-[#3c4043]'} transition-colors shadow-md relative z-20`}>
                <input
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setShowSuggestions(true);
                  }}
                  onFocus={() => setShowSuggestions(true)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch(query)}
                  className="w-full bg-transparent py-2.5 pl-4 pr-2 outline-none text-white"
                />
                {query && (
                  <X className="w-5 h-5 text-gray-400 cursor-pointer mr-2 hover:text-white" onClick={() => { setQuery(''); setShowSuggestions(false); }} />
                )}
                <Search className="w-5 h-5 text-blue-400 cursor-pointer mr-4" onClick={() => handleSearch(query)} />
              </div>
              
              {/* Autocomplete Dropdown */}
              {showSuggestions && suggestions.length > 0 && (
                <div className="absolute top-full left-0 right-0 bg-[#303134] border-t border-[#5f6368] rounded-b-2xl pb-2 shadow-2xl z-10">
                  {suggestions.map((suggestion, i) => (
                    <div 
                      key={i} 
                      onClick={() => handleSearch(suggestion)}
                      className="px-4 py-2 hover:bg-[#3c4043] cursor-pointer flex items-center gap-3 text-gray-200"
                    >
                      <Search className="w-4 h-4 text-gray-400" />
                      <span>{suggestion}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="text-gray-400 text-sm mb-6">
            About {results.length} results (0.42 seconds)
          </div>

          <div className="flex flex-col gap-8 max-w-2xl">
            {results.map((result, i) => (
              <div
                key={i}
                onClick={() => openWindow(result.appId, result.appTitle)}
                className="group cursor-pointer"
              >
                <div className="text-sm text-gray-400 mb-1">sahil-os://{result.type}</div>
                <h3 className="text-lg sm:text-xl text-blue-400 group-hover:underline mb-1">{result.title}</h3>
                <p className="text-gray-300 text-sm">{result.desc}</p>
              </div>
            ))}
            {results.length === 0 && (
              <p className="text-gray-300">Your search - <b className="text-white">{query}</b> - did not match any documents.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

