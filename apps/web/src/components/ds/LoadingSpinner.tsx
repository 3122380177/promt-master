/**
 * LoadingSpinner Component
 * 
 * Loading indicator với nhiều sizes
 * 
 * Usage:
 * import { LoadingSpinner } from './components/ds/LoadingSpinner';
 * 
 * <LoadingSpinner size="md" />
 * <LoadingSpinner size="lg" text="Loading prompts..." />
 */

import { cn } from '../ui/utils';
import { Loader2 } from 'lucide-react';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  text?: string;
  className?: string;
  centered?: boolean;
}

const sizeClasses = {
  sm: 'h-4 w-4',
  md: 'h-8 w-8',
  lg: 'h-12 w-12',
};

export function LoadingSpinner({ size = 'md', text, className, centered = false }: LoadingSpinnerProps) {
  const spinner = (
    <div className={cn('flex items-center gap-3', centered && 'justify-center', className)}>
      <Loader2 className={cn('animate-spin text-blue-600', sizeClasses[size])} />
      {text && <span className="text-sm text-gray-600">{text}</span>}
    </div>
  );

  if (centered) {
    return (
      <div className="flex items-center justify-center py-12">
        {spinner}
      </div>
    );
  }

  return spinner;
}
