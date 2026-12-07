/**
 * LoadingSkeleton Component
 * Beautiful loading states with shimmer effect
 */

import { motion } from 'motion/react';

interface LoadingSkeletonProps {
  variant?: 'text' | 'card' | 'avatar' | 'button' | 'image';
  width?: string;
  height?: string;
  className?: string;
  count?: number;
}

export function LoadingSkeleton({
  variant = 'text',
  width,
  height,
  className = '',
  count = 1,
}: LoadingSkeletonProps) {
  const skeletons = Array.from({ length: count }, (_, i) => i);

  const getVariantStyles = () => {
    switch (variant) {
      case 'text':
        return 'h-4 rounded';
      case 'card':
        return 'h-48 rounded-lg';
      case 'avatar':
        return 'w-12 h-12 rounded-full';
      case 'button':
        return 'h-10 rounded-lg';
      case 'image':
        return 'h-64 rounded-lg';
      default:
        return 'h-4 rounded';
    }
  };

  const baseStyles = getVariantStyles();

  return (
    <>
      {skeletons.map((index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className={`relative overflow-hidden bg-gray-800 ${baseStyles} ${className}`}
          style={{
            width: width || '100%',
            height: height,
          }}
        >
          {/* Shimmer effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-700/50 to-transparent"
            animate={{
              x: ['-100%', '100%'],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        </motion.div>
      ))}
    </>
  );
}

/**
 * Pre-built skeleton layouts
 */

export function CardSkeleton() {
  return (
    <div className="p-4 bg-gray-900 rounded-lg border border-gray-800 space-y-4">
      <LoadingSkeleton variant="image" height="12rem" />
      <LoadingSkeleton variant="text" width="60%" />
      <LoadingSkeleton variant="text" width="100%" count={2} />
      <div className="flex gap-2 pt-2">
        <LoadingSkeleton variant="button" width="5rem" />
        <LoadingSkeleton variant="button" width="5rem" />
      </div>
    </div>
  );
}

export function ProfileSkeleton() {
  return (
    <div className="flex gap-4 p-4 bg-gray-900 rounded-lg border border-gray-800">
      <LoadingSkeleton variant="avatar" />
      <div className="flex-1 space-y-3">
        <LoadingSkeleton variant="text" width="40%" />
        <LoadingSkeleton variant="text" width="80%" count={2} />
      </div>
    </div>
  );
}

export function ListSkeleton({ count = 5 }: { count?: number }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="flex gap-4 p-4 bg-gray-900 rounded-lg border border-gray-800">
          <LoadingSkeleton variant="avatar" />
          <div className="flex-1 space-y-2">
            <LoadingSkeleton variant="text" width="30%" />
            <LoadingSkeleton variant="text" width="100%" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function TableSkeleton({ rows = 5, cols = 4 }: { rows?: number; cols?: number }) {
  return (
    <div className="space-y-2">
      {/* Header */}
      <div className="grid gap-4 p-4 bg-gray-900 rounded-lg border border-gray-800" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
        {Array.from({ length: cols }).map((_, i) => (
          <LoadingSkeleton key={i} variant="text" width="80%" />
        ))}
      </div>
      {/* Rows */}
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <div key={rowIndex} className="grid gap-4 p-4 bg-gray-900 rounded-lg border border-gray-800" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
          {Array.from({ length: cols }).map((_, colIndex) => (
            <LoadingSkeleton key={colIndex} variant="text" />
          ))}
        </div>
      ))}
    </div>
  );
}
