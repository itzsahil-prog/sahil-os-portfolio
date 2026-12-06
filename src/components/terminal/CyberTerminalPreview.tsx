import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Terminal as TerminalIcon } from 'lucide-react';

const welcomeMessages = [
  '$ Welcome to SAHIL OS v2.0.0',
  '$ Initializing cyberpunk interface...',
  '$ Loading developer portfolio...',
  '$ System ready. Type "help" for available commands.',
  '',
];

const availableCommands = [
  { cmd: 'about', desc: 'Learn more about me' },
  { cmd: 'projects', desc: 'View my projects' },
  { cmd: 'skills', desc: 'Display technical skills' },
  { cmd: 'contact', desc: 'Get in touch' },
  { cmd: 'clear', desc: 'Clear terminal' },
];

export function CyberTerminalPreview() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState<string[]>(welcomeMessages);
  const [currentLine, setCurrentLine] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalContainerRef = useRef<HTMLDivElement>(null);

  // Type animation for welcome message
  useEffect(() => {
    if (currentLine < welcomeMessages.length) {
      const timer = setTimeout(() => {
        setCurrentLine(currentLine + 1);
      }, 400);
      return () => clearTimeout(timer);
    } else {
      setIsTyping(false);
    }
  }, [currentLine]);

  // Auto-scroll only inside terminal container
  useEffect(() => {
    if (terminalContainerRef.current) {
      terminalContainerRef.current.scrollTop = terminalContainerRef.current.scrollHeight;
    }
  }, [output, currentLine]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const command = input.trim().toLowerCase();
    const newOutput = [...output, `$ ${input}`];

    switch (command) {
      case 'help':
        newOutput.push('', 'Available commands:', '');
        availableCommands.forEach(({ cmd, desc }) => {
          newOutput.push(`  ${cmd.padEnd(12)} - ${desc}`);
        });
        newOutput.push('');
        break;
      
      case 'about':
        newOutput.push(
          '',
          'Full-Stack Developer passionate about creating',
          'innovative solutions with modern technologies.',
          'Specializing in React, TypeScript, and Node.js.',
          ''
        );
        break;
      
      case 'projects':
        newOutput.push(
          '',
          'Featured Projects:',
          '  • Project Alpha - E-commerce platform',
          '  • Project Beta - Real-time chat application',
          '  • Project Gamma - AI-powered dashboard',
          '',
          'Scroll down to see full project showcase!',
          ''
        );
        break;
      
      case 'skills':
        newOutput.push(
          '',
          'Technical Skills:',
          '  Frontend: React, TypeScript, Next.js, Tailwind CSS',
          '  Backend: Node.js, Express, Firebase, PostgreSQL',
          '  Tools: Git, Docker, VS Code, Figma',
          ''
        );
        break;
      
      case 'contact':
        newOutput.push(
          '',
          'Let\'s connect!',
          '  Email: contact@sahilos.dev',
          '  GitHub: github.com/itzsahil-prog',
          '  LinkedIn: linkedin.com/in/sahil-goyal',
          '',
          'Or scroll to the contact section below.',
          ''
        );
        break;
      
      case 'clear':
        setOutput(['$ Terminal cleared', '']);
        setInput('');
        return;
      
      default:
        newOutput.push(`Command not found: ${command}`, 'Type "help" for available commands.', '');
    }

    setOutput(newOutput);
    setInput('');
  };

  return (
    <motion.div
      className="cyber-glass rounded-lg overflow-hidden border border-cyber-lime/30 shadow-[0_0_30px_rgba(57,255,20,0.1)]"
      whileHover={{ 
        boxShadow: '0 0 40px rgba(57,255,20,0.2)',
        borderColor: 'rgba(57,255,20,0.5)' 
      }}
      transition={{ duration: 0.3 }}
    >
      {/* Terminal header */}
      <div className="bg-cyber-charcoal border-b border-cyber-lime/20 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <TerminalIcon className="w-4 h-4 text-cyber-lime" />
          <span className="font-cyber-mono text-sm text-cyber-lime">terminal@sahilos:~</span>
        </div>
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-cyber-magenta/50 hover:bg-cyber-magenta transition-colors cursor-pointer" />
          <div className="w-3 h-3 rounded-full bg-cyber-blue/50 hover:bg-cyber-blue transition-colors cursor-pointer" />
          <div className="w-3 h-3 rounded-full bg-cyber-lime/50 hover:bg-cyber-lime transition-colors cursor-pointer" />
        </div>
      </div>
      
      {/* Terminal content */}
      <div 
        ref={terminalContainerRef}
        className="p-4 h-80 overflow-y-auto font-cyber-mono text-sm bg-black/50"
        onClick={() => inputRef.current?.focus()}
      >
        {/* Output */}
        <div className="space-y-1">
          {(isTyping ? output.slice(0, currentLine) : output).map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2, delay: i * 0.05 }}
              className={`${
                line.startsWith('$') 
                  ? 'text-cyber-lime' 
                  : line.startsWith('  •') || line.startsWith('  ')
                  ? 'text-gray-400'
                  : 'text-gray-300'
              }`}
            >
              {line || '\u00A0'}
            </motion.div>
          ))}
        </div>
        
        {/* Input line */}
        {!isTyping && (
          <form onSubmit={handleSubmit} className="flex items-center gap-2 mt-2">
            <span className="text-cyber-lime">$</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-transparent border-none outline-none text-gray-300 placeholder-gray-600"
              placeholder="Type 'help' for commands..."
            />
            <motion.span
              className="inline-block w-2 h-4 bg-cyber-lime"
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.8, repeat: Infinity }}
            />
          </form>
        )}
      </div>
    </motion.div>
  );
}
