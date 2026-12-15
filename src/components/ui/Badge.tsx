import type { ReactNode } from 'react';

export type BadgeVariant = 'neutral' | 'solid';

interface BadgeProps {
  variant?: BadgeVariant;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  neutral: 'pixel-btn-green',
  solid: 'pixel-btn-wood',
};

export function Badge({ variant = 'neutral', children }: BadgeProps) {
  return (
    <span
      className={`inline-block px-3 py-1 text-xs font-bold uppercase tracking-wider ${VARIANT_CLASSES[variant]}`}
    >
      {children}
    </span>
  );
}
