/**
 * TagInput Component
 * 
 * Input component để thêm/xóa tags (topics, models, etc.)
 * 
 * Usage:
 * import { TagInput } from './components/ds/TagInput';
 * 
 * <TagInput
 *   tags={['GPT-4', 'Claude']}
 *   onTagsChange={setTags}
 *   placeholder="Add AI model..."
 *   variant="model"
 *   suggestions={['GPT-4', 'Claude', 'Gemini']}
 * />
 */

import { useState, KeyboardEvent } from 'react';
import { Badge, BadgeVariant } from './Badge';
import { cn } from '../ui/utils';
import { X } from 'lucide-react';

interface TagInputProps {
  tags: string[];
  onTagsChange: (tags: string[]) => void;
  placeholder?: string;
  variant?: BadgeVariant;
  maxTags?: number;
  suggestions?: string[];
  className?: string;
}

export function TagInput({
  tags,
  onTagsChange,
  placeholder = 'Add tag...',
  variant = 'default',
  maxTags,
  suggestions = [],
  className,
}: TagInputProps) {
  const [inputValue, setInputValue] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const filteredSuggestions = suggestions.filter(
    (suggestion) =>
      !tags.includes(suggestion) &&
      suggestion.toLowerCase().includes(inputValue.toLowerCase())
  );

  const addTag = (tag: string) => {
    const trimmedTag = tag.trim();
    if (trimmedTag && !tags.includes(trimmedTag)) {
      if (!maxTags || tags.length < maxTags) {
        onTagsChange([...tags, trimmedTag]);
        setInputValue('');
        setShowSuggestions(false);
      }
    }
  };

  const removeTag = (tagToRemove: string) => {
    onTagsChange(tags.filter((tag) => tag !== tagToRemove));
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && inputValue) {
      e.preventDefault();
      addTag(inputValue);
    } else if (e.key === 'Backspace' && !inputValue && tags.length > 0) {
      removeTag(tags[tags.length - 1]);
    }
  };

  const isMaxReached = maxTags ? tags.length >= maxTags : false;

  return (
    <div className={cn('relative', className)}>
      <div
        className={cn(
          'flex flex-wrap gap-2 p-3 rounded-lg border border-gray-300 bg-white',
          'focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-transparent',
          'transition-all'
        )}
      >
        {tags.map((tag) => (
          <Badge key={tag} variant={variant} onRemove={() => removeTag(tag)}>
            {tag}
          </Badge>
        ))}

        {!isMaxReached && (
          <input
            type="text"
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value);
              setShowSuggestions(true);
            }}
            onKeyDown={handleKeyDown}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
            placeholder={tags.length === 0 ? placeholder : ''}
            className="flex-1 min-w-[120px] outline-none text-sm bg-transparent"
          />
        )}
      </div>

      {showSuggestions && filteredSuggestions.length > 0 && (
        <div className="absolute z-10 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg max-h-48 overflow-y-auto">
          {filteredSuggestions.map((suggestion) => (
            <button
              key={suggestion}
              onClick={() => addTag(suggestion)}
              className="w-full px-3 py-2 text-left text-sm hover:bg-gray-100 transition-colors"
            >
              {suggestion}
            </button>
          ))}
        </div>
      )}

      {maxTags && (
        <p className="mt-1 text-xs text-gray-500">
          {tags.length}/{maxTags} tags
        </p>
      )}
    </div>
  );
}
