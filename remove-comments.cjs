const fs = require('fs');
const path = require('path');

const filesToProcess = [
  // API files
  'api/chat.ts',
  'api/lib/gemini.ts',
  'api/lib/portfolioContext.ts',
  'api/lib/rateLimit.ts',
  'api/lib/validation.ts',
  
  // Config files
  'vite.config.ts',
  'tailwind.config.ts',
  'eslint.config.js',
  
  // Source files will be added dynamically
];

const srcDir = 'src';

function getAllSourceFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      getAllSourceFiles(filePath, fileList);
    } else if (/\.(ts|tsx|js|jsx)$/.test(file)) {
      fileList.push(filePath);
    }
  });
  
  return fileList;
}

function shouldPreserveComment(comment, context) {
  const trimmed = comment.trim();
  
  // Preserve triple-slash directives
  if (trimmed.startsWith('/// <reference')) {
    return true;
  }
  
  // Preserve eslint/ts directives
  if (trimmed.match(/^\/\/\s*(@ts-|eslint-disable|@ts-expect-error|@ts-ignore)/)) {
    return true;
  }
  
  // Preserve JSDoc for exports and public APIs
  if (comment.match(/^\/\*\*[\s\S]*?\*\/$/) && context.isBeforeExport) {
    return true;
  }
  
  // Preserve license headers (at top of file)
  if (context.isTopOfFile && (
    trimmed.includes('license') ||
    trimmed.includes('copyright') ||
    trimmed.includes('MIT') ||
    trimmed.includes('Apache')
  )) {
    return true;
  }
  
  return false;
}

function removeComments(code, filePath) {
  let result = '';
  let i = 0;
  let lineNumber = 1;
  let isTopOfFile = true;
  
  while (i < code.length) {
    // Check if next token is an export
    const remaining = code.slice(i);
    const isBeforeExport = /^\s*(export|public|protected|private)/.test(remaining);
    
    // Single-line comment
    if (code[i] === '/' && code[i + 1] === '/') {
      const commentStart = i;
      i += 2;
      let comment = '//';
      
      while (i < code.length && code[i] !== '\n') {
        comment += code[i];
        i++;
      }
      
      const context = {
        isTopOfFile: lineNumber <= 5,
        isBeforeExport,
        lineNumber
      };
      
      if (shouldPreserveComment(comment, context)) {
        result += comment;
      }
      
      if (i < code.length && code[i] === '\n') {
        result += '\n';
        lineNumber++;
        i++;
      }
      
      isTopOfFile = false;
      continue;
    }
    
    // Multi-line comment
    if (code[i] === '/' && code[i + 1] === '*') {
      const commentStart = i;
      let comment = '';
      
      while (i < code.length) {
        comment += code[i];
        if (code[i] === '\n') lineNumber++;
        
        if (code[i] === '*' && code[i + 1] === '/') {
          comment += code[i + 1];
          i += 2;
          break;
        }
        i++;
      }
      
      const context = {
        isTopOfFile: lineNumber <= 10,
        isBeforeExport,
        lineNumber
      };
      
      if (shouldPreserveComment(comment, context)) {
        result += comment;
      } else {
        // Preserve newlines to maintain line structure
        const newlines = (comment.match(/\n/g) || []).length;
        for (let j = 0; j < newlines; j++) {
          result += '\n';
        }
      }
      
      isTopOfFile = false;
      continue;
    }
    
    // String literals - preserve everything inside
    if (code[i] === '"' || code[i] === "'" || code[i] === '`') {
      const quote = code[i];
      result += code[i];
      i++;
      
      while (i < code.length) {
        if (code[i] === '\\' && i + 1 < code.length) {
          result += code[i] + code[i + 1];
          i += 2;
          continue;
        }
        
        if (code[i] === '\n') lineNumber++;
        result += code[i];
        
        if (code[i] === quote) {
          i++;
          break;
        }
        i++;
      }
      continue;
    }
    
    // Regular character
    if (code[i] === '\n') {
      lineNumber++;
      if (result.trim() !== '') {
        isTopOfFile = false;
      }
    }
    
    result += code[i];
    i++;
  }
  
  // Remove excessive blank lines (more than 2 consecutive)
  result = result.replace(/\n{4,}/g, '\n\n\n');
  
  return result;
}

function processFile(filePath) {
  try {
    const fullPath = path.resolve(filePath);
    
    if (!fs.existsSync(fullPath)) {
      console.log(`⏭️  Skipped (not found): ${filePath}`);
      return { processed: false, skipped: true };
    }
    
    const originalContent = fs.readFileSync(fullPath, 'utf8');
    const newContent = removeComments(originalContent, filePath);
    
    // Only write if content changed
    if (originalContent !== newContent) {
      fs.writeFileSync(fullPath, newContent, 'utf8');
      console.log(`✅ Processed: ${filePath}`);
      return { processed: true, modified: true };
    } else {
      console.log(`⏭️  No changes: ${filePath}`);
      return { processed: true, modified: false };
    }
  } catch (error) {
    console.error(`❌ Error processing ${filePath}:`, error.message);
    return { processed: false, error: true };
  }
}

console.log('🚀 Starting comment removal...\n');

// Get all source files
const srcFiles = getAllSourceFiles(srcDir);
const allFiles = [...filesToProcess, ...srcFiles];

let stats = {
  total: allFiles.length,
  modified: 0,
  skipped: 0,
  errors: 0
};

allFiles.forEach(file => {
  const result = processFile(file);
  if (result.modified) stats.modified++;
  if (result.skipped) stats.skipped++;
  if (result.error) stats.errors++;
});

console.log('\n📊 Summary:');
console.log(`Total files: ${stats.total}`);
console.log(`Modified: ${stats.modified}`);
console.log(`Skipped: ${stats.skipped}`);
console.log(`Errors: ${stats.errors}`);
console.log('\n✨ Comment removal complete!');
