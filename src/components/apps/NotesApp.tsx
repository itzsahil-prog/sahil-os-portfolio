import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Plus,
  Trash2,
  Save,
  FileText,
  Search,
  Eye,
  Code,
  Download,
  Copy,
  Check,
} from 'lucide-react';
import { CyberCard } from '../ui/CyberCard';
import { CyberButton } from '../ui/CyberButton';
import { CyberBadge } from '../ui/CyberBadge';

interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
  tags: string[];
}

const DEFAULT_NOTES: Note[] = [
  {
    id: '1',
    title: 'Welcome to SAHIL OS Notes',
    content: `# Welcome! 👋

This is a **Markdown-powered** notes app built into SAHIL OS.

## Features
- ✅ Markdown support
- ✅ Live preview
- ✅ Local storage persistence
- ✅ Search functionality
- ✅ Tag organization

## Example Code
\`\`\`javascript
function greet(name) {
  return \`Hello, \${name}!\`;
}
\`\`\`

Try editing or creating a new note!`,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date(),
    tags: ['welcome', 'tutorial'],
  },
  {
    id: '2',
    title: 'Portfolio Ideas',
    content: `# Portfolio Enhancement Ideas

## Completed ✅
- Interactive desktop OS experience
- WhatsApp chat simulation
- Weather app with live data
- Maps integration
- Music player

## Future Plans
- Blog integration
- Project case studies
- Testimonials section
- Analytics dashboard`,
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date(),
    tags: ['portfolio', 'ideas'],
  },
];

