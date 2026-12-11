import { useState, useEffect } from 'react';
import { Mail, Send, Github, Linkedin, Phone, MessageCircle, FileText, AlertCircle, WifiOff } from 'lucide-react';
import { usePortfolioStore } from '../../store/portfolioStore';
import { db } from '../../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { retryWithBackoff } from '../../lib/retry';
import { useOnlineStatus } from '../../hooks/useOnlineStatus';
import { withTimeout } from '../../lib/firebase-utils';
import { sanitizeText } from '../../lib/sanitize';

export function ContactApp() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const { contact } = usePortfolioStore();
  const { isOnline } = useOnlineStatus();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      setStatus('idle');
      setErrorMessage('');
    };
  }, []);

  const getFirebaseErrorMessage = (error: any): string => {
    const code = error?.code;

    if (!isOnline) {
      return 'You are currently offline. Please check your connection.';
    }

    switch (code) {
      case 'permission-denied':
        return 'You do not have permission to send messages.';
      case 'unavailable':
        return 'Service is currently unavailable. Please try again.';
      case 'deadline-exceeded':
        return 'Request timed out. Please try again.';
      case 'resource-exhausted':
      case 'quota-exceeded':
        return 'Message quota exceeded. Please try again later.';
      default:
        return 'Failed to send message. Please try again.';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isOnline) {
      setStatus('error');
      setErrorMessage('You are currently offline. Please check your connection.');
      return;
    }

    setStatus('sending');
    setErrorMessage('');

    try {
      await retryWithBackoff(
        async () => {
          await withTimeout(
            addDoc(collection(db, 'contact_messages'), {
              name: sanitizeText(formData.name.trim()),
              email: sanitizeText(formData.email.trim()),
              subject: sanitizeText(formData.subject.trim()),
              message: sanitizeText(formData.message.trim()),
              createdAt: serverTimestamp()
            }),
            10000
          );
        },
        {
          maxRetries: 3,
          baseDelay: 1000,
          onRetry: (attempt, error) => {
            console.log(`Retry attempt ${attempt} for contact form:`, error.message);
          }
        }
      );

      setStatus('sent');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      console.error("Error saving contact message:", error);
      setStatus('error');
      setErrorMessage(getFirebaseErrorMessage(error));
    }
  };

  const handleRetry = () => {
    setStatus('idle');
    setErrorMessage('');
  };

  return (
    <div className="h-full w-full bg-[#f3f4f6] text-gray-800 flex flex-col md:flex-row">
      <div className="w-full md:w-64 bg-white border-b md:border-b-0 md:border-r border-gray-200 p-6 flex flex-col overflow-y-auto">
        <h2 className="text-xl font-bold mb-8">Contact Me</h2>
        
        <div className="flex flex-col gap-6 flex-1">
          <a href={`mailto:${contact.email}`} className="flex items-center gap-3 text-gray-600 hover:text-blue-600 transition-colors">
            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
              <Mail className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-gray-400 font-medium uppercase">Email</span>
              <span className="text-sm font-medium">{contact.email}</span>
            </div>
          </a>
          
          <a href={`tel:${contact.phone}`} className="flex items-center gap-3 text-gray-600 hover:text-blue-600 transition-colors">
            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
              <Phone className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-gray-400 font-medium uppercase">Phone</span>
              <span className="text-sm font-medium">{contact.phone}</span>
            </div>
          </a>

          <a href={contact.whatsapp} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-gray-600 hover:text-green-600 transition-colors">
            <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-green-600" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-gray-400 font-medium uppercase">WhatsApp</span>
              <span className="text-sm font-medium">Message Me</span>
            </div>
          </a>
          
          <a href={contact.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-gray-600 hover:text-blue-600 transition-colors">
            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
              <Linkedin className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-gray-400 font-medium uppercase">LinkedIn</span>
              <span className="text-sm font-medium">Profile</span>
            </div>
          </a>

          <a href={contact.github} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-gray-600 hover:text-blue-600 transition-colors">
            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
              <Github className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-gray-400 font-medium uppercase">GitHub</span>
              <span className="text-sm font-medium">Profile</span>
            </div>
          </a>

          <a href={contact.resumeUrl} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-gray-600 hover:text-blue-600 transition-colors">
            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-gray-400 font-medium uppercase">Resume</span>
              <span className="text-sm font-medium">Download</span>
            </div>
          </a>
        </div>
      </div>
      <div className="flex-1 p-4 md:p-8 overflow-y-auto">
        <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
          <h3 className="text-2xl font-bold mb-2">Send a Message</h3>
          <p className="text-gray-500 mb-8">I'm currently open for new opportunities. Let's build something amazing together!</p>

          {/* Offline Warning */}
          {!isOnline && (
            <div className="bg-yellow-50 text-yellow-800 p-4 rounded-lg flex items-start gap-3 mb-6">
              <WifiOff className="w-5 h-5 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium">You are currently offline</p>
                <p className="text-sm">Please check your connection to send messages.</p>
              </div>
            </div>
          )}

          {status === 'sent' ? (
            <div className="bg-green-50 text-green-700 p-6 rounded-xl flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <Send className="w-8 h-8 text-green-600" />
              </div>
              <h4 className="text-xl font-bold mb-2">Message Sent!</h4>
              <p>Thanks for reaching out. I'll get back to you as soon as possible.</p>
              <button 
                onClick={() => setStatus('idle')}
                className="mt-6 px-6 py-2 bg-white border border-green-200 text-green-700 rounded-lg hover:bg-green-50 transition-colors font-medium"
              >
                Send Another
              </button>
            </div>
          ) : status === 'error' ? (
            <div className="bg-red-50 text-red-700 p-6 rounded-xl flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
                <AlertCircle className="w-8 h-8 text-red-600" />
              </div>
              <h4 className="text-xl font-bold mb-2">Failed to Send</h4>
              <p className="mb-4">{errorMessage}</p>
              <button 
                onClick={handleRetry}
                className="px-6 py-2 bg-white border border-red-200 text-red-700 rounded-lg hover:bg-red-50 transition-colors font-medium"
              >
                Try Again
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-gray-700">Name</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-gray-700">Email</label>
                  <input 
                    type="email" 
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-gray-700">Subject</label>
                <input 
                  type="text" 
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                  placeholder="Job Opportunity / Project Inquiry"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-gray-700">Message</label>
                <textarea 
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all resize-none"
                  placeholder="Hello Sahil, I'd like to discuss..."
                />
              </div>

              <button 
                type="submit"
                disabled={status === 'sending' || !isOnline}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {status === 'sending' ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <Send className="w-4 h-4" /> Send Message
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
