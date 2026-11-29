import { useState, useRef, useEffect } from 'react';
import { useOSStore } from '../../store/osStore';
import { usePortfolioStore } from '../../store/portfolioStore';

type FileSystemNode = string | { [key: string]: FileSystemNode };

export function TerminalApp() {
  const { userName, openWindow, closeWindow, windows } = useOSStore();
  const { profile, projects, skills, contact } = usePortfolioStore();

  const defaultUser = userName.toLowerCase().replace(/\s+/g, '_') || 'user';
  const [cwd, setCwd] = useState<string[]>(['home', defaultUser]);

  const fsRef = useRef<{ [key: string]: FileSystemNode }>({
    home: {
      [defaultUser]: {
        documents: {
          'about.txt': `Hi, I'm ${profile.name}.\n${profile.headline}`,
          'todo.txt': '- Build awesome OS\n- Get hired\n- Drink coffee',
        },
        projects: projects.reduce((acc: any, p: any) => {
          acc[`${p.name.toLowerCase().replace(/\s+/g, '-')}.txt`] = `${p.name}\n${p.desc}\nTech: ${p.tech}`;
          return acc;
        }, {}),
        'welcome.txt': 'Welcome to the simulated file system! Try using ls, cd, cat, mkdir, and touch.',
      }
    }
  });

  const getDir = (path: string[]): FileSystemNode | null => {
    let curr: any = fsRef.current;
    for (const p of path) {
      if (curr && typeof curr === 'object' && p in curr) {
        curr = curr[p];
      } else {
        return null;
      }
    }
    return curr;
  };

  const COMMANDS: Record<string, string | ((args: string[]) => string)> = {
    help: `Available commands:
  help      - Show this help message
  about     - About ${profile.name}
  projects  - List projects
  skills    - List skills
  contact   - Show contact info
  open      - Open an app (e.g., open stream)
  clear     - Clear terminal
  whoami    - Display current user
  
  File System:
  ls        - List directory contents
  cd <dir>  - Change directory
  pwd       - Print working directory
  cat <file>- Read file content
  mkdir <dir>- Create directory
  touch <file>- Create empty file
  
  System:
  ps        - List running applications
  kill <id> - Close application by ID
  sysinfo   - Display system information`,
    
    about: `Hi, I'm ${profile.name}.\n${profile.headline}\n${profile.about}`,
    
    projects: projects.map((p, i) => `${i + 1}. ${p.name} (${p.tech})`).join('\n') + `\nType 'open stream' to see them visually!`,

    skills: skills.map(s => `${s.title}: ${s.skills}`).join('\n'),

    contact: `Email: ${contact.email}\nLinkedIn: ${contact.linkedin}\nGitHub: ${contact.github}`,
  };

  const [history, setHistory] = useState<{ command: string; output: string; path: string }[]>([
    { command: '', output: `Welcome to ${profile.name} OS Terminal v1.1.0\nType "help" for a list of commands.`, path: `~` }
  ]);
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const getDisplayPath = (path: string[]) => {
    const pathStr = '/' + path.join('/');
    const homePrefix = `/home/${defaultUser}`;
    if (pathStr.startsWith(homePrefix)) {
      return '~' + pathStr.slice(homePrefix.length);
    }
    return pathStr;
  };

  const handleCommand = (cmd: string) => {
    const args = cmd.trim().split(/\s+/);
    const command = args[0].toLowerCase();
    const currentDisplayPath = getDisplayPath(cwd);

    if (!command) return;

    if (command === 'clear') {
      setHistory([]);
      setInput('');
      return;
    }

    let output = '';

    switch (command) {
      case 'whoami':
        output = userName || 'guest';
        break;
      case 'pwd':
        output = '/' + cwd.join('/');
        break;
      case 'ls': {
        const dir = getDir(cwd);
        if (dir && typeof dir === 'object') {
          output = Object.keys(dir).sort().map(k => {
            return typeof dir[k] === 'object' ? `${k}/` : k;
          }).join('  ');
          if (!output) output = '(empty directory)';
        } else {
          output = 'Error: Not a directory';
        }
        break;
      }
      case 'cd': {
        const target = args[1];
        if (!target || target === '~') {
          setCwd(['home', defaultUser]);
        } else if (target === '..') {
          if (cwd.length > 0) setCwd(cwd.slice(0, -1));
        } else if (target === '/') {
          setCwd([]);
        } else {
          const newPath = [...cwd, target];
          const dir = getDir(newPath);
          if (dir && typeof dir === 'object') {
            setCwd(newPath);
          } else if (dir !== null) {
            output = `cd: ${target}: Not a directory`;
          } else {
            output = `cd: ${target}: No such file or directory`;
          }
        }
        break;
      }
      case 'cat': {
        const target = args[1];
        if (!target) {
          output = 'cat: missing operand';
        } else {
          const file = getDir([...cwd, target]);
          if (typeof file === 'string') {
            output = file;
          } else if (file !== null) {
            output = `cat: ${target}: Is a directory`;
          } else {
            output = `cat: ${target}: No such file or directory`;
          }
        }
        break;
      }
      case 'mkdir': {
        const target = args[1];
        if (!target) {
          output = 'mkdir: missing operand';
        } else {
          const dir = getDir(cwd);
          if (dir && typeof dir === 'object') {
            if (target in dir) {
              output = `mkdir: cannot create directory '${target}': File exists`;
            } else {
              dir[target] = {};
            }
          }
        }
        break;
      }
      case 'touch': {
        const target = args[1];
        if (!target) {
          output = 'touch: missing operand';
        } else {
          const dir = getDir(cwd);
          if (dir && typeof dir === 'object') {
            if (!(target in dir)) {
              dir[target] = '';
            }
          }
        }
        break;
      }
      case 'ps': {
        if (windows.length === 0) {
          output = 'No running applications.';
        } else {
          output = 'PID\tAPP_ID\t\tSTATUS\t\tTITLE\n';
          output += windows.map((w, i) => 
            `${i + 1000}\t${w.id.padEnd(12)}\t${w.isMinimized ? 'MINIMIZED' : 'RUNNING'}\t${w.title}`
          ).join('\n');
        }
        break;
      }
      case 'kill': {
        const target = args[1];
        if (!target) {
          output = 'kill: missing operand (provide APP_ID)';
        } else {
          const win = windows.find(w => w.id === target);
          if (win) {
            closeWindow(win.id);
            output = `[${target}] terminated.`;
          } else {
            output = `kill: cannot find process with APP_ID '${target}'`;
          }
        }
        break;
      }
      case 'sysinfo': {
        const memory = (performance as any)?.memory;
        const memStr = memory ? `\nMemory Used: ${Math.round(memory.usedJSHeapSize / 1024 / 1024)} MB / ${Math.round(memory.jsHeapSizeLimit / 1024 / 1024)} MB` : '';
        output = `OS: SahilOS v1.0.0 (Web)
Host: ${navigator.userAgent}
Resolution: ${window.innerWidth}x${window.innerHeight}
Running Apps: ${windows.length}${memStr}`;
        break;
      }
      case 'open': {
        const app = args[1];
        const validApps = ['stream', 'search', 'resume', 'contact', 'about', 'browser', 'calculator', 'clock', 'calendar', 'settings'];
        if (validApps.includes(app)) {
          openWindow(app as any, app.charAt(0).toUpperCase() + app.slice(1));
          output = `Opening ${app}...`;
        } else {
          output = `App '${app}' not found. Valid apps: ${validApps.join(', ')}`;
        }
        break;
      }
      default: {
        const cmdOutput = COMMANDS[command];
        output = typeof cmdOutput === 'function' ? cmdOutput(args.slice(1)) : (cmdOutput || `Command not found: ${command}. Type "help" for available commands.`);
      }
    }
    
    setHistory(prev => [...prev, { command: cmd, output, path: currentDisplayPath }]);
    setInput('');
  };

  return (
    <div className="h-full w-full bg-[#1e1e1e] text-[#d4d4d4] font-mono p-4 overflow-y-auto text-sm" onClick={() => document.getElementById('terminal-input')?.focus()}>
      {history.map((entry, i) => (
        <div key={i} className="mb-4">
          {entry.command && (
            <div className="flex items-center gap-2 text-green-400 mb-1 flex-wrap">
              <span>{userName || 'user'}@sahil-os:{entry.path}$</span>
              <span className="text-white">{entry.command}</span>
            </div>
          )}
          <div className="whitespace-pre-wrap text-gray-300">{entry.output}</div>
        </div>
      ))}
      
      <div className="flex items-center gap-2 text-green-400 flex-wrap">
        <span>{userName || 'user'}@sahil-os:{getDisplayPath(cwd)}$</span>
        <input
          id="terminal-input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleCommand(input);
          }}
          className="flex-1 bg-transparent outline-none text-white min-w-[200px]"
          autoFocus
          autoComplete="off"
          spellCheck="false"
        />
      </div>
      <div ref={bottomRef} />
    </div>
  );
}
