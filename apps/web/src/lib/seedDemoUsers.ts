import { User } from '@/features/auth/AuthContext';

/**
 * Seed demo users into localStorage for testing
 * Call this once to populate demo accounts
 */
export function seedDemoUsers() {
  const MOCK_USERS_KEY = 'prompt_library_users';
  
  const demoUsers: User[] = [
    {
      id: 'demo_user_1',
      email: 'demo@promptlibrary.com',
      username: 'DemoUser',
      avatar: undefined,
      bio: 'Welcome to PromptHub! I\'m here to help you explore the platform.',
      level: 'Expert',
      points: 850,
      badges: ['first_prompt', 'early_adopter', '100_likes'],
      interests: {
        topics: ['coding', 'writing', 'productivity'],
        models: ['chatgpt', 'claude', 'copilot'],
      },
      createdAt: new Date('2024-01-01').toISOString(),
    },
    {
      id: 'demo_user_2',
      email: 'sarah@example.com',
      username: 'SarahChen',
      level: 'Master',
      points: 2450,
      badges: ['prompt_master', 'community_hero', '1000_likes'],
      interests: {
        topics: ['coding', 'design', 'data'],
        models: ['chatgpt', 'claude', 'copilot', 'midjourney'],
      },
      createdAt: new Date('2023-12-15').toISOString(),
    },
    {
      id: 'demo_user_3',
      email: 'mike@example.com',
      username: 'MikeRodriguez',
      level: 'Apprentice',
      points: 380,
      badges: ['first_prompt', 'remix_master'],
      interests: {
        topics: ['marketing', 'writing', 'creative'],
        models: ['chatgpt', 'claude'],
      },
      createdAt: new Date('2024-01-05').toISOString(),
    },
  ];

  // Check if users already exist
  const existingUsers = localStorage.getItem(MOCK_USERS_KEY);
  
  if (!existingUsers) {
    localStorage.setItem(MOCK_USERS_KEY, JSON.stringify(demoUsers));
    console.log('✅ Demo users seeded successfully!');
    console.log('📧 Login credentials:');
    console.log('   Email: demo@promptlibrary.com');
    console.log('   Password: (any password works in demo mode)');
  } else {
    console.log('ℹ️ Demo users already exist');
  }
}

// Auto-seed on import (for development)
if (typeof window !== 'undefined') {
  seedDemoUsers();
}
