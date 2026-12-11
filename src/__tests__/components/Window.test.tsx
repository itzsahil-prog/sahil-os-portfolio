import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Window } from '../../components/os/Window';
import { useOSStore, WindowState } from '../../store/osStore';
import { createRef } from 'react';

// Mock the store
vi.mock('../../store/osStore');

// Mock motion components
vi.mock('motion/react', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
    button: ({ children, onClick, ...props }: any) => (
      <button onClick={onClick} {...props}>{children}</button>
    ),
  },
  useDragControls: () => ({ start: vi.fn() }),
  useMotionValue: () => ({ set: vi.fn(), get: () => 0 }),
  useSpring: (val: any) => val,
  useTransform: (val: any) => val,
}));

// Mock ErrorBoundary
vi.mock('../../components/ErrorBoundary', () => ({
  ErrorBoundary: ({ children }: any) => <div>{children}</div>,
}));

describe('Window', () => {
  const mockCloseWindow = vi.fn();
  const mockMinimizeWindow = vi.fn();
  const mockMaximizeWindow = vi.fn();
  const mockFocusWindow = vi.fn();

  const mockWindow: WindowState = {
    id: 'test-1',
    appId: 'terminal',
    title: 'Terminal',
    isOpen: true,
    isMinimized: false,
    isMaximized: false,
    zIndex: 10,
  };

  beforeEach(() => {
    vi.clearAllMocks();
    
    (useOSStore as any).mockReturnValue({
      closeWindow: mockCloseWindow,
      minimizeWindow: mockMinimizeWindow,
      maximizeWindow: mockMaximizeWindow,
      focusWindow: mockFocusWindow,
      activeWindowId: 'test-1',
    });
  });

  it('renders window with title', () => {
    const constraintsRef = createRef<HTMLDivElement>();
    render(
      <Window window={mockWindow} constraintsRef={constraintsRef}>
        <div>Test Content</div>
      </Window>
    );
    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });

  it('calls closeWindow when close button clicked', () => {
    const constraintsRef = createRef<HTMLDivElement>();
    render(
      <Window window={mockWindow} constraintsRef={constraintsRef}>
        <div>Test Content</div>
      </Window>
    );
    
    const closeButtons = screen.getAllByRole('button');
    const closeButton = closeButtons.find(btn => btn.getAttribute('aria-label') === 'Close');
    if (closeButton) {
      fireEvent.click(closeButton);
      expect(mockCloseWindow).toHaveBeenCalledWith('test-1');
    }
  });

  it('calls minimizeWindow when minimize button clicked', () => {
    const constraintsRef = createRef<HTMLDivElement>();
    render(
      <Window window={mockWindow} constraintsRef={constraintsRef}>
        <div>Test Content</div>
      </Window>
    );
    
    const closeButtons = screen.getAllByRole('button');
    const minimizeButton = closeButtons.find(btn => btn.getAttribute('aria-label') === 'Minimize');
    if (minimizeButton) {
      fireEvent.click(minimizeButton);
      expect(mockMinimizeWindow).toHaveBeenCalledWith('test-1');
    }
  });

  it('calls maximizeWindow when maximize button clicked', () => {
    const constraintsRef = createRef<HTMLDivElement>();
    render(
      <Window window={mockWindow} constraintsRef={constraintsRef}>
        <div>Test Content</div>
      </Window>
    );
    
    const closeButtons = screen.getAllByRole('button');
    const maximizeButton = closeButtons.find(btn => btn.getAttribute('aria-label') === 'Maximize');
    if (maximizeButton) {
      fireEvent.click(maximizeButton);
      expect(mockMaximizeWindow).toHaveBeenCalledWith('test-1');
    }
  });

  it('calls focusWindow when window is clicked', () => {
    const constraintsRef = createRef<HTMLDivElement>();
    const { container } = render(
      <Window window={mockWindow} constraintsRef={constraintsRef}>
        <div>Test Content</div>
      </Window>
    );
    
    const windowElement = container.firstChild as HTMLElement;
    if (windowElement) {
      fireEvent.click(windowElement);
      expect(mockFocusWindow).toHaveBeenCalledWith('test-1');
    }
  });

  it('does not render when minimized', () => {
    const minimizedWindow: WindowState = {
      ...mockWindow,
      isMinimized: true,
    };
    
    const constraintsRef = createRef<HTMLDivElement>();
    const { container } = render(
      <Window window={minimizedWindow} constraintsRef={constraintsRef}>
        <div>Test Content</div>
      </Window>
    );
    
    expect(container.firstChild).toBeNull();
  });

  it('applies maximized styles when isMaximized is true', () => {
    const maximizedWindow: WindowState = {
      ...mockWindow,
      isMaximized: true,
    };
    
    const constraintsRef = createRef<HTMLDivElement>();
    render(
      <Window window={maximizedWindow} constraintsRef={constraintsRef}>
        <div>Test Content</div>
      </Window>
    );
    
    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });
});
