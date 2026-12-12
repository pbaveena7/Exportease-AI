import React from 'react';
import { cn } from '@/utils/cn';

export interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'rect' | 'circle';
  count?: number;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  className,
  variant = 'rect',
  count = 1,
}) => {
  const elements = Array.from({ length: count });

  return (
    <>
      {elements.map((_, idx) => (
        <div
          key={idx}
          className={cn(
            'bg-surface-hover/80 animate-pulse',
            variant === 'text' && 'h-4 w-full rounded-md mb-2',
            variant === 'rect' && 'w-full h-24 rounded-xl',
            variant === 'circle' && 'w-10 h-10 rounded-full',
            className
          )}
        />
      ))}
    </>
  );
};
