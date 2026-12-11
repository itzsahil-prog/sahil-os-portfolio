import { useState, useEffect } from 'react';
import { Send, MessageSquare, Users, Loader2, Trash2, AlertCircle, WifiOff, RefreshCw } from 'lucide-react';
import { useOSStore } from '../../store/osStore';
import { db } from '../../firebase';
import { collection, addDoc, onSnapshot, query, orderBy, serverTimestamp, doc, deleteDoc } from 'firebase/firestore';
import { retryWithBackoff } from '../../lib/retry';
import { useOnlineStatus } from '../../hooks/useOnlineStatus';
import { withTimeout } from '../../lib/firebase-utils';
import { sanitizeText } from '../../lib/sanitize';

interface Feedback {
  id: string;
  name: string;
  content: string;
  createdAt: any;
}

export function FeedbackApp() {
  const { userName } = useOSStore();
  const { isOnline } = useOnlineStatus();
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  const [newFeedback, setNewFeedback] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [visitorCount, setVisitorCount] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string>('');
  const [connectionError, setConnectionError] = useState(false);

  useEffect(() => {
    const q = query(collection(db, 'feedbacks'), orderBy('createdAt', 'desc'));
    
    // Set timeout for initial snapshot
    const timeoutId = setTimeout(() => {
      if (isLoading) {
        setIsLoading(false);
        setConnectionError(true);
        setError('Connection timeout. Please check your network.');
      }
    }, 10000);
    
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        clearTimeout(timeoutId);
        const data = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as Feedback[];
        setFeedbacks(data);
        setIsLoading(false);
        setConnectionError(false);
        setError('');
      },
      (error) => {
        clearTimeout(timeoutId);
        console.error("Error fetching feedbacks:", error);
        setIsLoading(false);
        setConnectionError(true);

        const errorCode = (error as any).code;
        if (errorCode === 'unavailable') {
          setError('Unable to connect to the server. Please check your connection.');
        } else if (errorCode === 'permission-denied') {
          setError('You do not have permission to view feedbacks.');
        } else {
          setError('Failed to load feedbacks. Please try again.');
        }
      }
    );

    return () => {
      clearTimeout(timeoutId);
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    const statsRef = doc(db, 'stats', 'visitors');
    
    // Set timeout for initial stats snapshot
    const timeoutId = setTimeout(() => {
      console.warn('Stats snapshot timeout after 10s');
    }, 10000);
    
    const unsubscribeStats = onSnapshot(
      statsRef,
      (docSnap) => {
        clearTimeout(timeoutId);
        if (docSnap.exists()) {
          setVisitorCount(docSnap.data().count);
        }
      },
      (error) => {
        clearTimeout(timeoutId);
        console.error("Error fetching visitor count:", error);
      }
    );
    
    return () => {
      clearTimeout(timeoutId);
      unsubscribeStats();
    };
  }, []);

  const getFirebaseErrorMessage = (error: any): string => {
    const code = error?.code;

    if (!isOnline) {
      return 'You are currently offline. Please check your connection.';
    }

    switch (code) {
      case 'permission-denied':
        return 'You do not have permission to post feedback.';
      case 'unavailable':
        return 'Service is currently unavailable. Please try again.';
      case 'deadline-exceeded':
        return 'Request timed out. Please try again.';
      case 'resource-exhausted':
      case 'quota-exceeded':
        return 'Feedback quota exceeded. Please try again later.';
      default:
        return 'Failed to submit feedback. Please try again.';
    }
  };

  const handleRetry = () => {
    setError('');
    setConnectionError(false);
    setIsLoading(true);
    // Re-trigger the useEffect by forcing a re-render
    window.location.reload();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFeedback.trim()) return;

    if (!isOnline) {
      setError('You are currently offline. Please check your connection.');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      await retryWithBackoff(
        async () => {
          await withTimeout(
            addDoc(collection(db, 'feedbacks'), {
              name: sanitizeText(userName),
              content: sanitizeText(newFeedback.trim()),
              createdAt: serverTimestamp()
            }),
            10000
          );
        },
        {
          maxRetries: 3,
          baseDelay: 1000,
          onRetry: (attempt, error) => {
            console.log(`Retry attempt ${attempt} for feedback:`, error.message);
          }
        }
      );

      setNewFeedback('');
    } catch (error) {
      console.error("Error adding feedback:", error);
      setError(getFirebaseErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await retryWithBackoff(
        async () => {
          await withTimeout(
            deleteDoc(doc(db, 'feedbacks', id)),
            10000
          );
        },
        {
          maxRetries: 2,
          baseDelay: 500
        }
      );
    } catch (error) {
      console.error("Error deleting feedback:", error);
      setError(getFirebaseErrorMessage(error));
    }
  };

  return (
    <div className="h-full w-full bg-[#f8f9fa] flex flex-col text-gray-800">
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-blue-600" />
          <h2 className="text-lg font-bold text-gray-800">Public Feedback</h2>
        </div>
        {visitorCount !== null && (
          <div className="flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full text-sm font-medium">
            <Users className="w-4 h-4" />
            <span>{visitorCount} Total Visitors</span>
          </div>
        )}
      </div>
      <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
        {/* Offline Warning */}
        {!isOnline && (
          <div className="bg-yellow-50 text-yellow-800 p-4 rounded-xl flex items-start gap-3 border border-yellow-200">
            <WifiOff className="w-5 h-5 mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <p className="font-medium">You are currently offline</p>
              <p className="text-sm">New feedbacks will not appear until you reconnect.</p>
            </div>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-50 text-red-800 p-4 rounded-xl flex items-start gap-3 border border-red-200">
            <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <p className="font-medium">Error</p>
              <p className="text-sm">{error}</p>
            </div>
            <button
              onClick={handleRetry}
              className="text-red-600 hover:text-red-700 transition-colors"
              title="Retry"
            >
              <RefreshCw className="w-5 h-5" />
            </button>
          </div>
        )}

        {isLoading ? (
          <div className="flex-1 flex items-center justify-center">
            <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
          </div>
        ) : connectionError && feedbacks.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
            <WifiOff className="w-12 h-12 mb-4 opacity-20" />
            <p>Unable to load feedbacks</p>
            <button
              onClick={handleRetry}
              className="mt-4 px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors font-medium"
            >
              Retry
            </button>
          </div>
        ) : feedbacks.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
            <MessageSquare className="w-12 h-12 mb-4 opacity-20" />
            <p>No feedback yet. Be the first to leave a comment!</p>
          </div>
        ) : (
          feedbacks.map((fb) => (
            <div key={fb.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 relative group">
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold text-gray-800">{fb.name}</span>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-400">
                    {fb.createdAt?.toDate ? fb.createdAt.toDate().toLocaleDateString() : 'Just now'}
                  </span>
                  <button 
                    onClick={() => handleDelete(fb.id)}
                    className="text-red-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity"
                    title="Delete feedback"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <p className="text-gray-600 text-sm whitespace-pre-wrap">{sanitizeText(fb.content)}</p>
            </div>
          ))
        )}
      </div>
      <div className="bg-white border-t border-gray-200 p-4">
        <form onSubmit={handleSubmit} className="flex gap-3 max-w-4xl mx-auto">
          <div className="flex-1 relative">
            <input
              type="text"
              value={newFeedback}
              onChange={(e) => setNewFeedback(e.target.value)}
              placeholder={`Write a public comment as ${userName}...`}
              className="w-full bg-gray-100 border-transparent focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-full px-5 py-3 outline-none transition-all"
              disabled={isSubmitting}
            />
          </div>
          <button
            type="submit"
            disabled={!newFeedback.trim() || isSubmitting || !isOnline}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed text-white rounded-full w-12 h-12 flex items-center justify-center transition-colors shadow-sm"
            title={!isOnline ? 'You are offline' : 'Send feedback'}
          >
            {isSubmitting ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Send className="w-5 h-5 ml-1" />
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
