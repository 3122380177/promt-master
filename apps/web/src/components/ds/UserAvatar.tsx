/**
 * UserAvatar Component
 * 
 * Component hiển thị avatar người dùng với fallback và level badge
 * Hỗ trợ nhiều sizes và hiển thị user level/rank
 * 
 * Usage:
 * import { UserAvatar } from './components/ds/UserAvatar';
 * 
 * <UserAvatar 
 *   username="John Doe" 
 *   avatarUrl="/avatar.jpg"
 *   level="Expert"
 *   size="md"
 * />
 */

import { cn } from '../ui/utils';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

interface UserAvatarProps {
  username: string;
  avatarUrl?: string;
  level?: string;
  size?: AvatarSize;
  showLevel?: boolean;
  className?: string;
  onClick?: () => void;
}

const sizeClasses: Record<AvatarSize, string> = {
  xs: 'h-6 w-6 text-xs',
  sm: 'h-8 w-8 text-sm',
  md: 'h-10 w-10 text-base',
  lg: 'h-12 w-12 text-lg',
  xl: 'h-16 w-16 text-xl',
};

const levelColors: Record<string, string> = {
  Novice: 'bg-gray-500',
  Apprentice: 'bg-blue-500',
  Expert: 'bg-purple-500',
  Master: 'bg-amber-500',
  Grandmaster: 'bg-red-500',
};

function getInitials(name: string): string {
  return name
    .split(' ')
    .map(part => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

function getLevelColor(level?: string): string {
  if (!level) return 'bg-gray-500';
  return levelColors[level] || 'bg-gray-500';
}

export function UserAvatar({
  username,
  avatarUrl,
  level,
  size = 'md',
  showLevel = true,
  className,
  onClick,
}: UserAvatarProps) {
  return (
    <div 
      className={cn('relative inline-block', className)}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      {avatarUrl ? (
        <img
          src={avatarUrl}
          alt={username}
          className={cn(
            'rounded-full object-cover',
            sizeClasses[size],
            onClick && 'cursor-pointer hover:opacity-80 transition-opacity'
          )}
        />
      ) : (
        <div
          className={cn(
            'rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold',
            sizeClasses[size],
            onClick && 'cursor-pointer hover:opacity-80 transition-opacity'
          )}
        >
          {getInitials(username)}
        </div>
      )}
      
      {showLevel && level && (
        <div
          className={cn(
            'absolute -bottom-1 -right-1 rounded-full border-2 border-white flex items-center justify-center',
            getLevelColor(level),
            size === 'xs' ? 'h-3 w-3' : 'h-4 w-4',
            size === 'xl' && 'h-6 w-6'
          )}
          title={level}
        >
          <span className="text-white text-[8px] font-bold">
            {level?.[0]}
          </span>
        </div>
      )}
    </div>
  );
}
