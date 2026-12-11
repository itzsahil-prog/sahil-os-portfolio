import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Desktop } from '../../components/os/Desktop';
import { useOSStore } from '../../store/osStore';
import { usePortfolioStore } from '../../store/portfolioStore';

// Mock the stores
vi.mock('../../store/osStore');
vi.mock('../../store/portfolioStore');

// Mock motion components
vi.mock('motion/react', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
    button: ({ children, onClick, onDoubleClick, ...props }: any) => (
      <button onClick={onClick} onDoubleClick={onDoubleClick} {...props}>
        {children}
      </button>
    ),
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
}));

// Mock effects
vi.mock('../../components/effects/FloatingParticles', () => ({
  FloatingParticles: () => null,
}));

describe('Desktop', () => {
  const mockOpenWindow = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    
    (useOSStore as any).mockReturnValue({
      openWindow: mockOpenWindow,
    });

    (usePortfolioStore as any).mockReturnValue({
      customApps: [],
      contact: {
        linkedin: 'https://linkedin.com/test',
        github: 'https://github.com/test',
        whatsapp: 'https://wa.me/123',
      },
      systemAppsConfig: {},
    });

    // Reset window size
    Object.defineProperty(window, 'innerWidth', { writable: true, value: 1024 });
  });

  it('renders desktop icons grid', () => {
    render(<Desktop />);
    expect(screen.getByText('About Me')).toBeInTheDocument();
    expect(screen.getByText('Terminal')).toBeInTheDocument();
    expect(screen.getByText('Contact')).toBeInTheDocument();
  });

  it('opens window on double click for desktop', () => {
    render(<Desktop />);
    const terminalButton = screen.getByText('Terminal').closest('button');
    if (terminalButton) {
      fireEvent.doubleClick(terminalButton);
      expect(mockOpenWindow).toHaveBeenCalledWith('terminal', 'Terminal');
    }
  });

  it('opens external link for LinkedIn', () => {
    const mockOpen = vi.fn();
    global.open = mockOpen;
    
    render(<Desktop />);
    const linkedinButton = screen.getByText('LinkedIn').closest('button');
    if (linkedinButton) {
      fireEvent.doubleClick(linkedinButton);
      expect(mockOpen).toHaveBeenCalledWith('https://linkedin.com/test', '_blank');
    }
  });

  it('shows mobile app drawer on small screens', () => {
    Object.defineProperty(window, 'innerWidth', { writable: true, value: 500 });
    fireEvent(window, new Event('resize'));
    
    render(<Desktop />);
    
    // Mobile should show limited apps and "All Apps" button
    const allAppsButton = screen.queryByText('All Apps');
    expect(allAppsButton).toBeInTheDocument();
  });

  it('renders custom apps when provided', () => {
    (usePortfolioStore as any).mockReturnValue({
      customApps: [
        { id: 'custom1', title: 'Custom App', iconUrl: '', url: 'https://example.com' },
      ],
      contact: {
        linkedin: 'https://linkedin.com/test',
        github: 'https://github.com/test',
        whatsapp: 'https://wa.me/123',
      },
      systemAppsConfig: {},
    });

    render(<Desktop />);
    expect(screen.getByText('Custom App')).toBeInTheDocument();
  });

  it('filters disabled system apps', () => {
    (usePortfolioStore as any).mockReturnValue({
      customApps: [],
      contact: {
        linkedin: 'https://linkedin.com/test',
        github: 'https://github.com/test',
        whatsapp: 'https://wa.me/123',
      },
      systemAppsConfig: {
        about: { id: 'about', title: 'About Me', enabled: false },
      },
    });

    render(<Desktop />);
    expect(screen.queryByText('About Me')).not.toBeInTheDocument();
  });
});
