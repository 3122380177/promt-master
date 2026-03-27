/**
 * Stat Component
 * 
 * Component hiển thị statistics/metrics
 * Với icon, label, value và trend indicator
 * 
 * Usage:
 * import { Stat, StatGroup } from './components/ds/Stat';
 * import { Heart, Eye, GitFork } from 'lucide-react';
 * 
 * <StatGroup>
 *   <Stat icon={Heart} label="Likes" value={1234} />
 *   <Stat icon={Eye} label="Views" value={5678} trend={{ value: 12, direction: 'up' }} />
 *   <Stat icon={GitFork} label="Remixes" value={89} />
 * </StatGroup>
 */

import { LucideIcon } from 'lucide-react';
import { cn } from '../ui/utils';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface StatProps {
  icon?: LucideIcon;
  label: string;
  value: number | string;
  trend?: {
    value: number;
    direction: 'up' | 'down';
  };
  className?: string;
}

interface StatGroupProps {
  children: React.ReactNode;
  className?: string;
}

export function Stat({ icon: Icon, label, value, trend, className }: StatProps) {
  return (
    <div className={cn('flex flex-col gap-1', className)}>
      <div className="flex items-center gap-2">
        {Icon && <Icon className="h-4 w-4 text-gray-500" />}
        <span className="text-sm text-gray-600">{label}</span>
      </div>
      
      <div className="flex items-center gap-2">
        <span className="text-2xl font-bold text-gray-900">
          {typeof value === 'number' ? value.toLocaleString() : value}
        </span>
        
        {trend && (
          <span
            className={cn(
              'flex items-center gap-0.5 text-xs font-medium',
              trend.direction === 'up' ? 'text-green-600' : 'text-red-600'
            )}
          >
            {trend.direction === 'up' ? (
              <TrendingUp className="h-3 w-3" />
            ) : (
              <TrendingDown className="h-3 w-3" />
            )}
            {trend.value}%
          </span>
        )}
      </div>
    </div>
  );
}

export function StatGroup({ children, className }: StatGroupProps) {
  return (
    <div className={cn('grid grid-cols-2 gap-6 md:grid-cols-4', className)}>
      {children}
    </div>
  );
}
