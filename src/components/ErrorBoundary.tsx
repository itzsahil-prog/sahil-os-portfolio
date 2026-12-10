import { Component, ReactNode } from 'react';
import { AlertTriangle, RefreshCw, Home, WifiOff } from 'lucide-react';
import { CyberButton } from './ui/CyberButton';
import { CyberCard } from './ui/CyberCard';
import { isRetryableError, retryWithBackoff } from '../lib/retry';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: React.ErrorInfo) => void;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: React.ErrorInfo | null;
  isRetrying: boolean;
  isNetworkError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
      isRetrying: false,
      isNetworkError: false,
    };
  }

  static getDerivedStateFromError(error: Error): Partial<State> {
    return {
      hasError: true,
      error,
      errorInfo: null,
    };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('ErrorBoundary caught error:', error, errorInfo);

    // Detect network errors
    const isNetworkError = this.isNetworkError(error);

    this.setState({
      error,
      errorInfo,
      isNetworkError,
    });

    if (this.props.onError) {
      this.props.onError(error, errorInfo);
    }

    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'exception', {
        description: error.message,
        fatal: false,
      });
    }
  }

  private isNetworkError(error: Error): boolean {
    const errorMessage = error.message.toLowerCase();
    const errorCode = (error as any).code;

    // Network-related error messages
    if (
      errorMessage.includes('network') ||
      errorMessage.includes('fetch') ||
      errorMessage.includes('timeout') ||
      errorMessage.includes('offline')
    ) {
      return true;
    }

    // Firebase network errors
    if (errorCode === 'unavailable' || errorCode === 'deadline-exceeded') {
      return true;
    }

    return false;
  }

  private getErrorMessage(error: Error): string {
    const errorCode = (error as any).code;

    // Firebase-specific error messages
    if (errorCode) {
      switch (errorCode) {
        case 'permission-denied':
          return 'You do not have permission to perform this action.';
        case 'unavailable':
          return 'Service is currently unavailable. Please check your connection.';
        case 'deadline-exceeded':
          return 'Request timed out. Please try again.';
        case 'resource-exhausted':
        case 'quota-exceeded':
          return 'Service quota exceeded. Please try again later.';
        case 'unauthenticated':
          return 'You need to be authenticated to perform this action.';
        case 'not-found':
          return 'The requested resource was not found.';
        default:
          return error.message;
      }
    }

    return error.message;
  }

  handleReset = async () => {
    const { error } = this.state;

    // If retryable error, attempt retry with backoff
    if (error && isRetryableError(error)) {
      this.setState({ isRetrying: true });

      try {
        // Wait a bit before resetting to allow network to recover
        await new Promise((resolve) => setTimeout(resolve, 1000));

        this.setState({
          hasError: false,
          error: null,
          errorInfo: null,
          isRetrying: false,
          isNetworkError: false,
        });
      } catch (err) {
        this.setState({ isRetrying: false });
      }
    } else {
      // Non-retryable errors just reset
      this.setState({
        hasError: false,
        error: null,
        errorInfo: null,
        isRetrying: false,
        isNetworkError: false,
      });
    }
  };

  handleReload = () => {
    window.location.reload();
  };

  handleGoHome = () => {
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      
      if (this.props.fallback) {
        return this.props.fallback;
      }

      const { error, isRetrying, isNetworkError } = this.state;
      const errorMessage = error ? this.getErrorMessage(error) : 'An unexpected error occurred';

      
      return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-gray-900 via-red-900/20 to-gray-900">
          <CyberCard className="max-w-2xl w-full p-8">
            <div className="text-center space-y-6">
              <div className="flex justify-center">
                <div className="w-20 h-20 rounded-full bg-red-500/20 flex items-center justify-center">
                  {isNetworkError ? (
                    <WifiOff className="w-10 h-10 text-red-400" />
                  ) : (
                    <AlertTriangle className="w-10 h-10 text-red-400" />
                  )}
                </div>
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">
                  {isNetworkError ? 'Connection Error' : 'Oops! Something went wrong'}
                </h1>
                <p className="text-gray-400">
                  {isNetworkError
                    ? 'Please check your internet connection and try again.'
                    : errorMessage}
                </p>
              </div>

              {/* Error Details (collapsed) */}
              {this.state.error && (
                <details className="text-left bg-gray-950 rounded-lg p-4 border border-gray-800">
                  <summary className="text-sm text-gray-400 cursor-pointer hover:text-gray-300">
                    Technical Details
                  </summary>
                  <div className="mt-3 space-y-2">
                    <p className="text-sm text-red-400 font-mono">
                      {this.state.error.toString()}
                    </p>
                    {this.state.errorInfo && (
                      <pre className="text-xs text-gray-500 overflow-auto max-h-40 scrollbar-thin scrollbar-thumb-gray-700">
                        {this.state.errorInfo.componentStack}
                      </pre>
                    )}
                  </div>
                </details>
              )}

              {/* Actions */}
              <div className="flex flex-wrap gap-3 justify-center">
                <CyberButton
                  onClick={this.handleReset}
                  variant="primary"
                  className="gap-2"
                  disabled={isRetrying}
                >
                  {isRetrying ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      Retrying...
                    </>
                  ) : (
                    <>
                      <RefreshCw className="w-4 h-4" />
                      Try Again
                    </>
                  )}
                </CyberButton>
                <CyberButton
                  onClick={this.handleReload}
                  variant="ghost"
                  className="gap-2"
                  disabled={isRetrying}
                >
                  <RefreshCw className="w-4 h-4" />
                  Reload Page
                </CyberButton>
                <CyberButton
                  onClick={this.handleGoHome}
                  variant="ghost"
                  className="gap-2"
                  disabled={isRetrying}
                >
                  <Home className="w-4 h-4" />
                  Go Home
                </CyberButton>
              </div>

              {/* Help Text */}
              <div className="text-sm text-gray-500">
                <p>If this problem persists, please contact support.</p>
                <p className="mt-1">
                  Error ID: {Date.now().toString(36)}
                </p>
              </div>
            </div>
          </CyberCard>
        </div>
      );
    }

    return this.props.children;
  }
}

/**
 * Hook-based error boundary wrapper
 */
export function withErrorBoundary<P extends object>(
  Component: React.ComponentType<P>,
  fallback?: ReactNode
) {
  return function WithErrorBoundary(props: P) {
    return (
      <ErrorBoundary fallback={fallback}>
        <Component {...props} />
      </ErrorBoundary>
    );
  };
}
