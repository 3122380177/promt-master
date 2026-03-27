'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface User {
  id: string;
  email: string;
  username: string;
  avatar?: string;
  bio?: string;
  level: 'Novice' | 'Apprentice' | 'Expert' | 'Master' | 'Grandmaster';
  points: number;
  badges: string[];
  interests: {
    topics: string[];
    models: string[];
  };
  createdAt: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signup: (email: string, password: string, username: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
  completeOnboarding: (data: { topics: string[]; models: string[] }) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users database
const MOCK_USERS_KEY = 'prompt_library_users';
const CURRENT_USER_KEY = 'prompt_library_current_user';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load user from localStorage on mount
  useEffect(() => {
    if (typeof window === 'undefined') {
      setIsLoading(false);
      return;
    }
    
    const storedUser = localStorage.getItem(CURRENT_USER_KEY);
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error('Failed to parse stored user', e);
      }
    }
    setIsLoading(false);
  }, []);

  // Save user to localStorage whenever it changes
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    if (user) {
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(CURRENT_USER_KEY);
    }
  }, [user]);

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));

    // Get stored users
    const usersJson = typeof window !== 'undefined' ? localStorage.getItem(MOCK_USERS_KEY) : null;
    const users: User[] = usersJson ? JSON.parse(usersJson) : [];

    // Find user
    const foundUser = users.find(u => u.email === email);

    if (!foundUser) {
      setIsLoading(false);
      return { success: false, error: 'User not found. Please sign up first.' };
    }

    // In real app, verify password hash here
    // For demo, just check if password is not empty
    if (!password) {
      setIsLoading(false);
      return { success: false, error: 'Invalid password' };
    }

    setUser(foundUser);
    setIsLoading(false);
    return { success: true };
  };

  const signup = async (
    email: string,
    password: string,
    username: string
  ): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Validate
    if (!email || !password || !username) {
      setIsLoading(false);
      return { success: false, error: 'All fields are required' };
    }

    if (password.length < 6) {
      setIsLoading(false);
      return { success: false, error: 'Password must be at least 6 characters' };
    }

    // Get existing users
    const usersJson = typeof window !== 'undefined' ? localStorage.getItem(MOCK_USERS_KEY) : null;
    const users: User[] = usersJson ? JSON.parse(usersJson) : [];

    // Check if email exists
    if (users.some(u => u.email === email)) {
      setIsLoading(false);
      return { success: false, error: 'Email already registered' };
    }

    // Check if username exists
    if (users.some(u => u.username === username)) {
      setIsLoading(false);
      return { success: false, error: 'Username already taken' };
    }

    // Create new user
    const newUser: User = {
      id: `user_${Date.now()}`,
      email,
      username,
      level: 'Novice',
      points: 0,
      badges: [],
      interests: {
        topics: [],
        models: [],
      },
      createdAt: new Date().toISOString(),
    };

    // Save to mock database
    users.push(newUser);
    if (typeof window !== 'undefined') {
      localStorage.setItem(MOCK_USERS_KEY, JSON.stringify(users));
    }

    setUser(newUser);
    setIsLoading(false);
    return { success: true };
  };

  const logout = () => {
    setUser(null);
  };

  const updateUser = (updates: Partial<User>) => {
    if (!user) return;

    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);

    // Update in mock database
    if (typeof window !== 'undefined') {
      const usersJson = localStorage.getItem(MOCK_USERS_KEY);
      const users: User[] = usersJson ? JSON.parse(usersJson) : [];
      const userIndex = users.findIndex(u => u.id === user.id);
      if (userIndex !== -1) {
        users[userIndex] = updatedUser;
        localStorage.setItem(MOCK_USERS_KEY, JSON.stringify(users));
      }
    }
  };

  const completeOnboarding = (data: { topics: string[]; models: string[] }) => {
    if (!user) return;

    updateUser({
      interests: {
        topics: data.topics,
        models: data.models,
      },
    });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        signup,
        logout,
        updateUser,
        completeOnboarding,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
