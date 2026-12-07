import { useState } from 'react';
import { useOSStore } from '../../store/osStore';
import { usePortfolioStore } from '../../store/portfolioStore';
import { Moon, Sun, User, Monitor, Volume2, AppWindow, Image as ImageIcon, ChevronUp, ChevronDown, Sparkles } from 'lucide-react';

export function SettingsApp() {
  const { theme, toggleTheme, userName, setUserName, soundEnabled, toggleSound } = useOSStore();
  const { 
    systemAppsConfig, 
    setSystemAppsConfig, 
    lockScreenImage, 
    setLockScreenImage, 
    aboutMeBackgroundImage, 
    setAboutMeBackgroundImage 
  } = usePortfolioStore();

  const [activeTab, setActiveTab] = useState('general');
  const [nameInput, setNameInput] = useState(userName);
  const [lockScreenInput, setLockScreenInput] = useState(lockScreenImage);
  const [aboutBgInput, setAboutBgInput] = useState(aboutMeBackgroundImage);

  const [successMessage, setSuccessMessage] = useState('');

  const handleSaveName = () => {
    if (nameInput.trim()) {
      setUserName(nameInput.trim());
      showFeedback('Profile name updated!');
    }
  };

  const handleSaveBackgrounds = () => {
    setLockScreenImage(lockScreenInput.trim());
    setAboutMeBackgroundImage(aboutBgInput.trim());
    showFeedback('System backdrops updated successfully!');
  };

  const showFeedback = (msg: string) => {
    setSuccessMessage(msg);
    setTimeout(() => setSuccessMessage(''), 3500);
  };

  const handleToggleAppVisibility = (appId: string) => {
    const config = systemAppsConfig[appId];
    if (!config) return;
    
    setSystemAppsConfig({
      ...systemAppsConfig,
      [appId]: {
        ...config,
        enabled: !config.enabled
      }
    });
    showFeedback(`Toggled visibility of ${config.title}!`);
  };

  const handleUpdateAppTitle = (appId: string, title: string) => {
    const config = systemAppsConfig[appId];
    if (!config) return;

    setSystemAppsConfig({
      ...systemAppsConfig,
      [appId]: {
        ...config,
        title
      }
    });
  };

  const handleUpdateAppIconStyle = (appId: string, type: 'default' | 'emoji' | 'image', value: string) => {
    const config = systemAppsConfig[appId];
    if (!config) return;

    const updated = { ...config };
    if (type === 'default') {
      delete updated.iconEmoji;
      delete updated.iconUrl;
    } else if (type === 'emoji') {
      updated.iconEmoji = value;
      delete updated.iconUrl;
    } else {
      updated.iconUrl = value;
      delete updated.iconEmoji;
    }

    setSystemAppsConfig({
      ...systemAppsConfig,
      [appId]: updated
    });
  };

  const sortedApps = Object.values(systemAppsConfig).sort((a, b) => {
    const orderA = a.order ?? 999;
    const orderB = b.order ?? 999;
    if (orderA !== orderB) return orderA - orderB;
    return a.title.localeCompare(b.title);
  });

  const handleMoveApp = (index: number, direction: 'up' | 'down') => {
    const apps = [...sortedApps];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= apps.length) return;

    // Direct swap ordering indexes safely
    const originalOrder = apps[index].order ?? index;
    const targetOrder = apps[targetIndex].order ?? targetIndex;

    apps[index].order = targetOrder;
    apps[targetIndex].order = originalOrder;

    const newConfig = { ...systemAppsConfig };
    apps.forEach((app, idx) => {
      newConfig[app.id] = {
        ...app,
        order: app.order ?? idx
      };
    });

    setSystemAppsConfig(newConfig);
    showFeedback('Desktop shortcuts arrangement rearranged!');
  };

  const tabs = [
    { id: 'general', label: 'General', icon: Monitor },
    { id: 'personalization', label: 'Personalization', icon: User },
    { id: 'customizer', label: 'App Customizer & Order', icon: AppWindow },
    { id: 'backgrounds', label: 'Backdrops & Screens', icon: ImageIcon },
  ];

  return (
    <div className="h-full w-full bg-[#f8fafc] flex flex-col md:flex-row text-slate-800">
      {/* Sidebar */}
      <div className="w-full md:w-64 bg-white border-b md:border-b-0 md:border-r border-slate-200 flex flex-col py-4">
        <div className="px-6 mb-4 md:mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">Settings</h2>
          {successMessage && (
            <span className="text-[10px] bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-full border border-emerald-100 font-semibold animate-pulse">
              Saved
            </span>
          )}
        </div>
        <div className="flex-1 overflow-x-auto md:overflow-y-auto px-3 flex md:flex-col gap-2 md:gap-1 md:space-y-1 scrollbar-hide">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`whitespace-nowrap flex-shrink-0 md:w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                activeTab === tab.id 
                  ? 'bg-blue-50 text-blue-600 shadow-sm shadow-blue-50/55' 
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-6 md:p-8 overflow-y-auto bg-white">
        
        {activeTab === 'general' && (
          <div className="max-w-2xl space-y-8 animate-fadeIn">
            <h3 className="text-2xl font-bold text-slate-900 border-b border-slate-100 pb-3">General Settings</h3>
            
            <div className="space-y-4">
              <h4 className="font-bold text-slate-700 uppercase tracking-wide text-xs">About Sahil OS</h4>
              <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 flex items-center gap-6">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl shadow-inner flex items-center justify-center text-white text-2xl font-bold">
                  OS
                </div>
                <div>
                  <h5 className="font-bold text-lg text-slate-950">Sahil Portfolio OS</h5>
                  <p className="text-sm text-slate-500">Version 1.2.0 (Build 26E99)</p>
                  <p className="text-sm text-slate-500 mt-1">Runtime: Vite & TypeScript</p>
                  <p className="text-sm text-slate-500">Theme Engine: Tailwind CSS</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'personalization' && (
          <div className="max-w-2xl space-y-8 animate-fadeIn">
            <h3 className="text-2xl font-bold text-slate-900 border-b border-slate-100 pb-3">Personalization</h3>
            
            <div className="space-y-4">
              <h4 className="font-bold text-slate-700 uppercase tracking-wide text-xs">Aesthetic Vibe</h4>
              <div className="flex gap-4">
                <button 
                  onClick={toggleTheme}
                  className={`flex-1 p-5 rounded-xl border-2 flex flex-col items-center gap-3 transition-all ${theme === 'light' ? 'border-blue-500 bg-blue-50/50 text-blue-600 shadow-sm' : 'border-slate-200 hover:border-blue-300 text-slate-600'}`}
                >
                  <Sun className="w-8 h-8" />
                  <span className="font-bold text-sm">Light Mode</span>
                </button>
                <button 
                  onClick={toggleTheme}
                  className={`flex-1 p-5 rounded-xl border-2 flex flex-col items-center gap-3 transition-all ${theme === 'dark' ? 'border-blue-500 bg-blue-50/50 text-blue-600 shadow-sm' : 'border-slate-200 hover:border-blue-300 text-slate-600'}`}
                >
                  <Moon className="w-8 h-8" />
                  <span className="font-bold text-sm">Dark Mode</span>
                </button>
              </div>
            </div>

            <div className="space-y-4 pt-6 border-t border-slate-100">
              <h4 className="font-bold text-slate-700 uppercase tracking-wide text-xs">Audio Feedback</h4>
              <div className="flex items-center justify-between bg-slate-50 p-4 rounded-xl border border-slate-200">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                    <Volume2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-800">Dynamic Synthesizer Sound</h5>
                    <p className="text-xs text-slate-500 mt-0.5">Generates micro-acoustic soundwaves on clicks, open/close, minimize and arrange events.</p>
                  </div>
                </div>
                <button 
                  onClick={toggleSound}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${soundEnabled ? 'bg-blue-600' : 'bg-slate-300'}`}
                >
                  <span 
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-all ${soundEnabled ? 'translate-x-6' : 'translate-x-1'}`}
                  />
                </button>
              </div>
            </div>

            <div className="space-y-4 pt-6 border-t border-slate-100">
              <h4 className="font-bold text-slate-700 uppercase tracking-wide text-xs">User Profile Setup</h4>
              <div className="flex gap-4 items-end">
                <div className="flex-1 space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase">OS Guest Username</label>
                  <input 
                    type="text" 
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all font-medium"
                  />
                </div>
                <button 
                  onClick={handleSaveName}
                  className="px-6 py-2.5 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors shadow-sm"
                >
                  Apply
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'customizer' && (
          <div className="space-y-6 animate-fadeIn max-w-4xl">
            <div>
              <h3 className="text-2xl font-bold text-slate-900">App Visibility & Icon Customization</h3>
              <p className="text-xs text-slate-500 mt-1">Configure and sort app shortcuts, change title titles, change styles to Emojis or image logos, and toggle lock visibility.</p>
            </div>

            <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-sm">
              <div className="grid grid-cols-12 bg-slate-50 px-4 py-3 border-b border-slate-200 text-xs font-bold text-slate-400 uppercase tracking-wide">
                <div className="col-span-1 text-center">Order</div>
                <div className="col-span-3">App details</div>
                <div className="col-span-2 text-center">shortcuts visibility</div>
                <div className="col-span-6">Icon Customize</div>
              </div>

              <div className="divide-y divide-slate-100">
                {sortedApps.map((app, index) => (
                  <div key={app.id} className="grid grid-cols-12 items-center px-4 py-3.5 hover:bg-slate-50/50 transition-colors">
                    {/* Move operations */}
                    <div className="col-span-1 flex flex-col items-center gap-1">
                      <button 
                        onClick={() => handleMoveApp(index, 'up')}
                        disabled={index === 0}
                        className="p-1 hover:bg-slate-200 rounded text-slate-500 disabled:opacity-20"
                        title="Move Up"
                      >
                        <ChevronUp className="w-3.5 h-3.5" />
                      </button>
                      <button 
                        onClick={() => handleMoveApp(index, 'down')}
                        disabled={index === sortedApps.length - 1}
                        className="p-1 hover:bg-slate-200 rounded text-slate-500 disabled:opacity-20"
                        title="Move Down"
                      >
                        <ChevronDown className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* App Identity */}
                    <div className="col-span-3 flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center font-bold text-lg overflow-hidden select-none">
                        {app.iconUrl ? (
                          <img src={app.iconUrl} alt={app.title} className="w-full h-full object-cover" />
                        ) : app.iconEmoji ? (
                          <span>{app.iconEmoji}</span>
                        ) : (
                          <span className="text-slate-400 text-xs text-center">{app.id.slice(0, 2).toUpperCase()}</span>
                        )}
                      </div>
                      <input 
                        type="text" 
                        value={app.title}
                        onChange={(e) => handleUpdateAppTitle(app.id, e.target.value)}
                        className="text-xs font-semibold px-2 py-1 bg-slate-50 border border-slate-200 rounded hover:bg-white focus:bg-white focus:ring-1 focus:ring-blue-500 focus:outline-none w-full"
                      />
                    </div>

                    {/* Enable Toggle */}
                    <div className="col-span-2 flex justify-center">
                      <button
                        onClick={() => handleToggleAppVisibility(app.id)}
                        className={`text-xs px-3 py-1.5 rounded-full font-bold transition-all border ${
                          app.enabled 
                            ? 'bg-blue-50 text-blue-600 border-blue-200' 
                            : 'bg-slate-100 text-slate-400 border-slate-200'
                        }`}
                      >
                        {app.enabled ? 'Enabled' : 'Hidden'}
                      </button>
                    </div>

                    {/* App Icon Editor style */}
                    <div className="col-span-6 flex items-center gap-2">
                      <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200 flex-shrink-0">
                        <button
                          onClick={() => handleUpdateAppIconStyle(app.id, 'default', '')}
                          className={`text-[10px] font-bold px-2.5 py-1 rounded-md transition-colors ${!app.iconEmoji && !app.iconUrl ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
                        >
                          Default
                        </button>
                        <button
                          onClick={() => handleUpdateAppIconStyle(app.id, 'emoji', app.iconEmoji || '💡')}
                          className={`text-[10px] font-bold px-2.5 py-1 rounded-md transition-colors ${app.iconEmoji ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
                        >
                          Emoji
                        </button>
                        <button
                          onClick={() => handleUpdateAppIconStyle(app.id, 'image', app.iconUrl || 'https://')}
                          className={`text-[10px] font-bold px-2.5 py-1 rounded-md transition-colors ${app.iconUrl ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
                        >
                          Image URL
                        </button>
                      </div>

                      {app.iconEmoji !== undefined && (
                        <input
                          type="text"
                          maxLength={3}
                          value={app.iconEmoji}
                          onChange={(e) => handleUpdateAppIconStyle(app.id, 'emoji', e.target.value)}
                          placeholder="Emoji"
                          className="w-12 px-2 py-1 bg-slate-50 border border-slate-200 rounded text-xs text-center focus:bg-white focus:outline-none focus:ring-1 focus:ring-slate-300"
                        />
                      )}

                      {app.iconUrl !== undefined && (
                        <input
                          type="text"
                          value={app.iconUrl}
                          onChange={(e) => handleUpdateAppIconStyle(app.id, 'image', e.target.value)}
                          placeholder="Image HTTP URL"
                          className="flex-1 px-2 py-1 bg-slate-50 border border-slate-200 rounded text-xs focus:bg-white focus:outline-none focus:ring-1 focus:ring-slate-300 min-w-0"
                        />
                      )}
                    </div>

                  </div>
                ))}
              </div>

            </div>
          </div>
        )}

        {activeTab === 'backgrounds' && (
          <div className="max-w-2xl space-y-8 animate-fadeIn">
            <div>
              <h3 className="text-2xl font-bold text-slate-900">Custom Screen Backdrops</h3>
              <p className="text-xs text-slate-500 mt-1">Configure premium, customizable graphic backdrops for the lock screen and the About Me window.</p>
            </div>

            <div className="space-y-6">
              
              {/* Lock Screen Configuration */}
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-4 flex flex-col gap-2 items-center">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block text-center">Lockscreen Preview</span>
                  <div className="w-full h-24 rounded-xl shadow-md border border-slate-200 bg-cover bg-center overflow-hidden" style={{ backgroundImage: `url("${lockScreenInput}")` }}>
                    <div className="w-full h-full bg-black/10 flex items-center justify-center text-white/90 text-shadow text-[11px] font-semibold">
                      Sahil Lock Screen
                    </div>
                  </div>
                </div>
                <div className="md:col-span-8 space-y-3">
                  <h4 className="font-bold text-slate-800 text-sm">Lock Screen Image</h4>
                  <p className="text-xs text-slate-500 leading-normal">Displayed on startup boot or when guest logs out of the main shell session.</p>
                  <input
                    type="text"
                    value={lockScreenInput}
                    onChange={(e) => setLockScreenInput(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-blue-500/10 focus:outline-none"
                    placeholder="Lock Screen Wallpaper URL"
                  />
                </div>
              </div>

              {/* About Me Background Image Configuration */}
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-4 flex flex-col gap-2 items-center">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block text-center">About Me Preview</span>
                  <div className="w-full h-24 rounded-xl shadow-md border border-slate-200 bg-cover bg-center overflow-hidden" style={{ backgroundImage: `url("${aboutBgInput}")` }}>
                    <div className="w-full h-full bg-black/20 flex flex-col justify-end p-2 text-white text-[10px] font-medium leading-relaxed">
                      <span className="font-bold">Sahil Goyal</span>
                      <span className="opacity-75">Full-Stack dev</span>
                    </div>
                  </div>
                </div>
                <div className="md:col-span-8 space-y-3">
                  <h4 className="font-bold text-slate-800 text-sm">About Me App Background Card</h4>
                  <p className="text-xs text-slate-500 leading-normal">Sets the premium spotlight card wallpaper displayed top section inside the About Me app.</p>
                  <input
                    type="text"
                    value={aboutBgInput}
                    onChange={(e) => setAboutBgInput(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-blue-500/10 focus:outline-none"
                    placeholder="About Me Card Background URL"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <button
                  type="button"
                  onClick={handleSaveBackgrounds}
                  className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-xl transition-colors shadow-sm duration-150 flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" /> Apply Wallpaper Settings
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
