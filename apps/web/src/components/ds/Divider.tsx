/**
 * Divider Component
 * 
 * Horizontal hoặc vertical divider với optional label
 * 
 * Usage:
 * import { Divider } from './components/ds/Divider';
 * 
 * <Divider />
 * <Divider label="OR" />
 * <Divider orientation="vertical" />
 */

import { cn } from '../ui/utils';

interface DividerProps {
  label?: string;
  orientation?: 'horizontal' | 'vertical';
  className?: string;
}

export function Divider({ label, orientation = 'horizontal', className }: DividerProps) {
  if (orientation === 'vertical') {
    return <div className={cn('w-px bg-gray-200', className)} />;
  }

  if (label) {
    return (
      <div className={cn('flex items-center gap-4', className)}>
        <div className="flex-1 h-px bg-gray-200" />
        <span className="text-sm text-gray-500 font-medium">{label}</span>
        <div className="flex-1 h-px bg-gray-200" />
      </div>
    );
  }

  return <div className={cn('h-px bg-gray-200', className)} />;
}
