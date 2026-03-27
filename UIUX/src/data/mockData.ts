import { Prompt } from '../types';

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
    models: ['ChatGPT', 'Claude', 'GitHub Copilot'],
    topics: ['Coding', 'Productivity'],
    variables: ['componentName', 'functionality', 'context'],
    likes: 234,
    remixes: 45,
    score: 892,
    isDiscovery: true,
    createdAt: new Date('2024-01-10'),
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
    models: ['ChatGPT', 'Claude'],
    topics: ['Marketing', 'Content Writing'],
    variables: ['productName', 'productDescription', 'targetAudience', 'keyBenefits'],
    likes: 189,
    remixes: 32,
    score: 654,
    createdAt: new Date('2024-01-12'),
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
    models: ['Midjourney', 'Stable Diffusion'],
    topics: ['Design', 'Creative'],
    variables: ['designType', 'styleKeywords', 'moodDescription', 'colorPreferences', 'audience'],
    likes: 312,
    remixes: 67,
    score: 1024,
    createdAt: new Date('2024-01-08'),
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
    models: ['ChatGPT', 'Claude'],
    topics: ['Coding', 'Data Analysis'],
    variables: ['sqlQuery', 'dbType', 'tableSizes', 'performanceIssue'],
    likes: 156,
    remixes: 23,
    score: 478,
    createdAt: new Date('2024-01-11'),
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
    models: ['ChatGPT', 'Claude', 'Gemini'],
    topics: ['Learning', 'Productivity'],
    variables: ['skillName', 'currentLevel', 'learningGoal', 'timeCommitment', 'learningStyle'],
    likes: 278,
    remixes: 54,
    score: 823,
    isDiscovery: true,
    createdAt: new Date('2024-01-09'),
  },
  {
    id: '6',
    title: 'Blog Post Outliner',
    content: `Create a detailed blog post outline for: {blogTopic}

Target keywords: {keywords}
Word count goal: {wordCount}
Target audience: {audience}

Structure should include:
- Compelling title options (3-5)
- Introduction hook
- Main sections with subpoints
- Conclusion with CTA
- Meta description (150 characters)`,
    author: 'Alex Thompson',
    models: ['ChatGPT', 'Claude'],
    topics: ['Content Writing', 'Marketing'],
    variables: ['blogTopic', 'keywords', 'wordCount', 'audience'],
    likes: 203,
    remixes: 41,
    score: 687,
    createdAt: new Date('2024-01-13'),
  },
  {
    id: '7',
    title: 'Code Reviewer Assistant',
    content: `Review this code and provide detailed feedback:

{codeSnippet}

Language: {programmingLanguage}
Context: {codeContext}

Review for:
- Code quality and readability
- Potential bugs or edge cases
- Performance optimization opportunities
- Security vulnerabilities
- Best practices adherence
- Suggested improvements with examples`,
    author: 'Kevin Zhang',
    authorLevel: 'Expert',
    models: ['ChatGPT', 'Claude', 'GitHub Copilot'],
    topics: ['Coding', 'Productivity'],
    variables: ['codeSnippet', 'programmingLanguage', 'codeContext'],
    likes: 445,
    remixes: 89,
    score: 1456,
    createdAt: new Date('2024-01-07'),
  },
  {
    id: '8',
    title: 'Enhanced Code Reviewer v2',
    content: `Perform an advanced code review with architectural analysis:

{codeSnippet}

Language: {programmingLanguage}
Context: {codeContext}
Architecture pattern: {architecturePattern}

Review for:
- Code quality and readability
- Potential bugs or edge cases
- Performance optimization opportunities
- Security vulnerabilities
- Best practices adherence
- SOLID principles compliance
- Design pattern usage
- Testing recommendations
- Suggested improvements with examples`,
    author: 'Sarah Chen',
    authorLevel: 'Expert',
    models: ['ChatGPT', 'Claude', 'GitHub Copilot'],
    topics: ['Coding', 'Productivity'],
    variables: ['codeSnippet', 'programmingLanguage', 'codeContext', 'architecturePattern'],
    likes: 178,
    remixes: 12,
    score: 523,
    parentId: '7',
    parentTitle: 'Code Reviewer Assistant',
    rootId: '7',
    rootTitle: 'Code Reviewer Assistant',
    createdAt: new Date('2024-01-14'),
  },
  {
    id: '9',
    title: 'Data Visualization Concept',
    content: `Design a data visualization for {dataType}:

Data characteristics:
- Dataset size: {dataSize}
- Key metrics: {keyMetrics}
- Time period: {timePeriod}
- Audience: {audienceType}

Provide recommendations for:
- Chart type selection with rationale
- Visual hierarchy and layout
- Color scheme for data categories
- Interactive elements (if applicable)
- Annotations and labels strategy`,
    author: 'Maria Garcia',
    models: ['ChatGPT', 'Claude'],
    topics: ['Data Analysis', 'Design'],
    variables: ['dataType', 'dataSize', 'keyMetrics', 'timePeriod', 'audienceType'],
    likes: 167,
    remixes: 28,
    score: 534,
    createdAt: new Date('2024-01-12'),
  },
  {
    id: '10',
    title: 'Product Image Prompt',
    content: `Professional product photography of {productName}:

Style: {photographyStyle}
Setting: {environment}
Lighting: {lightingType}
Angle: {cameraAngle}

Additional details:
- Product features to highlight: {keyFeatures}
- Brand aesthetic: {brandAesthetic}
- Color palette: {colorPalette}

Create a photorealistic image with commercial quality, sharp focus, high resolution, professional composition`,
    author: 'Tom Wilson',
    models: ['Midjourney', 'Stable Diffusion'],
    topics: ['Design', 'Marketing', 'Creative'],
    variables: ['productName', 'photographyStyle', 'environment', 'lightingType', 'cameraAngle', 'keyFeatures', 'brandAesthetic', 'colorPalette'],
    likes: 389,
    remixes: 73,
    score: 1187,
    isDiscovery: true,
    createdAt: new Date('2024-01-06'),
  },
];
