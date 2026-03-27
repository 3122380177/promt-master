export interface Prompt {
  id: string
  title: string
  content: string
  author: string
  authorLevel?: string
  models: string[]
  topics: string[]
  variables?: string[]
  stats: {
    likes: number
    remixes: number
    score: number
    views: number
    bookmarks: number
  }
  isDiscovery?: boolean
  parentId?: string
  parentTitle?: string
  rootId?: string
  rootTitle?: string
  createdAt: string
}

export interface AIModel {
  id: string
  name: string
  color: string
}

export interface Topic {
  id: string
  name: string
  color: string
}

export interface User {
  id: string
  email: string
  username: string
  avatar?: string
  bio?: string
  level: 'Novice' | 'Apprentice' | 'Expert' | 'Master' | 'Grandmaster'
  points: number
  badges: string[]
  interests: {
    topics: string[]
    models: string[]
  }
  createdAt: string
}
