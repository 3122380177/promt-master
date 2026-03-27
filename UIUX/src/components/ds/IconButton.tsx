/**
 * IconButton Component
 * 
 * Button component chỉ hiển thị icon, không có text
 * Với tooltip và accessibility support
 * 
 * Usage:
 * import { IconButton } from './components/ds/IconButton';
 * import { Heart, Share } from 'lucide-react';
 * 
 * <IconButton 
 *   icon={Heart} 
 *   label="Like"
 *   variant="ghost"
 *   size="md"
 *   onClick={() => {}}
 * />
 */

import { LucideIcon } from 'lucide-react';
import { cn } from '../ui/utils';

export type IconButtonVariant = 'default' | 'ghost' | 'outline' | 'destructive';
export type IconButtonSize = 'sm' | 'md' | 'lg';

interface IconButtonProps {
  icon: LucideIcon;
  label: string; // For accessibility
  variant?: IconButtonVariant;
  size?: IconButtonSize;
  onClick?: () => void;
  disabled?: boolean;
  active?: boolean;
  className?: string;
}

const variantClasses: Record<IconButtonVariant, string> = {
  default: 'bg-gray-100 text-gray-900 hover:bg-gray-200',
  ghost: 'text-gray-600 hover:bg-gray-100 hover:text-gray-900',
  outline: 'border border-gray-300 text-gray-700 hover:bg-gray-50',
  destructive: 'text-red-600 hover:bg-red-50',
};

const sizeClasses: Record<IconButtonSize, string> = {
  sm: 'h-8 w-8',
  md: 'h-9 w-9',
  lg: 'h-10 w-10',
};

const iconSizeClasses: Record<IconButtonSize, string> = {
  sm: 'h-4 w-4',
  md: 'h-5 w-5',
  lg: 'h-6 w-6',
};

export function IconButton({
  icon: Icon,
  label,
  variant = 'ghost',
  size = 'md',
  onClick,
  disabled = false,
  active = false,
  className,
}: IconButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className={cn(
        'inline-flex items-center justify-center rounded-lg transition-all',
        'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        variantClasses[variant],
        sizeClasses[size],
        active && 'bg-blue-50 text-blue-600 hover:bg-blue-100',
        className
      )}
    >
      <Icon className={iconSizeClasses[size]} />
    </button>
  );
}
