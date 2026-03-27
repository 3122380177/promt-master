import { AIModel, Topic, User, Prompt } from '@/types';

export const aiModels: AIModel[] = [
  { id: 'gpt4', name: 'GPT-4', color: '#10a37f' },
  { id: 'claude', name: 'Claude', color: '#cc785c' },
  { id: 'gemini', name: 'Gemini', color: '#4285f4' },
  { id: 'llama', name: 'Llama', color: '#0467df' },
  { id: 'midjourney', name: 'Midjourney', color: '#000000' },
  { id: 'dalle', name: 'DALL-E', color: '#10a37f' },
];

export const topics: Topic[] = [
  { id: 'coding', name: 'Coding', color: '#8b5cf6' },
  { id: 'writing', name: 'Writing', color: '#ec4899' },
  { id: 'design', name: 'Design', color: '#f59e0b' },
  { id: 'marketing', name: 'Marketing', color: '#10b981' },
  { id: 'productivity', name: 'Productivity', color: '#3b82f6' },
  { id: 'learning', name: 'Learning', color: '#ef4444' },
  { id: 'data', name: 'Data Analysis', color: '#6366f1' },
  { id: 'seo', name: 'SEO', color: '#14b8a6' },
];

export const currentUser: User = {
  id: 'user1',
  username: 'promptmaster',
  displayName: 'Prompt Master',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=promptmaster',
  level: 12,
  points: 3580,
  contributions: {
    prompts: 45,
    remixes: 23,
    likes: 156,
  },
  createdAt: '2025-10-15T10:00:00Z',
};

export const mockUsers: User[] = [
  currentUser,
  {
    id: 'user2',
    username: 'aiexplorer',
    displayName: 'AI Explorer',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=aiexplorer',
    level: 8,
    points: 2100,
    contributions: {
      prompts: 28,
      remixes: 15,
      likes: 89,
    },
    createdAt: '2025-11-01T10:00:00Z',
  },
  {
    id: 'user3',
    username: 'codewizard',
    displayName: 'Code Wizard',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=codewizard',
    level: 15,
    points: 5200,
    contributions: {
      prompts: 67,
      remixes: 34,
      likes: 234,
    },
    createdAt: '2025-09-20T10:00:00Z',
  },
];

