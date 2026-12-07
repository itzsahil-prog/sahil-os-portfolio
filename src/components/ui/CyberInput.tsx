/**
 * CyberInput Component
 * Form inputs with cyberpunk styling and neon focus states
 */

import { motion } from 'motion/react';
import { type InputHTMLAttributes, type TextareaHTMLAttributes, useState } from 'react';

interface CyberInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  variant?: 'default' | 'neon';
}

export function CyberInput({
  label,
  error,
  helperText,
  variant = 'default',
  className = '',
  id,
  ...props
}: CyberInputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;

  const variantClasses = {
    default: 'border-cyber-gray focus:border-cyber-lime',
    neon: 'border-cyber-lime cyber-border-glow focus:border-cyber-lime',
  };

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-cyber-sm font-cyber-body text-cyber-lime mb-2"
        >
          {label}
        </label>
      )}
      
      <div className="relative">
        <input
          id={inputId}
          className={`
            w-full
            px-4 py-2
            bg-cyber-charcoal
            text-white
            font-cyber-body
            border-2
            rounded-cyber-md
            transition-all duration-200
            focus:outline-none
            focus:ring-2
            focus:ring-cyber-lime/50
            disabled:opacity-50
            disabled:cursor-not-allowed
            ${variantClasses[variant]}
            ${error ? 'border-cyber-magenta focus:border-cyber-magenta focus:ring-cyber-magenta/50' : ''}
            ${className}
          `.trim().replace(/\s+/g, ' ')}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...props}
        />
        
        {isFocused && variant === 'neon' && (
          <motion.div
            className="absolute inset-0 rounded-cyber-md pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              boxShadow: error 
                ? 'var(--glow-magenta)' 
                : 'var(--glow-lime)',
            }}
          />
        )}
      </div>
      
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-1 text-cyber-xs font-cyber-body text-cyber-magenta"
        >
          {error}
        </motion.p>
      )}
      
      {helperText && !error && (
        <p className="mt-1 text-cyber-xs font-cyber-body text-gray-400">
          {helperText}
        </p>
      )}
    </div>
  );
}

/**
 * Textarea variant
 */
interface CyberTextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
  variant?: 'default' | 'neon';
}

export function CyberTextarea({
  label,
  error,
  helperText,
  variant = 'default',
  className = '',
  id,
  ...props
}: CyberTextareaProps) {
  const [isFocused, setIsFocused] = useState(false);
  const textareaId = id || `textarea-${Math.random().toString(36).substr(2, 9)}`;

  const variantClasses = {
    default: 'border-cyber-gray focus:border-cyber-lime',
    neon: 'border-cyber-lime cyber-border-glow focus:border-cyber-lime',
  };

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={textareaId}
          className="block text-cyber-sm font-cyber-body text-cyber-lime mb-2"
        >
          {label}
        </label>
      )}
      
      <div className="relative">
        <textarea
          id={textareaId}
          className={`
            w-full
            px-4 py-2
            bg-cyber-charcoal
            text-white
            font-cyber-body
            border-2
            rounded-cyber-md
            transition-all duration-200
            focus:outline-none
            focus:ring-2
            focus:ring-cyber-lime/50
            disabled:opacity-50
            disabled:cursor-not-allowed
            resize-vertical
            min-h-[100px]
            ${variantClasses[variant]}
            ${error ? 'border-cyber-magenta focus:border-cyber-magenta focus:ring-cyber-magenta/50' : ''}
            ${className}
          `.trim().replace(/\s+/g, ' ')}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...props}
        />
        
        {isFocused && variant === 'neon' && (
          <motion.div
            className="absolute inset-0 rounded-cyber-md pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              boxShadow: error 
                ? 'var(--glow-magenta)' 
                : 'var(--glow-lime)',
            }}
          />
        )}
      </div>
      
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-1 text-cyber-xs font-cyber-body text-cyber-magenta"
        >
          {error}
        </motion.p>
      )}
      
      {helperText && !error && (
        <p className="mt-1 text-cyber-xs font-cyber-body text-gray-400">
          {helperText}
        </p>
      )}
    </div>
  );
}

/**
 * Select variant
 */
interface CyberSelectProps extends InputHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: Array<{ value: string; label: string }>;
}

export function CyberSelect({
  label,
  error,
  options,
  className = '',
  id,
  ...props
}: CyberSelectProps) {
  const selectId = id || `select-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={selectId}
          className="block text-cyber-sm font-cyber-body text-cyber-lime mb-2"
        >
          {label}
        </label>
      )}
      
      <select
        id={selectId}
        className={`
          w-full
          px-4 py-2
          bg-cyber-charcoal
          text-white
          font-cyber-body
          border-2
          border-cyber-gray
          rounded-cyber-md
          transition-all duration-200
          focus:outline-none
          focus:border-cyber-lime
          focus:ring-2
          focus:ring-cyber-lime/50
          disabled:opacity-50
          disabled:cursor-not-allowed
          ${error ? 'border-cyber-magenta focus:border-cyber-magenta focus:ring-cyber-magenta/50' : ''}
          ${className}
        `.trim().replace(/\s+/g, ' ')}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-1 text-cyber-xs font-cyber-body text-cyber-magenta"
        >
          {error}
        </motion.p>
      )}
    </div>
  );
}
