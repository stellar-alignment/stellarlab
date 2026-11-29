import React from 'react';
import { clsx } from 'clsx';

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
  badgeVariant?: 'blue' | 'cyan' | 'violet' | 'slate';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
}) => {
  return (
    <div
      className={clsx(
        'mb-10 md:mb-12',
        align === 'center' ? 'text-center max-w-3xl mx-auto' : 'max-w-3xl',
        className
      )}
    >
      {eyebrow && (
        <p className="text-xs font-mono text-ink-muted mb-2">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-ink-primary mb-3 font-display">
        {title}
      </h2>
      {description && (
        <p className="text-base text-ink-secondary leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
};
