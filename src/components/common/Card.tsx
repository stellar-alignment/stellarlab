import React from 'react';
import { clsx } from 'clsx';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  glowOnHover?: boolean;
  bordered?: boolean;
  interactive?: boolean;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
  children,
  className,
  glowOnHover = false,
  bordered = true,
  interactive = false,
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className={clsx(
        'relative bg-background-surface rounded-lg p-6 transition-colors duration-150',
        bordered && 'border border-border',
        glowOnHover && 'hover:border-border-strong',
        interactive && 'cursor-pointer hover:border-border-strong',
        className
      )}
    >
      {children}
    </div>
  );
};
