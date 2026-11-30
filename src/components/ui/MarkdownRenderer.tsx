/**
 * MarkdownRenderer Component
 * Enhanced Markdown rendering with syntax highlighting and rich features
 */

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import { type Components } from 'react-markdown';

interface MarkdownRendererProps {
  content: string;
  className?: string;
}

export function MarkdownRenderer({ content, className = '' }: MarkdownRendererProps) {
  const components: Components = {
    // Headers
    h1: ({ children }) => (
      <h1 className="text-4xl font-bold text-white mt-8 mb-4 pb-2 border-b-2 border-purple-500/30">
        {children}
      </h1>
    ),
    h2: ({ children }) => (
      <h2 className="text-3xl font-bold text-white mt-6 mb-3 pb-1 border-b border-cyan-500/20">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="text-2xl font-semibold text-white mt-5 mb-2">
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4 className="text-xl font-semibold text-gray-200 mt-4 mb-2">
        {children}
      </h4>
    ),
    h5: ({ children }) => (
      <h5 className="text-lg font-semibold text-gray-300 mt-3 mb-2">
        {children}
      </h5>
    ),
    h6: ({ children }) => (
      <h6 className="text-base font-semibold text-gray-400 mt-2 mb-1">
        {children}
      </h6>
    ),

    // Paragraphs
    p: ({ children }) => (
      <p className="text-gray-300 mb-4 leading-relaxed">
        {children}
      </p>
    ),

    // Lists
    ul: ({ children }) => (
      <ul className="list-disc list-inside mb-4 space-y-1 text-gray-300">
        {children}
      </ul>
    ),
    ol: ({ children }) => (
      <ol className="list-decimal list-inside mb-4 space-y-1 text-gray-300">
        {children}
      </ol>
    ),
    li: ({ children }) => (
      <li className="ml-4">
        {children}
      </li>
    ),

    // Links
    a: ({ href, children }) => (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-cyan-400 hover:text-cyan-300 underline decoration-cyan-500/50 hover:decoration-cyan-400 transition-colors"
      >
        {children}
      </a>
    ),

    // Inline code
    code: ({ children, className }) => {
      const isInline = !className;
      
      if (isInline) {
        return (
          <code className="px-1.5 py-0.5 bg-gray-800 text-cyan-400 rounded text-sm font-mono border border-cyan-500/20">
            {children}
          </code>
        );
      }

      // Code block
      const language = className?.replace('language-', '') || 'text';
      
      return (
        <div className="my-4 rounded-lg overflow-hidden border border-gray-700 bg-gray-950">
          <div className="flex items-center justify-between px-4 py-2 bg-gray-900 border-b border-gray-800">
            <span className="text-xs text-gray-400 font-mono uppercase">{language}</span>
          </div>
          <pre className="p-4 overflow-x-auto scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
            <code className="text-sm font-mono text-green-400 leading-relaxed">
              {children}
            </code>
          </pre>
        </div>
      );
    },

    // Blockquote
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-purple-500 pl-4 py-2 my-4 bg-purple-900/10 italic text-gray-300">
        {children}
      </blockquote>
    ),

    // Horizontal rule
    hr: () => (
      <hr className="my-6 border-t border-gray-700" />
    ),

    // Strong (bold)
    strong: ({ children }) => (
      <strong className="font-bold text-white">
        {children}
      </strong>
    ),

    // Emphasis (italic)
    em: ({ children }) => (
      <em className="italic text-gray-200">
        {children}
      </em>
    ),

    // Tables
    table: ({ children }) => (
      <div className="my-4 overflow-x-auto rounded-lg border border-gray-700">
        <table className="min-w-full divide-y divide-gray-700">
          {children}
        </table>
      </div>
    ),
    thead: ({ children }) => (
      <thead className="bg-gray-900">
        {children}
      </thead>
    ),
    tbody: ({ children }) => (
      <tbody className="bg-gray-950 divide-y divide-gray-800">
        {children}
      </tbody>
    ),
    tr: ({ children }) => (
      <tr className="hover:bg-gray-800/50 transition-colors">
        {children}
      </tr>
    ),
    th: ({ children }) => (
      <th className="px-4 py-3 text-left text-xs font-semibold text-cyan-400 uppercase tracking-wider">
        {children}
      </th>
    ),
    td: ({ children }) => (
      <td className="px-4 py-3 text-sm text-gray-300">
        {children}
      </td>
    ),

    // Task list (GFM)
    input: ({ checked, type }) => {
      if (type === 'checkbox') {
        return (
          <input
            type="checkbox"
            checked={checked}
            readOnly
            className="mr-2 accent-purple-500"
          />
        );
      }
      return <input type={type} />;
    },

    // Images
    img: ({ src, alt }) => (
      <img
        src={src}
        alt={alt}
        className="max-w-full h-auto rounded-lg my-4 border border-gray-700"
      />
    ),
  };

  return (
    <div className={`markdown-body ${className}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw]}
        components={components}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