export function NotesApp() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [editMode, setEditMode] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSaved, setIsSaved] = useState(true);
  const [copied, setCopied] = useState(false);

  // Load notes from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('sahil-os-notes');
    if (stored) {
      const parsed = JSON.parse(stored);
      const withDates = parsed.map((note: any) => ({
        ...note,
        createdAt: new Date(note.createdAt),
        updatedAt: new Date(note.updatedAt),
      }));
      setNotes(withDates);
      setSelectedNote(withDates[0] || null);
    } else {
      setNotes(DEFAULT_NOTES);
      setSelectedNote(DEFAULT_NOTES[0]);
    }
  }, []);

  // Save notes to localStorage
  useEffect(() => {
    if (notes.length > 0) {
      localStorage.setItem('sahil-os-notes', JSON.stringify(notes));
    }
  }, [notes]);

  const handleCreateNote = () => {
    const newNote: Note = {
      id: Date.now().toString(),
      title: 'Untitled Note',
      content: '# New Note\n\nStart writing here...',
      createdAt: new Date(),
      updatedAt: new Date(),
      tags: [],
    };
    setNotes([newNote, ...notes]);
    setSelectedNote(newNote);
    setIsSaved(false);
    setEditMode(true);
  };

  const handleDeleteNote = (id: string) => {
    setNotes(notes.filter((note) => note.id !== id));
    if (selectedNote?.id === id) {
      setSelectedNote(notes[0] || null);
    }
  };

  const handleUpdateNote = (updates: Partial<Note>) => {
    if (!selectedNote) return;

    const updatedNotes = notes.map((note) =>
      note.id === selectedNote.id
        ? { ...note, ...updates, updatedAt: new Date() }
        : note
    );
    setNotes(updatedNotes);
    setSelectedNote({ ...selectedNote, ...updates, updatedAt: new Date() });
    setIsSaved(false);
  };

  const handleSave = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handleCopyToClipboard = () => {
    if (selectedNote) {
      navigator.clipboard.writeText(selectedNote.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    if (!selectedNote) return;
    const blob = new Blob([selectedNote.content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selectedNote.title}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  // Simple markdown renderer
  const renderMarkdown = (content: string) => {
    return content
      .split('\n')
      .map((line, i) => {
        // Headers
        if (line.startsWith('# ')) {
          return (
            <h1 key={i} className="text-3xl font-bold text-white mt-6 mb-4">
              {line.slice(2)}
            </h1>
          );
        }
        if (line.startsWith('## ')) {
          return (
            <h2 key={i} className="text-2xl font-bold text-white mt-5 mb-3">
              {line.slice(3)}
            </h2>
          );
        }
        if (line.startsWith('### ')) {
          return (
            <h3 key={i} className="text-xl font-bold text-white mt-4 mb-2">
              {line.slice(4)}
            </h3>
          );
        }

        // Code blocks
        if (line.startsWith('```')) {
          return <div key={i} className="my-2" />;
        }

        // Lists
        if (line.startsWith('- ')) {
          return (
            <li key={i} className="text-gray-300 ml-4 mb-1">
              {line.slice(2).replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}
            </li>
          );
        }

        // Bold
        const withBold = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        // Inline code
        const withCode = withBold.replace(
          /`(.*?)`/g,
          '<code class="px-1.5 py-0.5 bg-gray-800 text-cyan-400 rounded text-sm font-mono">$1</code>'
        );

        // Empty lines
        if (line.trim() === '') {
          return <div key={i} className="h-4" />;
        }

        return (
          <p
            key={i}
            className="text-gray-300 mb-2"
            dangerouslySetInnerHTML={{ __html: withCode }}
          />
        );
      });
  };

  return (
    <div className="h-full flex bg-gray-900">
      {/* Sidebar - Notes List */}
      <div className="w-80 border-r border-gray-800 flex flex-col bg-gray-900/95">
        {/* Search */}
        <div className="p-4 border-b border-gray-800">
          <div className="relative mb-3">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search notes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm focus:outline-none focus:border-cyan-500 transition-colors"
            />
          </div>
          <CyberButton onClick={handleCreateNote} variant="primary" className="w-full gap-2">
            <Plus className="w-4 h-4" />
            New Note
          </CyberButton>
        </div>

        {/* Notes List */}
        <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
          <AnimatePresence mode="popLayout">
            {filteredNotes.map((note) => (
              <motion.button
                key={note.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                onClick={() => setSelectedNote(note)}
                className={`w-full text-left p-4 border-b border-gray-800 transition-colors ${
                  selectedNote?.id === note.id
                    ? 'bg-cyan-900/20 border-l-4 border-l-cyan-500'
                    : 'hover:bg-gray-800/50'
                }`}
              >
                <h3 className="font-semibold text-white mb-1 truncate">{note.title}</h3>
                <p className="text-sm text-gray-400 line-clamp-2 mb-2">
                  {note.content.slice(0, 100)}...
                </p>
                <div className="flex items-center gap-2 flex-wrap">
                  {note.tags.map((tag) => (
                    <CyberBadge key={tag} variant="info" className="text-[10px]">
                      {tag}
                    </CyberBadge>
                  ))}
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  {note.updatedAt.toLocaleDateString()}
                </p>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Editor/Preview Area */}
      {selectedNote ? (
        <div className="flex-1 flex flex-col">
          {/* Toolbar */}
          <div className="flex items-center justify-between p-4 border-b border-gray-800 bg-gray-900/95">
            <input
              type="text"
              value={selectedNote.title}
              onChange={(e) => handleUpdateNote({ title: e.target.value })}
              className="text-xl font-bold bg-transparent border-none outline-none text-white flex-1"
            />
            <div className="flex items-center gap-2">
              <CyberButton
                variant={editMode ? 'primary' : 'ghost'}
                onClick={() => setEditMode(true)}
                className="gap-2"
              >
                <Code className="w-4 h-4" />
                Edit
              </CyberButton>
              <CyberButton
                variant={!editMode ? 'primary' : 'ghost'}
                onClick={() => setEditMode(false)}
                className="gap-2"
              >
                <Eye className="w-4 h-4" />
                Preview
              </CyberButton>
              <div className="w-px h-6 bg-gray-700" />
              <CyberButton onClick={handleCopyToClipboard} variant="ghost">
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </CyberButton>
              <CyberButton onClick={handleDownload} variant="ghost">
                <Download className="w-4 h-4" />
              </CyberButton>
              <CyberButton onClick={handleSave} variant="primary" className="gap-2">
                <Save className="w-4 h-4" />
                {isSaved ? 'Saved' : 'Save'}
              </CyberButton>
              <CyberButton
                onClick={() => handleDeleteNote(selectedNote.id)}
                variant="danger"
              >
                <Trash2 className="w-4 h-4" />
              </CyberButton>
            </div>
          </div>

          {/* Content Area */}
          <div className="flex-1 overflow-hidden">
            <AnimatePresence mode="wait">
              {editMode ? (
                <motion.textarea
                  key="edit"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  value={selectedNote.content}
                  onChange={(e) => handleUpdateNote({ content: e.target.value })}
                  className="w-full h-full p-6 bg-gray-950 text-gray-100 font-mono text-sm resize-none outline-none scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent"
                  placeholder="Start writing... (Markdown supported)"
                />
              ) : (
                <motion.div
                  key="preview"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full overflow-y-auto scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent p-6 bg-gray-900 prose prose-invert max-w-none"
                >
                  {renderMarkdown(selectedNote.content)}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between px-6 py-3 border-t border-gray-800 bg-gray-900/95 text-xs text-gray-500">
            <span>
              Created: {selectedNote.createdAt.toLocaleDateString()} •
              Updated: {selectedNote.updatedAt.toLocaleTimeString()}
            </span>
            <span>
              {selectedNote.content.split(/\s+/).length} words •
              {selectedNote.content.length} characters
            </span>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center bg-gray-950">
          <div className="text-center space-y-4">
            <FileText className="w-16 h-16 text-gray-600 mx-auto" />
            <p className="text-gray-400">Select a note or create a new one</p>
            <CyberButton onClick={handleCreateNote} variant="primary" className="gap-2">
              <Plus className="w-4 h-4" />
              Create Note
            </CyberButton>
          </div>
        </div>
      )}
    </div>
  );
}
