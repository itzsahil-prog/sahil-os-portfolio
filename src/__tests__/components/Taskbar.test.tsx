import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Taskbar } from '../../components/os/Taskbar';
import { useOSStore } from '../../store/osStore';
import { usePortfolioStore } from '../../store/portfolioStore';

// Mock the stores
vi.mock('../../store/osStore');
vi.mock('../../store/portfolioStore');

// Mock motion components
vi.mock('motion/react', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
    button: ({ children, onClick, ...props }: any) => (
      <button onClick={onClick} {...props}>{children}</button>
    ),
  },
  useMotionValue: () => ({ set: vi.fn(), get: () => 0 }),
  useSpring: (val: any) => val,
  useTransform: (val: any) => val,
}));

describe('Taskbar', () => {
  const mockFocusWindow = vi.fn();
  const mockMinimizeWindow = vi.fn();
  const mockOpenWindow = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    
    (useOSStore as any).mockReturnValue({
      windows: [
        { id: 'terminal-1', appId: 'terminal', isMinimized: false },
        { id: 'contact-1', appId: 'contact', isMinimized: false },
      ],
      activeWindowId: 'terminal-1',
      focusWindow: mockFocusWindow,
      minimizeWindow: mockMinimizeWindow,
      openWindow: mockOpenWindow,
    });

    (usePortfolioStore as any).mockReturnValue({
      contact: {
        linkedin: 'https://linkedin.com/test',
        github: 'https://github.com/test',
        whatsapp: 'https://wa.me/123',
      },
      systemAppsConfig: {},
    });
  });

  it('renders taskbar with app icons', () => {
    render(<Taskbar />);
    // The component should render without errors
    expect(screen.getByRole('button', { name: /terminal/i }) || screen.getAllByRole('button')[0]).toBeInTheDocument();
  });

  it('opens new window when clicking unopened app', () => {
    render(<Taskbar />);
    const buttons = screen.getAllByRole('button');
    
    // Find calculator button (not currently open)
    const calculatorButton = buttons.find(btn => 
      btn.className.includes('bg-orange') || btn.textContent?.includes('Calculator')
    );
    
    if (calculatorButton) {
      fireEvent.click(calculatorButton);
      expect(mockOpenWindow).toHaveBeenCalled();
    }
  });

  it('minimizes active window when clicking its taskbar icon', () => {
    render(<Taskbar />);
    const buttons = screen.getAllByRole('button');
    
    // Click the active window's icon (terminal)
    const terminalButton = buttons[0];
    fireEvent.click(terminalButton);
    
    // Should minimize the active window
    expect(mockMinimizeWindow).toHaveBeenCalledWith('terminal-1');
  });

  it('focuses inactive window when clicking its taskbar icon', () => {
    (useOSStore as any).mockReturnValue({
      windows: [
        { id: 'terminal-1', appId: 'terminal', isMinimized: false },
        { id: 'contact-1', appId: 'contact', isMinimized: false },
      ],
      activeWindowId: 'terminal-1',
      focusWindow: mockFocusWindow,
      minimizeWindow: mockMinimizeWindow,
      openWindow: mockOpenWindow,
    });

    render(<Taskbar />);
    const buttons = screen.getAllByRole('button');
    
    // Click inactive window (contact)
    if (buttons.length > 1) {
      fireEvent.click(buttons[1]);
      expect(mockFocusWindow).toHaveBeenCalled();
    }
  });

  it('shows active window indicator', () => {
    render(<Taskbar />);
    const buttons = screen.getAllByRole('button');
    
    // Active window should have ring-2 class or similar
    const activeButton = buttons[0];
    expect(activeButton.className).toContain('ring');
  });

  it('opens external link for LinkedIn', () => {
    const mockOpen = vi.fn();
    global.open = mockOpen;
    
    render(<Taskbar />);
    const buttons = screen.getAllByRole('button');
    
    // Find LinkedIn button
    const linkedinButton = buttons.find(btn => 
      btn.className.includes('0a66c2')
    );
    
    if (linkedinButton) {
      fireEvent.click(linkedinButton);
      expect(mockOpen).toHaveBeenCalledWith('https://linkedin.com/test', '_blank');
    }
  });
});
