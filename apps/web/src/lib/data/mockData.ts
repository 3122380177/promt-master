import { Prompt } from '@/types'

export const mockPrompts: Prompt[] = [
  {
    id: '1',
    title: 'React Component Generator',
    content: `Create a React component named {componentName} that {functionality}. 

Requirements:
- Use TypeScript
- Include proper prop types
- Add comments for complex logic
- Follow React best practices
- Use modern hooks (useState, useEffect)

Additional context: {context}`,
    author: 'Sarah Chen',
    authorLevel: 'Expert',
    models: ['gpt4', 'claude', 'copilot'],
    topics: ['coding', 'productivity'],
    variables: ['componentName', 'functionality', 'context'],
    stats: {
      likes: 234,
      remixes: 45,
      score: 892,
      views: 1250,
      bookmarks: 89
    },
    isDiscovery: true,
    createdAt: '2024-01-10T00:00:00.000Z',
  },
  {
    id: '2',
    title: 'Marketing Copy for Product Launch',
    content: `Write compelling marketing copy for launching {productName}.

Product description: {productDescription}
Target audience: {targetAudience}
Key benefits: {keyBenefits}

Requirements:
- Create attention-grabbing headline
- Write engaging product description (100-150 words)
- Include clear call-to-action
- Highlight unique selling points
- Use persuasive language`,
    author: 'Mike Rodriguez',
    authorLevel: 'Advanced',
    models: ['gpt4', 'claude'],
    topics: ['marketing', 'writing'],
    variables: ['productName', 'productDescription', 'targetAudience', 'keyBenefits'],
    stats: {
      likes: 189,
      remixes: 32,
      score: 654,
      views: 980,
      bookmarks: 67
    },
    createdAt: '2024-01-12T00:00:00.000Z',
  },
  {
    id: '3',
    title: 'Visual Design Concept Generator',
    content: `Generate a design concept for {designType} with the following specifications:

Style: {styleKeywords}
Mood: {moodDescription}
Color palette: {colorPreferences}
Target audience: {audience}

Please provide:
- Visual composition ideas
- Color scheme recommendations
- Typography suggestions
- Layout structure
- Reference inspirations`,
    author: 'Emma Watson',
    authorLevel: 'Expert',
    models: ['midjourney', 'dalle'],
    topics: ['design', 'creative'],
    variables: ['designType', 'styleKeywords', 'moodDescription', 'colorPreferences', 'audience'],
    stats: {
      likes: 312,
      remixes: 67,
      score: 1024,
      views: 1580,
      bookmarks: 124
    },
    createdAt: '2024-01-08T00:00:00.000Z',
  },
  {
    id: '4',
    title: 'SQL Query Optimizer',
    content: `Analyze and optimize this SQL query:

{sqlQuery}

Database context:
- Database type: {dbType}
- Table sizes: {tableSizes}
- Current performance issue: {performanceIssue}

Please provide:
- Optimized query version
- Explanation of changes
- Index recommendations
- Performance improvement estimation`,
    author: 'David Park',
    models: ['gpt4', 'claude'],
    topics: ['coding', 'data'],
    variables: ['sqlQuery', 'dbType', 'tableSizes', 'performanceIssue'],
    stats: {
      likes: 156,
      remixes: 23,
      score: 478,
      views: 720,
      bookmarks: 45
    },
    createdAt: '2024-01-11T00:00:00.000Z',
  },
  {
    id: '5',
    title: 'Learning Path Creator',
    content: `Create a comprehensive learning path for {skillName}.

Current level: {currentLevel}
Goal: {learningGoal}
Time available: {timeCommitment} per week
Learning style: {learningStyle}

Please provide:
- Structured curriculum with phases
- Recommended resources (books, courses, tutorials)
- Practical projects for each phase
- Milestone checkpoints
- Estimated timeline`,
    author: 'Lisa Nguyen',
    models: ['gpt4', 'claude', 'gemini'],
    topics: ['learning', 'productivity'],
    variables: ['skillName', 'currentLevel', 'learningGoal', 'timeCommitment', 'learningStyle'],
    stats: {
      likes: 278,
      remixes: 54,
      score: 823,
      views: 1340,
      bookmarks: 102
    },
    isDiscovery: true,
    createdAt: '2024-01-09T00:00:00.000Z',
  },
]
