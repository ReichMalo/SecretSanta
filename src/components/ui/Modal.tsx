import type { ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';

interface ModalProps {
  open: boolean;
  title: string;
  titleId: string;
  onClose?: () => void;
  children: ReactNode;
  footer?: ReactNode;
}

export function Modal({
  open,
  title,
  titleId,
  onClose,
  children,
  footer,
}: ModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose?.();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#090b16]/75 p-4 backdrop-blur-xs"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="wood-panel w-full max-w-sm p-6 text-[#fefce8]"
          >
            <h3
              id={titleId}
              className="pixel-text-shadow mb-2 font-display text-base uppercase tracking-wide text-[#fef08a]"
            >
              {title}
            </h3>
            <div className="pixel-text-shadow mb-5 text-sm leading-relaxed text-[#fefce8]">
              {children}
            </div>
            {footer && <div className="flex justify-end gap-2">{footer}</div>}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