export const mockPrompts: Prompt[] = [
  {
    id: 'prompt1',
    title: 'Code Review Assistant',
    content: `You are an expert code reviewer. Please review the following {{language}} code and provide:

1. Potential bugs or issues
2. Performance optimizations
3. Best practices recommendations
4. Security concerns

Code to review:
{{code}}

Focus level: {{focus_level}}`,
    author: 'Code Wizard',
    authorLevel: 'Expert',
    models: ['gpt4', 'claude'],
    topics: ['coding', 'productivity'],
    variables: ['language', 'code', 'focus_level'],
    stats: {
      likes: 342,
      remixes: 23,
      score: 1520,
      views: 1520,
      bookmarks: 156,
    },
    createdAt: '2026-01-05T10:00:00Z',
  },
  {
    id: 'prompt2',
    title: 'SEO-Optimized Blog Post Generator',
    content: `Write a comprehensive blog post about "{{topic}}" that is optimized for SEO.

Requirements:
- Target keyword: {{keyword}}
- Word count: {{word_count}} words
- Tone: {{tone}}
- Include H2 and H3 headings
- Add meta description
- Include internal linking suggestions

The post should be engaging, informative, and follow SEO best practices.`,
    author: 'AI Explorer',
    authorLevel: 'Advanced',
    models: ['gpt4', 'claude', 'gemini'],
    topics: ['writing', 'marketing', 'seo'],
    variables: ['topic', 'keyword', 'word_count', 'tone'],
    stats: {
      likes: 289,
      remixes: 18,
      score: 1234,
      views: 1234,
      bookmarks: 134,
    },
    createdAt: '2026-01-08T10:00:00Z',
  },
  {
    id: 'prompt3',
    title: 'Advanced Code Review with Security Focus',
    content: `You are a senior security-focused code reviewer. Analyze the following {{language}} code with emphasis on security:

1. Security vulnerabilities (OWASP Top 10)
2. Authentication/Authorization issues
3. Data validation and sanitization
4. Potential injection attacks
5. Cryptographic concerns
6. Performance optimizations
7. Best practices

Code to review:
{{code}}

Security focus level: {{focus_level}}
Framework: {{framework}}`,
    author: 'Prompt Master',
    authorLevel: 'Expert',
    models: ['gpt4', 'claude'],
    topics: ['coding', 'productivity'],
    variables: ['language', 'code', 'focus_level', 'framework'],
    stats: {
      likes: 156,
      remixes: 7,
      score: 567,
      views: 567,
      bookmarks: 89,
    },
    parentId: 'prompt1',
    parentTitle: 'Code Review Assistant',
    rootId: 'prompt1',
    rootTitle: 'Code Review Assistant',
    createdAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'prompt4',
    title: 'Product Description Generator',
    content: `Create a compelling product description for:

Product: {{product_name}}
Category: {{category}}
Key features: {{features}}
Target audience: {{audience}}
Tone: {{tone}}

Include:
- Attention-grabbing headline
- Benefits-focused description
- Call-to-action
- SEO keywords naturally integrated`,
    author: 'AI Explorer',
    authorLevel: 'Advanced',
    models: ['gpt4', 'claude', 'gemini'],
    topics: ['writing', 'marketing'],
    variables: ['product_name', 'category', 'features', 'audience', 'tone'],
    stats: {
      likes: 198,
      remixes: 12,
      score: 843,
      views: 843,
      bookmarks: 92,
    },
    createdAt: '2026-01-07T10:00:00Z',
  },
  {
    id: 'prompt5',
    title: 'Data Analysis Report Generator',
    content: `Analyze the following data and create a comprehensive report:

Dataset description: {{dataset_description}}
Key metrics: {{metrics}}
Analysis goal: {{goal}}

Provide:
1. Executive summary
2. Key findings
3. Trends and patterns
4. Actionable recommendations
5. Visualization suggestions

Format: {{format}}`,
    author: 'Code Wizard',
    authorLevel: 'Expert',
    models: ['gpt4', 'claude'],
    topics: ['data', 'productivity'],
    variables: ['dataset_description', 'metrics', 'goal', 'format'],
    stats: {
      likes: 234,
      remixes: 15,
      score: 987,
      views: 987,
      bookmarks: 112,
    },
    createdAt: '2026-01-06T10:00:00Z',
  },
  {
    id: 'prompt6',
    title: 'AI Art Prompt Generator for Midjourney',
    content: `Create a detailed Midjourney prompt for generating:

Subject: {{subject}}
Style: {{style}}
Mood/Atmosphere: {{mood}}
Additional details: {{details}}

Include appropriate parameters:
- Aspect ratio: {{aspect_ratio}}
- Quality: {{quality}}

Generate a well-structured Midjourney prompt with proper formatting.`,
    author: 'Prompt Master',
    authorLevel: 'Expert',
    models: ['midjourney', 'dalle', 'gpt4'],
    topics: ['design'],
    variables: ['subject', 'style', 'mood', 'details', 'aspect_ratio', 'quality'],
    stats: {
      likes: 445,
      remixes: 34,
      score: 2134,
      views: 2134,
      bookmarks: 267,
    },
    isDiscovery: true,
    createdAt: '2026-01-03T10:00:00Z',
  },
];

// Helper function to get lineage prompts
export function getPromptLineage(promptId: string): Prompt[] {
  const prompt = mockPrompts.find(p => p.id === promptId);
  if (!prompt?.parentId) return [];
  
  const lineage: Prompt[] = [];
  
  if (prompt.parentId) {
    const parent = mockPrompts.find(p => p.id === prompt.parentId);
    if (parent) lineage.push(parent);
  }
  
  if (prompt.rootId && prompt.rootId !== prompt.parentId) {
    const root = mockPrompts.find(p => p.id === prompt.rootId);
    if (root) lineage.push(root);
  }
  
  return lineage;
}

// Helper function to get remixes of a prompt
export function getPromptRemixes(promptId: string): Prompt[] {
  return mockPrompts.filter(p => 
    p.parentId === promptId || p.rootId === promptId
  );
}
