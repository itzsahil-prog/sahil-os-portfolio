/**
 * CyberModal Component
 * Modal dialogs with cyberpunk styling
 */

import { motion, AnimatePresence } from 'motion/react';
import { type ReactNode, useEffect } from 'react';
import { X } from 'lucide-react';
import { CyberButton } from './CyberButton';
import { fadeIn, scaleIn } from '../../lib/cyberpunk-animations';
import { usePrefersReducedMotion } from '../../lib/accessibility';

interface CyberModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  showCloseButton?: boolean;
  closeOnEscape?: boolean;
  closeOnBackdrop?: boolean;
}

export function CyberModal({
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
  showCloseButton = true,
  closeOnEscape = true,
  closeOnBackdrop = true,
}: CyberModalProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  // Handle escape key
  useEffect(() => {
    if (!closeOnEscape || !isOpen) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose, closeOnEscape]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const sizeClasses: Record<string, string> = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
    full: 'max-w-full mx-4',
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : (fadeIn.hidden as any)}
            animate={prefersReducedMotion ? { opacity: 1 } : (fadeIn.visible as any)}
            exit={fadeIn.hidden as any}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={closeOnBackdrop ? onClose : undefined}
          />

          {/* Modal Content */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : (scaleIn.hidden as any)}
            animate={prefersReducedMotion ? { opacity: 1 } : (scaleIn.visible as any)}
            exit={scaleIn.hidden as any}
            className={`
              relative
              w-full ${sizeClasses[size]}
              bg-cyber-charcoal
              border-2 border-cyber-lime
              rounded-cyber-lg
              shadow-[var(--glow-lime-strong)]
              overflow-hidden
            `}
          >
            {/* Header */}
            {(title || showCloseButton) && (
              <div className="flex items-center justify-between px-6 py-4 border-b border-cyber-lime/30">
                {title && (
                  <h2 className="text-cyber-2xl font-cyber-heading font-bold text-cyber-lime">
                    {title}
                  </h2>
                )}
                {showCloseButton && (
                  <button
                    onClick={onClose}
                    className="
                      p-2
                      text-cyber-lime
                      hover:bg-cyber-lime/10
                      rounded-cyber-md
                      transition-colors
                    "
                    aria-label="Close modal"
                  >
                    <X size={24} />
                  </button>
                )}
              </div>
            )}

            {/* Body */}
            <div className="px-6 py-4 max-h-[calc(100vh-200px)] overflow-y-auto scrollbar-hide">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/**
 * Confirmation Dialog
 */
interface CyberConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  variant?: 'default' | 'danger';
}

export function CyberConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  variant = 'default',
}: CyberConfirmDialogProps) {
  const handleConfirm = () => {
    onConfirm();
    onClose();
  };

  return (
    <CyberModal isOpen={isOpen} onClose={onClose} title={title} size="sm">
      <div className="space-y-4">
        <p className="text-white font-cyber-body text-cyber-base">{message}</p>
        
        <div className="flex gap-3 justify-end">
          <CyberButton variant="ghost" onClick={onClose}>
            {cancelText}
          </CyberButton>
          <CyberButton
            variant={variant === 'danger' ? 'danger' : 'primary'}
            onClick={handleConfirm}
            glow
          >
            {confirmText}
          </CyberButton>
        </div>
      </div>
    </CyberModal>
  );
}

/**
 * Alert Dialog
 */
interface CyberAlertDialogProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  message: string;
  variant?: 'info' | 'success' | 'warning' | 'error';
  buttonText?: string;
}

export function CyberAlertDialog({
  isOpen,
  onClose,
  title,
  message,
  variant = 'info',
  buttonText = 'OK',
}: CyberAlertDialogProps) {
  const variantColors: Record<string, string> = {
    info: 'text-cyber-blue',
    success: 'text-cyber-lime',
    warning: 'text-cyber-cyan',
    error: 'text-cyber-magenta',
  };

  return (
    <CyberModal isOpen={isOpen} onClose={onClose} size="sm" showCloseButton={false}>
      <div className="space-y-4">
        <h3 className={`text-cyber-xl font-cyber-heading font-bold ${variantColors[variant]}`}>
          {title}
        </h3>
        <p className="text-white font-cyber-body text-cyber-base">{message}</p>
        
        <div className="flex justify-end">
          <CyberButton variant="primary" onClick={onClose} glow>
            {buttonText}
          </CyberButton>
        </div>
      </div>
    </CyberModal>
  );
}
