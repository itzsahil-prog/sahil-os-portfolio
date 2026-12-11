import { describe, it, expect, vi, beforeEach } from 'vitest';
import { keyboardManager, formatShortcut, isMac } from '../../lib/keyboardShortcuts';

describe('keyboardShortcuts', () => {
  beforeEach(() => {
    // Clear all shortcuts before each test
    keyboardManager.destroy();
  });

  describe('keyboardManager', () => {
    it('registers a shortcut', () => {
      const action = vi.fn();
      keyboardManager.register({
        key: 't',
        ctrl: true,
        description: 'Test',
        action,
      });

      const shortcuts = keyboardManager.getAllShortcuts();
      expect(shortcuts).toHaveLength(1);
      expect(shortcuts[0].key).toBe('t');
    });

    it('triggers shortcut action on keypress', () => {
      const action = vi.fn();
      keyboardManager.register({
        key: 't',
        ctrl: true,
        description: 'Test',
        action,
      });

      const event = new KeyboardEvent('keydown', {
        key: 't',
        ctrlKey: true,
      });
      window.dispatchEvent(event);

      expect(action).toHaveBeenCalled();
    });

    it('handles key combinations with shift', () => {
      const action = vi.fn();
      keyboardManager.register({
        key: 't',
        ctrl: true,
        shift: true,
        description: 'Test',
        action,
      });

      const event = new KeyboardEvent('keydown', {
        key: 't',
        ctrlKey: true,
        shiftKey: true,
      });
      window.dispatchEvent(event);

      expect(action).toHaveBeenCalled();
    });

    it('does not trigger without required modifiers', () => {
      const action = vi.fn();
      keyboardManager.register({
        key: 't',
        ctrl: true,
        description: 'Test',
        action,
      });

      const event = new KeyboardEvent('keydown', {
        key: 't',
      });
      window.dispatchEvent(event);

      expect(action).not.toHaveBeenCalled();
    });

    it('unregisters shortcut', () => {
      const action = vi.fn();
      const unregister = keyboardManager.register({
        key: 't',
        ctrl: true,
        description: 'Test',
        action,
      });

      unregister();

      const shortcuts = keyboardManager.getAllShortcuts();
      expect(shortcuts).toHaveLength(0);
    });

    it('does not trigger in input fields by default', () => {
      const action = vi.fn();
      keyboardManager.register({
        key: 't',
        ctrl: true,
        description: 'Test',
        action,
        global: false,
      });

      const input = document.createElement('input');
      document.body.appendChild(input);
      input.focus();

      const event = new KeyboardEvent('keydown', {
        key: 't',
        ctrlKey: true,
        bubbles: true,
      });
      input.dispatchEvent(event);

      expect(action).not.toHaveBeenCalled();
      document.body.removeChild(input);
    });

    it('triggers global shortcuts in input fields', () => {
      const action = vi.fn();
      keyboardManager.register({
        key: 't',
        ctrl: true,
        description: 'Test',
        action,
        global: true,
      });

      const input = document.createElement('input');
      document.body.appendChild(input);
      input.focus();

      const event = new KeyboardEvent('keydown', {
        key: 't',
        ctrlKey: true,
        bubbles: true,
      });
      input.dispatchEvent(event);

      expect(action).toHaveBeenCalled();
      document.body.removeChild(input);
    });

    it('handles multiple shortcuts', () => {
      const action1 = vi.fn();
      const action2 = vi.fn();

      keyboardManager.register({
        key: 't',
        ctrl: true,
        description: 'Test 1',
        action: action1,
      });

      keyboardManager.register({
        key: 'n',
        ctrl: true,
        description: 'Test 2',
        action: action2,
      });

      const event1 = new KeyboardEvent('keydown', {
        key: 't',
        ctrlKey: true,
      });
      window.dispatchEvent(event1);

      const event2 = new KeyboardEvent('keydown', {
        key: 'n',
        ctrlKey: true,
      });
      window.dispatchEvent(event2);

      expect(action1).toHaveBeenCalled();
      expect(action2).toHaveBeenCalled();
    });
  });

  describe('formatShortcut', () => {
    it('formats simple key', () => {
      const result = formatShortcut({ key: 't' });
      expect(result).toContain('T');
    });

    it('formats ctrl+key combination', () => {
      const result = formatShortcut({ key: 't', ctrl: true });
      expect(result).toMatch(/Ctrl.*T|⌘.*T/);
    });

    it('formats shift+key combination', () => {
      const result = formatShortcut({ key: 't', shift: true });
      expect(result).toContain('⇧');
      expect(result).toContain('T');
    });

    it('formats complex combination', () => {
      const result = formatShortcut({
        key: 't',
        ctrl: true,
        shift: true,
        alt: true,
      });
      expect(result).toContain('T');
    });

    it('formats space key', () => {
      const result = formatShortcut({ key: ' ' });
      expect(result).toContain('Space');
    });
  });

  describe('isMac', () => {
    it('returns a boolean', () => {
      const result = isMac();
      expect(typeof result).toBe('boolean');
    });
  });
});
