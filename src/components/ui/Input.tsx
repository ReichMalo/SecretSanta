import type { InputHTMLAttributes } from 'react';
import { AnimatePresence, motion } from 'motion/react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  id: string;
  error?: string | null;
}

export function Input({
  label,
  id,
  error,
  className = '',
  ...props
}: InputProps) {
  return (
    <div className="w-full">
      <label
        htmlFor={id}
        className="pixel-text-shadow mb-1.5 block text-xs font-bold tracking-wide text-[#fefce8]"
      >
        {label}
      </label>
      <div className="wood-input-frame">
        <input
          id={id}
          className={`wood-input w-full px-3 py-2 text-sm font-medium ${className}`}
          {...props}
        />
      </div>

      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            role="alert"
            className="mt-2 border-2 border-[#450a0a] bg-[#991b1b] px-3 py-2 text-xs font-bold text-white"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
