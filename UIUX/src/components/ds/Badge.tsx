/**
 * Badge Component
 * 
 * Component hiển thị tags, labels, và status indicators
 * Hỗ trợ nhiều variants cho các use cases khác nhau
 * 
 * Usage:
 * import { Badge } from './components/ds/Badge';
 * 
 * <Badge variant="model">GPT-4</Badge>
 * <Badge variant="topic">Marketing</Badge>
 * <Badge variant="status">Active</Badge>
 * <Badge variant="level">Expert</Badge>
 */

import { cn } from '../ui/utils';
import { X } from 'lucide-react';

export type BadgeVariant = 
  | 'default'
  | 'model'
  | 'topic'
  | 'status'
  | 'level'
  | 'success'
  | 'warning'
  | 'error'
  | 'discovery';

export type BadgeSize = 'sm' | 'md' | 'lg';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: BadgeSize;
  className?: string;
  onRemove?: () => void;
  icon?: React.ReactNode;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: 'bg-gray-100 text-gray-700 border-gray-200',
  model: 'bg-blue-50 text-blue-700 border-blue-200',
  topic: 'bg-purple-50 text-purple-700 border-purple-200',
  status: 'bg-green-50 text-green-700 border-green-200',
  level: 'bg-amber-50 text-amber-700 border-amber-200',
  success: 'bg-green-50 text-green-700 border-green-200',
  warning: 'bg-yellow-50 text-yellow-700 border-yellow-200',
  error: 'bg-red-50 text-red-700 border-red-200',
  discovery: 'bg-emerald-50 text-emerald-700 border-emerald-200',
};

const sizeClasses: Record<BadgeSize, string> = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-2.5 py-1 text-sm',
  lg: 'px-3 py-1.5 text-base',
};

export function Badge({
  children,
  variant = 'default',
  size = 'md',
  className,
  onRemove,
  icon,
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-md font-medium border transition-colors',
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
      {onRemove && (
        <button
          onClick={onRemove}
          className="shrink-0 hover:opacity-70 transition-opacity"
          aria-label="Remove"
        >
          <X className="h-3 w-3" />
        </button>
      )}
    </span>
  );
}
