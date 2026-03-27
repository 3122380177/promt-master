export interface Prompt {
  id: string;
  title: string;
  content: string;
  author: string;
  authorLevel?: string;
  models: string[];
  topics: string[];
  variables?: string[];
  likes: number;
  remixes: number;
  score: number;
  isDiscovery?: boolean;
  parentId?: string;
  parentTitle?: string;
  rootId?: string;
  rootTitle?: string;
  createdAt: Date;
}
