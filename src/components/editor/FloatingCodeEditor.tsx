import { motion } from 'motion/react';
import { Code2 } from 'lucide-react';

interface CodeSnippet {
  language: string;
  code: string;
  title?: string;
  filename?: string;
}

export function FloatingCodeEditor({ snippet }: { snippet: CodeSnippet }) {
  const { language, code, title, filename } = snippet;
  
  // Syntax highlighting with simple color coding
  const highlightCode = (code: string) => {
    return code
      .split('\n')
      .map((line, i) => {
        // Simple keyword highlighting
        let highlighted = line;
        
        // Keywords (cyan)
        const keywords = ['const', 'let', 'var', 'function', 'return', 'import', 'export', 'default', 'from', 'interface', 'type'];
        keywords.forEach(keyword => {
          highlighted = highlighted.replace(
            new RegExp(`\\b${keyword}\\b`, 'g'),
            `<span class="text-cyber-blue">${keyword}</span>`
          );
        });
        
        // Strings (green)
        highlighted = highlighted.replace(
          /(['"`])(.*?)\1/g,
          '<span class="text-green-400">$1$2$1</span>'
        );
        
        // Comments (gray)
        highlighted = highlighted.replace(
          /(\/\/.*$)/g,
          '<span class="text-gray-500">$1</span>'
        );
        
        return (
          <div key={i} className="flex">
            <span className="text-gray-600 select-none w-10 text-right pr-4 flex-shrink-0">
              {i + 1}
            </span>
            <span dangerouslySetInnerHTML={{ __html: highlighted || '\u00A0' }} />
          </div>
        );
      });
  };

  return (
    <motion.div
      className="cyber-glass rounded-lg overflow-hidden border border-cyber-blue/30 shadow-[0_0_20px_rgba(0,217,255,0.1)]"
      whileHover={{ 
        y: -4, 
        boxShadow: '0 0 40px rgba(0,217,255,0.3)',
        borderColor: 'rgba(0,217,255,0.5)'
      }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
    >
      {/* Editor header with file name */}
      <div className="bg-cyber-charcoal border-b border-cyber-blue/20 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Code2 className="w-4 h-4 text-cyber-blue" />
          <span className="font-cyber-mono text-sm text-cyber-blue">
            {filename || title || `snippet.${language}`}
          </span>
        </div>
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-cyber-magenta/50 hover:bg-cyber-magenta transition-colors cursor-pointer" />
          <div className="w-3 h-3 rounded-full bg-cyber-blue/50 hover:bg-cyber-blue transition-colors cursor-pointer" />
          <div className="w-3 h-3 rounded-full bg-cyber-lime/50 hover:bg-cyber-lime transition-colors cursor-pointer" />
        </div>
      </div>
      
      {/* Code content with syntax highlighting */}
      <div className="bg-black/50 p-4 overflow-x-auto max-h-96">
        <pre className="font-cyber-mono text-sm text-gray-300 leading-relaxed">
          {highlightCode(code)}
        </pre>
      </div>
    </motion.div>
  );
}
