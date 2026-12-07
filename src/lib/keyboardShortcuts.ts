/**
 * Keyboard Shortcuts System
 * Global hotkeys for power users
 */

import { useEffect } from 'react';

export interface KeyboardShortcut {
  key: string;
  ctrl?: boolean;
  shift?: boolean;
  alt?: boolean;
  meta?: boolean;
  description: string;
  action: () => void;
  global?: boolean; // Works even when input is focused
}

class KeyboardShortcutManager {
  private shortcuts: Map<string, KeyboardShortcut> = new Map();
  private isListening = false;

  constructor() {
    if (typeof window !== 'undefined') {
      this.startListening();
    }
  }

  private getShortcutKey(shortcut: KeyboardShortcut): string {
    const parts = [];
    if (shortcut.ctrl) parts.push('ctrl');
    if (shortcut.shift) parts.push('shift');
    if (shortcut.alt) parts.push('alt');
    if (shortcut.meta) parts.push('meta');
    parts.push(shortcut.key.toLowerCase());
    return parts.join('+');
  }

  register(shortcut: KeyboardShortcut): () => void {
    const key = this.getShortcutKey(shortcut);
    this.shortcuts.set(key, shortcut);

    // Return unregister function
    return () => {
      this.shortcuts.delete(key);
    };
  }

  private handleKeyDown = (event: KeyboardEvent) => {
    // Build pressed key combination
    const parts = [];
    if (event.ctrlKey) parts.push('ctrl');
    if (event.shiftKey) parts.push('shift');
    if (event.altKey) parts.push('alt');
    if (event.metaKey) parts.push('meta');
    parts.push(event.key.toLowerCase());
    const pressedKey = parts.join('+');

    const shortcut = this.shortcuts.get(pressedKey);
    if (!shortcut) return;

    // Check if shortcut should work in input fields
    const target = event.target as HTMLElement;
    const isInputField =
      target.tagName === 'INPUT' ||
      target.tagName === 'TEXTAREA' ||
      target.isContentEditable;

    if (isInputField && !shortcut.global) {
      return;
    }

    // Prevent default and execute action
    event.preventDefault();
    event.stopPropagation();
    shortcut.action();
  };

  private startListening() {
    if (this.isListening) return;
    window.addEventListener('keydown', this.handleKeyDown);
    this.isListening = true;
  }

  private stopListening() {
    if (!this.isListening) return;
    window.removeEventListener('keydown', this.handleKeyDown);
    this.isListening = false;
  }

  getAllShortcuts(): KeyboardShortcut[] {
    return Array.from(this.shortcuts.values());
  }

  destroy() {
    this.stopListening();
    this.shortcuts.clear();
  }
}

// Global instance
export const keyboardManager = new KeyboardShortcutManager();

/**
 * React hook for keyboard shortcuts
 */
export function useKeyboardShortcut(
  key: string,
  action: () => void,
  options: {
    ctrl?: boolean;
    shift?: boolean;
    alt?: boolean;
    meta?: boolean;
    description?: string;
    global?: boolean;
    enabled?: boolean;
  } = {}
) {
  useEffect(() => {
    if (options.enabled === false) return;

    const shortcut: KeyboardShortcut = {
      key,
      ctrl: options.ctrl,
      shift: options.shift,
      alt: options.alt,
      meta: options.meta,
      description: options.description || '',
      action,
      global: options.global,
    };

    const unregister = keyboardManager.register(shortcut);

    return () => {
      unregister();
    };
  }, [key, action, options.ctrl, options.shift, options.alt, options.meta, options.enabled]);
}

/**
 * React hook for multiple keyboard shortcuts
 */
export function useKeyboardShortcuts(
  shortcuts: Array<{
    key: string;
    ctrlKey?: boolean;
    shiftKey?: boolean;
    altKey?: boolean;
    metaKey?: boolean;
    description?: string;
    callback: () => void;
    enabled?: boolean;
  }>
) {
  useEffect(() => {
    const unregisterFns: Array<() => void> = [];

    shortcuts.forEach((shortcut) => {
      if (shortcut.enabled === false) return;

      const keyboardShortcut: KeyboardShortcut = {
        key: shortcut.key,
        ctrl: shortcut.ctrlKey,
        shift: shortcut.shiftKey,
        alt: shortcut.altKey,
        meta: shortcut.metaKey,
        description: shortcut.description || '',
        action: shortcut.callback,
        global: false,
      };

      const unregister = keyboardManager.register(keyboardShortcut);
      unregisterFns.push(unregister);
    });

    return () => {
      unregisterFns.forEach((fn) => fn());
    };
  }, [shortcuts]);
}

/**
 * Pre-defined keyboard shortcuts for SAHIL OS
 */
export const SHORTCUTS = {
  // Global navigation
  COMMAND_PALETTE: {
    key: 'k',
    ctrl: true,
    description: 'Open Command Palette',
  },
  SEARCH: {
    key: 'f',
    ctrl: true,
    description: 'Search',
  },
  HOME: {
    key: 'h',
    ctrl: true,
    description: 'Go to Home',
  },

  // Window management
  CLOSE_WINDOW: {
    key: 'w',
    ctrl: true,
    description: 'Close Active Window',
  },
  MINIMIZE_WINDOW: {
    key: 'm',
    ctrl: true,
    description: 'Minimize Window',
  },
  MAXIMIZE_WINDOW: {
    key: 'Enter',
    alt: true,
    description: 'Maximize/Restore Window',
  },

  // Apps
  OPEN_TERMINAL: {
    key: 't',
    ctrl: true,
    shift: true,
    description: 'Open Terminal',
  },
  OPEN_AI_CHAT: {
    key: 'i',
    ctrl: true,
    shift: true,
    description: 'Open AI Chat',
  },
  OPEN_NOTES: {
    key: 'n',
    ctrl: true,
    shift: true,
    description: 'Open Notes',
  },
  OPEN_BLOG: {
    key: 'b',
    ctrl: true,
    shift: true,
    description: 'Open Blog',
  },

  // Features
  TOGGLE_BACKGROUND: {
    key: 'b',
    description: 'Toggle Background Mode',
  },
  TOGGLE_PERFORMANCE: {
    key: 'p',
    description: 'Toggle Performance Monitor',
  },
  TOGGLE_PARTICLES: {
    key: 't',
    description: 'Toggle Particles',
  },

  // Help
  SHOW_SHORTCUTS: {
    key: '?',
    shift: true,
    description: 'Show Keyboard Shortcuts',
  },
  ESCAPE: {
    key: 'Escape',
    description: 'Close Modal/Dialog',
  },
};

/**
 * Format shortcut for display
 */
export function formatShortcut(shortcut: {
  key: string;
  ctrl?: boolean;
  shift?: boolean;
  alt?: boolean;
  meta?: boolean;
}): string {
  const parts = [];
  
  // Use ⌘ for Mac, Ctrl for others
  const isMac = typeof navigator !== 'undefined' && /Mac/.test(navigator.platform);
  
  if (shortcut.ctrl) parts.push(isMac ? '⌘' : 'Ctrl');
  if (shortcut.shift) parts.push('⇧');
  if (shortcut.alt) parts.push(isMac ? '⌥' : 'Alt');
  if (shortcut.meta) parts.push('⌘');
  
  // Format key
  let key = shortcut.key;
  if (key === ' ') key = 'Space';
  if (key.length === 1) key = key.toUpperCase();
  parts.push(key);
  
  return parts.join(isMac ? '' : '+');
}

/**
 * Check if Mac
 */
export function isMac(): boolean {
  return typeof navigator !== 'undefined' && /Mac/.test(navigator.platform);
}
