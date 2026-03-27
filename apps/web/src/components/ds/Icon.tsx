/**
 * Icon Component
 * 
 * Wrapper component cho lucide-react icons với consistent sizing và styling
 * 
 * Usage:
 * import { Icon } from './components/ds/Icon';
 * import { Heart, Star } from 'lucide-react';
 * 
 * <Icon icon={Heart} size="sm" />
 * <Icon icon={Star} size="md" className="text-yellow-500" />
 */

import { LucideIcon } from 'lucide-react';
import { cn } from '../ui/utils';

export type IconSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

interface IconProps {
  icon: LucideIcon;
  size?: IconSize;
  className?: string;
  filled?: boolean;
}

const sizeClasses: Record<IconSize, string> = {
  xs: 'h-3 w-3',
  sm: 'h-4 w-4',
  md: 'h-5 w-5',
  lg: 'h-6 w-6',
  xl: 'h-8 w-8',
};

export function Icon({ icon: IconComponent, size = 'md', className, filled = false }: IconProps) {
  return (
    <IconComponent
      className={cn(
        sizeClasses[size],
        filled && 'fill-current',
        className
      )}
    />
  );
}
