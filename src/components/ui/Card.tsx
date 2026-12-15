import type { ReactNode } from 'react';
import { motion } from 'motion/react';

export type CardVariant = 'default' | 'subtle' | 'highlight';
export type CardPadding = 'sm' | 'md' | 'lg';

interface CardProps {
  variant?: CardVariant;
  padding?: CardPadding;
  animate?: boolean;
  className?: string;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<CardVariant, string> = {
  default: 'wood-panel text-[#fefce8]',
  subtle: 'wood-tray text-[#fefce8]',
  highlight: 'wood-plank text-[#fefce8]',
};

const PADDING_CLASSES: Record<CardPadding, string> = {
  sm: 'p-4',
  md: 'p-5 sm:p-6',
  lg: 'p-6 sm:p-8',
};

export function Card({
  variant = 'default',
  padding = 'lg',
  animate = false,
  className = '',
  children,
}: CardProps) {
  const classes = `${VARIANT_CLASSES[variant]} ${PADDING_CLASSES[padding]} ${className}`;

  if (!animate) {
    return <div className={classes}>{children}</div>;
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.22 }}
      className={classes}
    >
      {children}
    </motion.section>
  );
}
