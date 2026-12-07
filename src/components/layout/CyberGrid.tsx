/**
 * CyberGrid Layout Component
 * Responsive grid system for SAHIL OS
 */

import { type ReactNode } from 'react';

interface CyberGridLayoutProps {
  children: ReactNode;
  cols?: {
    base?: number;
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
  };
  gap?: number | {
    base?: number;
    sm?: number;
    md?: number;
    lg?: number;
  };
  className?: string;
}

export function CyberGridLayout({ 
  children, 
  cols = { base: 1, md: 2, lg: 3 },
  gap = 4,
  className = ''
}: CyberGridLayoutProps) {
  // Build grid column classes
  const colClasses = [
    cols.base && `grid-cols-${cols.base}`,
    cols.sm && `sm:grid-cols-${cols.sm}`,
    cols.md && `md:grid-cols-${cols.md}`,
    cols.lg && `lg:grid-cols-${cols.lg}`,
    cols.xl && `xl:grid-cols-${cols.xl}`,
  ].filter(Boolean).join(' ');

  // Build gap classes
  const gapClasses = typeof gap === 'number'
    ? `gap-${gap}`
    : [
        gap.base && `gap-${gap.base}`,
        gap.sm && `sm:gap-${gap.sm}`,
        gap.md && `md:gap-${gap.md}`,
        gap.lg && `lg:gap-${gap.lg}`,
      ].filter(Boolean).join(' ');

  return (
    <div className={`grid ${colClasses} ${gapClasses} ${className}`}>
      {children}
    </div>
  );
}

/**
 * Pre-configured grid variants
 */
export function CyberGrid2Col({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <CyberGridLayout
      cols={{ base: 1, md: 2 }}
      gap={6}
      className={className}
    >
      {children}
    </CyberGridLayout>
  );
}

export function CyberGrid3Col({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <CyberGridLayout
      cols={{ base: 1, md: 2, lg: 3 }}
      gap={6}
      className={className}
    >
      {children}
    </CyberGridLayout>
  );
}

export function CyberGrid4Col({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <CyberGridLayout
      cols={{ base: 1, sm: 2, md: 3, lg: 4 }}
      gap={4}
      className={className}
    >
      {children}
    </CyberGridLayout>
  );
}
