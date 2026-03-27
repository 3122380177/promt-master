/**
 * SearchInput Component
 * 
 * Enhanced input component với search icon và clear button
 * 
 * Usage:
 * import { SearchInput } from './components/ds/SearchInput';
 * 
 * <SearchInput
 *   value={query}
 *   onChange={setQuery}
 *   placeholder="Search prompts..."
 *   onClear={() => setQuery('')}
 * />
 */

import { Search, X } from 'lucide-react';
import { cn } from '../ui/utils';

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  onClear?: () => void;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

const sizeClasses = {
  sm: 'h-9 text-sm pl-9 pr-9',
  md: 'h-10 text-base pl-10 pr-10',
  lg: 'h-12 text-lg pl-12 pr-12',
};

const iconSizeClasses = {
  sm: 'h-4 w-4',
  md: 'h-5 w-5',
  lg: 'h-6 w-6',
};

export function SearchInput({
  value,
  onChange,
  placeholder = 'Search...',
  onClear,
  className,
  size = 'md',
}: SearchInputProps) {
  return (
    <div className={cn('relative', className)}>
      <Search
        className={cn(
          'absolute left-3 top-1/2 -translate-y-1/2 text-gray-400',
          iconSizeClasses[size]
        )}
      />
      
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={cn(
          'w-full rounded-lg border border-gray-300 bg-white transition-colors',
          'placeholder:text-gray-400',
          'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent',
          sizeClasses[size],
          className
        )}
      />
      
      {value && onClear && (
        <button
          onClick={onClear}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
          aria-label="Clear search"
        >
          <X className={iconSizeClasses[size]} />
        </button>
      )}
    </div>
  );
}
