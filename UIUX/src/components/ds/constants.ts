/**
 * Design System Constants
 * 
 * Centralized constants cho design system
 * Sử dụng file này để maintain consistency
 */

// AI Models
export const AI_MODELS = [
  'GPT-4',
  'GPT-3.5',
  'Claude',
  'Claude Opus',
  'Claude Sonnet',
  'Gemini',
  'Gemini Pro',
  'DALL-E',
  'Midjourney',
  'Stable Diffusion',
  'Llama',
  'Mistral',
] as const;

export type AIModel = typeof AI_MODELS[number];

// Topics/Categories
export const TOPICS = [
  'Marketing',
  'Coding',
  'Writing',
  'Design',
  'SEO',
  'Social Media',
  'Email',
  'Research',
  'Education',
  'Business',
  'Creative',
  'Analysis',
  'Translation',
  'Brainstorming',
  'Productivity',
] as const;

export type Topic = typeof TOPICS[number];

// User Levels
export const USER_LEVELS = [
  'Novice',
  'Apprentice',
  'Expert',
  'Master',
  'Grandmaster',
] as const;

export type UserLevel = typeof USER_LEVELS[number];

// Level Requirements (XP needed)
export const LEVEL_REQUIREMENTS: Record<UserLevel, number> = {
  Novice: 0,
  Apprentice: 100,
  Expert: 500,
  Master: 2000,
  Grandmaster: 5000,
};

// Level Colors (for badges and UI)
export const LEVEL_COLORS: Record<UserLevel, string> = {
  Novice: 'bg-gray-500',
  Apprentice: 'bg-blue-500',
  Expert: 'bg-purple-500',
  Master: 'bg-amber-500',
  Grandmaster: 'bg-red-500',
};

// Gamification Points
export const POINTS = {
  CREATE_PROMPT: 10,
  LIKE_RECEIVED: 2,
  REMIX_RECEIVED: 5,
  DISCOVERY_BADGE: 20,
  COMMENT: 1,
  BOOKMARK_RECEIVED: 3,
} as const;

// Sort Options
export const SORT_OPTIONS = [
  { value: 'score', label: 'Top Rated' },
  { value: 'recent', label: 'Most Recent' },
  { value: 'likes', label: 'Most Liked' },
  { value: 'remixes', label: 'Most Remixed' },
  { value: 'trending', label: 'Trending' },
] as const;

export type SortOption = typeof SORT_OPTIONS[number]['value'];

// Time Filters
export const TIME_FILTERS = [
  { value: 'all', label: 'All Time' },
  { value: 'today', label: 'Today' },
  { value: 'week', label: 'This Week' },
  { value: 'month', label: 'This Month' },
  { value: 'year', label: 'This Year' },
] as const;

export type TimeFilter = typeof TIME_FILTERS[number]['value'];

// Responsive Breakpoints (px)
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const;

// Animation Durations (ms)
export const ANIMATION_DURATION = {
  fast: 150,
  normal: 300,
  slow: 500,
} as const;

// Z-Index Scale
export const Z_INDEX = {
  base: 0,
  dropdown: 1000,
  sticky: 1100,
  modal: 1300,
  popover: 1400,
  tooltip: 1500,
} as const;

// Max Limits
export const LIMITS = {
  MAX_TITLE_LENGTH: 100,
  MAX_CONTENT_LENGTH: 5000,
  MAX_MODELS: 5,
  MAX_TOPICS: 10,
  MAX_VARIABLES: 20,
  PROMPTS_PER_PAGE: 20,
} as const;

// Prompt Variables Pattern
export const VARIABLE_PATTERN = /\{([^}]+)\}/g;

// Helper Functions
export function extractVariables(content: string): string[] {
  const matches = content.match(VARIABLE_PATTERN);
  if (!matches) return [];
  return [...new Set(matches.map(m => m.slice(1, -1)))];
}

export function replaceVariables(
  content: string,
  values: Record<string, string>
): string {
  return content.replace(VARIABLE_PATTERN, (match, varName) => {
    return values[varName] || match;
  });
}

export function getLevelFromXP(xp: number): UserLevel {
  if (xp >= LEVEL_REQUIREMENTS.Grandmaster) return 'Grandmaster';
  if (xp >= LEVEL_REQUIREMENTS.Master) return 'Master';
  if (xp >= LEVEL_REQUIREMENTS.Expert) return 'Expert';
  if (xp >= LEVEL_REQUIREMENTS.Apprentice) return 'Apprentice';
  return 'Novice';
}

export function getNextLevel(currentLevel: UserLevel): UserLevel | null {
  const levels = [...USER_LEVELS];
  const currentIndex = levels.indexOf(currentLevel);
  return levels[currentIndex + 1] || null;
}

export function getXPForNextLevel(currentXP: number): number {
  const currentLevel = getLevelFromXP(currentXP);
  const nextLevel = getNextLevel(currentLevel);
  if (!nextLevel) return LEVEL_REQUIREMENTS.Grandmaster;
  return LEVEL_REQUIREMENTS[nextLevel];
}

// Date Formatting
export function formatRelativeTime(date: Date): string {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const months = Math.floor(days / 30);
  const years = Math.floor(days / 365);

  if (seconds < 60) return 'just now';
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 30) return `${days}d ago`;
  if (months < 12) return `${months}mo ago`;
  return `${years}y ago`;
}

// Number Formatting
export function formatNumber(num: number): string {
  if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
  return num.toString();
}
