# Contributing to SAHIL OS

Thank you for your interest in contributing to SAHIL OS! This document provides guidelines and instructions for contributing to the project.

---

## 🎯 Table of Contents

- [Welcome](#welcome)
- [Project Structure](#project-structure)
- [Development Workflow](#development-workflow)
- [Code Style Guide](#code-style-guide)
- [Component Patterns](#component-patterns)
- [Testing Requirements](#testing-requirements)
- [Pull Request Process](#pull-request-process)
- [Reporting Bugs](#reporting-bugs)
- [Feature Requests](#feature-requests)
- [Code of Conduct](#code-of-conduct)

---

## Welcome

We love contributions from the community! Whether you're fixing bugs, adding features, improving documentation, or suggesting ideas, your contributions are valuable.

**Ways to contribute:**
- 🐛 Report bugs
- ✨ Suggest new features or apps
- 📝 Improve documentation
- 🧪 Write tests
- 🎨 Enhance UI/UX
- ⚡ Optimize performance
- ♿ Improve accessibility

---

## Project Structure

Understanding the project structure will help you navigate the codebase:

```
sahil-os-portfolio/
├── api/                      # Vercel serverless functions
│   ├── chat.ts              # AI chatbot endpoint
│   ├── csrf-token.ts        # CSRF token generation
│   └── lib/                 # API utilities
├── src/
│   ├── components/
│   │   ├── apps/            # Desktop applications (24+ apps)
│   │   ├── os/              # OS core (Window, Desktop, etc.)
│   │   ├── effects/         # Visual effects (particles, gradients)
│   │   └── ui/              # Reusable UI components
│   ├── hooks/               # Custom React hooks
│   ├── lib/                 # Utility functions
│   ├── store/               # Zustand state management
│   │   ├── osStore.ts       # OS state (windows, theme, etc.)
│   │   └── portfolioStore.ts # Portfolio data
│   └── App.tsx              # Root component
├── tests/                   # Test files
│   ├── unit/               # Vitest unit tests
│   ├── e2e/                # Playwright E2E tests
│   └── accessibility/       # axe-core accessibility tests
├── public/                  # Static assets
└── docs/                    # Documentation
```

**Key files:**
- `src/App.tsx` - Main application component, app registry
- `src/store/osStore.ts` - Window management and OS state
- `src/components/os/Window.tsx` - Window wrapper component
- `api/chat.ts` - AI chatbot backend

---

## Development Workflow

### 1. Fork and Clone

```bash
# Fork the repository on GitHub first, then:
git clone https://github.com/YOUR_USERNAME/sahil-os-portfolio.git
cd sahil-os-portfolio
```

### 2. Create a Branch

```bash
# Create a feature branch
git checkout -b feature/your-feature-name

# Or a bugfix branch
git checkout -b fix/bug-description
```

**Branch naming conventions:**
- `feature/` - New features or enhancements
- `fix/` - Bug fixes
- `docs/` - Documentation updates
- `test/` - Test additions or improvements
- `refactor/` - Code refactoring
- `perf/` - Performance improvements

### 3. Install Dependencies

```bash
npm install
```

### 4. Set Up Environment

Create `.env.local` file:

```env
GEMINI_API_KEY=your_gemini_api_key
KV_REST_API_URL=your_upstash_redis_url
KV_REST_API_TOKEN=your_upstash_redis_token
```

### 5. Start Development Server

```bash
npm run dev
```

App will run at [http://localhost:3000](http://localhost:3000)

### 6. Make Changes

- Write clean, maintainable code
- Follow existing code style
- Add tests for new features
- Update documentation if needed

### 7. Test Your Changes

```bash
# Type check
npm run type-check

# Lint
npm run lint

# Run unit tests
npm test

# Run E2E tests
npm run test:e2e

# Check coverage
npm run test:coverage
```

### 8. Commit Your Changes

```bash
# Stage changes
git add .

# Commit with conventional commit message
git commit -m "feat: add new calculator app"
```

**Commit message format:**
```
<type>: <subject>

[optional body]
```

**Types:**
- `feat` - New feature
- `fix` - Bug fix
- `docs` - Documentation changes
- `style` - Code style changes (formatting, semicolons, etc.)
- `refactor` - Code refactoring
- `test` - Test additions or updates
- `chore` - Maintenance tasks (dependencies, build, etc.)
- `perf` - Performance improvements

**Examples:**
```bash
git commit -m "feat: add weather app with live data"
git commit -m "fix: resolve window drag issue on mobile"
git commit -m "docs: update API documentation"
git commit -m "test: add unit tests for osStore"
```

### 9. Push Changes

```bash
git push origin feature/your-feature-name
```

### 10. Submit Pull Request

Go to GitHub and create a Pull Request from your branch to `main`.

---

## Code Style Guide

### TypeScript Strict Mode

We enforce TypeScript strict mode. All code must:
- Have explicit types (no `any` without justification)
- Handle null/undefined cases
- Use type guards where appropriate

```typescript
// ❌ Bad
function getUser(id: any) {
  return users.find(u => u.id === id);
}

// ✅ Good
function getUser(id: string): User | undefined {
  return users.find(u => u.id === id);
}
```

### React 19 Patterns

Use modern React patterns:
- Functional components only (no class components)
- Hooks for state and side effects
- Avoid inline functions in JSX (use `useCallback`)

```typescript
// ❌ Bad
<button onClick={() => handleClick(id)}>Click</button>

// ✅ Good
const handleButtonClick = useCallback(() => {
  handleClick(id);
}, [id, handleClick]);

<button onClick={handleButtonClick}>Click</button>
```

### ESLint and Prettier

Code is automatically linted and formatted:

```bash
# Lint all files
npm run lint

# Auto-fix linting issues
npm run lint:fix
```

**ESLint rules we follow:**
- `no-console` - Avoid console.log in production (use logger)
- `react-hooks/rules-of-hooks` - Follow hooks rules
- `react-hooks/exhaustive-deps` - Complete dependency arrays
- `@typescript-eslint/no-explicit-any` - Avoid `any` type

### File Organization

```typescript
// 1. Imports (grouped and sorted)
import { useState, useEffect, useCallback } from 'react';
import { motion } from 'motion';
import { Loader } from 'lucide-react';

// 2. Types/Interfaces
interface MyComponentProps {
  title: string;
  onClose: () => void;
}

// 3. Component
export function MyComponent({ title, onClose }: MyComponentProps) {
  // 4. State
  const [loading, setLoading] = useState(false);
  
  // 5. Effects
  useEffect(() => {
    // ...
  }, []);
  
  // 6. Event handlers
  const handleClose = useCallback(() => {
    onClose();
  }, [onClose]);
  
  // 7. JSX
  return (
    <div>
      {/* ... */}
    </div>
  );
}
```

### Naming Conventions

- **Components:** PascalCase (`MyComponent.tsx`)
- **Functions:** camelCase (`getUserData`)
- **Constants:** UPPER_SNAKE_CASE (`MAX_RETRY_COUNT`)
- **Interfaces:** PascalCase with `I` prefix optional (`User` or `IUser`)
- **Types:** PascalCase (`UserRole`)
- **Files:** PascalCase for components, camelCase for utilities

```typescript
// ✅ Good naming
export function TerminalApp() { /* ... */ }
export const MAX_HISTORY_SIZE = 100;
export type WindowState = 'open' | 'minimized' | 'maximized';
```

---

## Component Patterns

### Functional Components

All components must be functional with TypeScript:

```typescript
import { useState } from 'react';

interface CalculatorAppProps {
  onClose: () => void;
}

export function CalculatorApp({ onClose }: CalculatorAppProps) {
  const [result, setResult] = useState<number>(0);
  
  return (
    <div className="p-4">
      <h1>Calculator</h1>
      {/* ... */}
    </div>
  );
}
```

### Using Hooks

#### State Management

```typescript
// Local state
const [count, setCount] = useState(0);

// Zustand store
import { useOSStore } from '@/store/osStore';

const { windows, openWindow, closeWindow } = useOSStore();
```

#### Effects

```typescript
useEffect(() => {
  // Setup
  const unsubscribe = subscribeToData();
  
  // Cleanup
  return () => unsubscribe();
}, [dependencies]);
```

#### Callbacks

```typescript
const handleClick = useCallback((id: string) => {
  // Handler logic
}, [dependencies]);
```

### Zustand Store Usage

```typescript
// Read from store
const theme = useOSStore(state => state.theme);

// Write to store
const { setTheme } = useOSStore();
setTheme('dark');

// Selector for performance
const windows = useOSStore(
  state => state.windows.filter(w => !w.isMinimized)
);
```

### Motion Animations

Use Motion (Framer Motion fork) for animations:

```typescript
import { motion } from 'motion';

<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  exit={{ opacity: 0, y: -20 }}
  transition={{ duration: 0.3 }}
>
  Content
</motion.div>
```

**Performance tip:** Use `transform` and `opacity` only (GPU-accelerated).

### Creating New Apps

To add a new desktop application:

1. **Create app component** in `src/components/apps/`:

```typescript
// src/components/apps/NewApp.tsx
export function NewApp() {
  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">New App</h2>
      {/* App content */}
    </div>
  );
}
```

2. **Register in App.tsx:**

```typescript
// src/App.tsx
import { NewApp } from './components/apps/NewApp';

const APPS = {
  // ...existing apps
  'new-app': NewApp,
};

// Add to desktop icons
const desktopIcons = [
  // ...existing icons
  {
    id: 'new-app',
    label: 'New App',
    icon: IconComponent,
  },
];
```

3. **Add window opening logic:**

```typescript
const handleIconDoubleClick = (appId: string) => {
  openWindow(appId, 'New App');
};
```

4. **Test the app:**
   - Opens correctly
   - Window can be dragged, resized, minimized, maximized, closed
   - Works on mobile

---

## Testing Requirements

### Unit Tests (Vitest)

Write tests for:
- Utility functions
- Store actions
- Component logic

```typescript
// tests/unit/osStore.test.ts
import { describe, it, expect } from 'vitest';
import { useOSStore } from '@/store/osStore';

describe('osStore', () => {
  it('should open a new window', () => {
    const { openWindow, windows } = useOSStore.getState();
    
    openWindow('terminal', 'Terminal');
    
    expect(windows).toHaveLength(1);
    expect(windows[0].appId).toBe('terminal');
  });
});
```

### E2E Tests (Playwright)

Write E2E tests for critical flows:

```typescript
// tests/e2e/desktop.spec.ts
import { test, expect } from '@playwright/test';

test('should open and close terminal app', async ({ page }) => {
  await page.goto('/');
  
  // Wait for boot and login
  await page.waitForSelector('[data-testid="desktop"]');
  
  // Double-click terminal icon
  await page.dblclick('[data-app-id="terminal"]');
  
  // Window should open
  await expect(page.locator('[data-window-id]')).toBeVisible();
  
  // Close window
  await page.click('[data-testid="close-button"]');
  
  // Window should close
  await expect(page.locator('[data-window-id]')).not.toBeVisible();
});
```

### Accessibility Tests

Add accessibility tests:

```typescript
// tests/accessibility/a11y.spec.ts
import { test, expect } from '@playwright/test';
import { injectAxe, checkA11y } from 'axe-playwright';

test('should have no accessibility violations', async ({ page }) => {
  await page.goto('/');
  await injectAxe(page);
  await checkA11y(page);
});
```

### Test Coverage

Maintain **60%+ code coverage**:

```bash
npm run test:coverage
```

**Coverage requirements:**
- Statements: 60%
- Branches: 60%
- Functions: 60%
- Lines: 60%

### Running Tests

```bash
# All unit tests
npm test

# Watch mode
npm test -- --watch

# Specific file
npm test -- osStore.test.ts

# E2E tests
npm run test:e2e

# E2E with UI
npm run test:e2e:ui

# Coverage report
npm run test:coverage
```

---

## Pull Request Process

### Before Submitting

Ensure your PR:
- ✅ Passes all tests (`npm test` and `npm run test:e2e`)
- ✅ Has no TypeScript errors (`npm run type-check`)
- ✅ Has no linting warnings (`npm run lint`)
- ✅ Builds successfully (`npm run build`)
- ✅ Includes tests for new features
- ✅ Updates documentation if needed
- ✅ Follows commit message conventions

### PR Title

Use descriptive titles with conventional format:

```
feat: add weather app with live API integration
fix: resolve window z-index stacking issue
docs: update deployment guide with Vercel setup
test: add E2E tests for contact form
```

### PR Description

Include:

1. **What:** What does this PR do?
2. **Why:** Why is this change needed?
3. **How:** How does it work?
4. **Testing:** How was it tested?
5. **Screenshots:** Visual changes (if applicable)
6. **Breaking Changes:** Any breaking changes?

**Template:**

```markdown
## Description
Brief description of changes

## Changes
- Added feature X
- Fixed bug Y
- Updated documentation Z

## Testing
- [ ] Unit tests added/updated
- [ ] E2E tests added/updated
- [ ] Manual testing completed
- [ ] Accessibility tested

## Screenshots
(if applicable)

## Related Issues
Closes #123
```

### Review Process

1. **Automated checks** must pass (CI/CD)
2. **Code review** by maintainer
3. **Requested changes** may be needed
4. **Approval** required before merge
5. **Merge** by maintainer (squash and merge)

### After Merge

- Your branch will be deleted
- Changes deployed to production
- You'll be credited in release notes

---

## Reporting Bugs

Found a bug? Help us fix it!

### Before Reporting

1. **Search existing issues** to avoid duplicates
2. **Test on latest version** to see if already fixed
3. **Gather information** (browser, OS, steps to reproduce)

### Create Bug Report

Use the bug report template:

**Title:** Short, descriptive title

**Description:**
```markdown
## Bug Description
Clear description of the bug

## Steps to Reproduce
1. Go to '...'
2. Click on '...'
3. Scroll down to '...'
4. See error

## Expected Behavior
What should happen

## Actual Behavior
What actually happens

## Screenshots
(if applicable)

## Environment
- OS: [e.g. Windows 11]
- Browser: [e.g. Chrome 120]
- Device: [e.g. Desktop, iPhone 13]

## Additional Context
Any other relevant information
```

**Labels:** Add relevant labels (bug, ui, accessibility, etc.)

---

## Feature Requests

Have an idea? We'd love to hear it!

### Create Feature Request

```markdown
## Feature Description
Clear description of the feature

## Problem It Solves
What problem does this solve?

## Proposed Solution
How should it work?

## Alternatives Considered
Other approaches you've thought about

## Additional Context
Mockups, examples, references
```

**Examples of good feature requests:**
- Add dark/light theme toggle in settings
- Implement drag-and-drop file upload
- Add PWA support for offline mode
- Create blog app with markdown editor

---

## Code of Conduct

### Our Standards

We are committed to providing a welcoming and inspiring community for all.

**Expected behavior:**
- ✅ Be respectful and considerate
- ✅ Collaborate openly and constructively
- ✅ Accept constructive criticism gracefully
- ✅ Focus on what's best for the community
- ✅ Show empathy towards others

**Unacceptable behavior:**
- ❌ Harassment, insults, or discriminatory comments
- ❌ Trolling or intentionally disruptive behavior
- ❌ Publishing others' private information
- ❌ Spam or self-promotion
- ❌ Any conduct that creates an unwelcoming environment

### Enforcement

Violations of the code of conduct may result in:
1. Warning from maintainers
2. Temporary ban from contributing
3. Permanent ban from the project

Report violations to: [contact via portfolio]

---

## Getting Help

**Questions or stuck?**
- 💬 GitHub Discussions
- 🐛 GitHub Issues (for bugs)
- 📧 Contact via portfolio website

**Useful resources:**
- [README.md](./README.md) - Getting started
- [ARCHITECTURE.md](./ARCHITECTURE.md) - System design
- [API.md](./API.md) - API documentation
- [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) - Deployment instructions

---

## Recognition

Contributors are recognized in:
- GitHub contributors page
- Release notes
- Project README (for significant contributions)

Thank you for contributing to SAHIL OS! 🎉

---

**Last Updated:** 2024-12-20  
**Version:** 1.0.0
