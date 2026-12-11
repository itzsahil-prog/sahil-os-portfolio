import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ErrorBoundary } from '../../components/ErrorBoundary';

// Mock child component that throws errors
const ThrowError = ({ error }: { error?: Error }) => {
  if (error) {
    throw error;
  }
  return <div>No Error</div>;
};

describe('ErrorBoundary', () => {
  // Suppress console errors for these tests
  const originalError = console.error;
  beforeAll(() => {
    console.error = vi.fn();
  });

  afterAll(() => {
    console.error = originalError;
  });

  it('renders children when no error occurs', () => {
    render(
      <ErrorBoundary>
        <div>Test Content</div>
      </ErrorBoundary>
    );
    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });

  it('catches errors and displays error UI', () => {
    render(
      <ErrorBoundary>
        <ThrowError error={new Error('Test error')} />
      </ErrorBoundary>
    );
    
    expect(screen.getByText(/Something went wrong/i)).toBeInTheDocument();
  });

  it('displays custom error message for network errors', () => {
    const networkError = new Error('Network request failed');
    render(
      <ErrorBoundary>
        <ThrowError error={networkError} />
      </ErrorBoundary>
    );
    
    expect(screen.getByText(/Connection Error/i)).toBeInTheDocument();
  });

  it('detects Firebase permission errors', () => {
    const permissionError = new Error('Permission denied') as any;
    permissionError.code = 'permission-denied';
    
    render(
      <ErrorBoundary>
        <ThrowError error={permissionError} />
      </ErrorBoundary>
    );
    
    expect(screen.getByText(/permission/i)).toBeInTheDocument();
  });

  it('detects Firebase unavailable errors', () => {
    const unavailableError = new Error('Service unavailable') as any;
    unavailableError.code = 'unavailable';
    
    render(
      <ErrorBoundary>
        <ThrowError error={unavailableError} />
      </ErrorBoundary>
    );
    
    expect(screen.getByText(/Connection Error/i)).toBeInTheDocument();
  });

  it('calls onError callback when error occurs', () => {
    const onError = vi.fn();
    render(
      <ErrorBoundary onError={onError}>
        <ThrowError error={new Error('Test error')} />
      </ErrorBoundary>
    );
    
    expect(onError).toHaveBeenCalled();
  });

  it('provides Try Again button', () => {
    render(
      <ErrorBoundary>
        <ThrowError error={new Error('Test error')} />
      </ErrorBoundary>
    );
    
    const tryAgainButton = screen.getByText(/Try Again/i);
    expect(tryAgainButton).toBeInTheDocument();
  });

  it('provides Reload Page button', () => {
    render(
      <ErrorBoundary>
        <ThrowError error={new Error('Test error')} />
      </ErrorBoundary>
    );
    
    const reloadButton = screen.getByText(/Reload Page/i);
    expect(reloadButton).toBeInTheDocument();
  });

  it('provides Go Home button', () => {
    render(
      <ErrorBoundary>
        <ThrowError error={new Error('Test error')} />
      </ErrorBoundary>
    );
    
    const homeButton = screen.getByText(/Go Home/i);
    expect(homeButton).toBeInTheDocument();
  });

  it('shows technical details in collapsible section', () => {
    render(
      <ErrorBoundary>
        <ThrowError error={new Error('Test error')} />
      </ErrorBoundary>
    );
    
    const detailsButton = screen.getByText(/Technical Details/i);
    expect(detailsButton).toBeInTheDocument();
  });

  it('renders custom fallback when provided', () => {
    render(
      <ErrorBoundary fallback={<div>Custom Fallback</div>}>
        <ThrowError error={new Error('Test error')} />
      </ErrorBoundary>
    );
    
    expect(screen.getByText('Custom Fallback')).toBeInTheDocument();
  });
});
