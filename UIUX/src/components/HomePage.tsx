import { useState } from 'react';
import { Header } from './Header';
import { FilterSection } from './FilterSection';
import { PromptFeed } from './PromptFeed';
import { mockPrompts } from '../data/mockData';

interface HomePageProps {
  onNavigateToDetail: (promptId: string) => void;
  onNavigateToCreate: () => void;
  onNavigateToRemix: (promptId: string) => void;
  onShowAuth?: () => void;
}

export function HomePage({ 
  onNavigateToDetail, 
  onNavigateToCreate, 
  onNavigateToRemix,
  onShowAuth 
}: HomePageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedModels, setSelectedModels] = useState<string[]>([]);
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);

  // Filter prompts based on search and filters
  const filteredPrompts = mockPrompts.filter(prompt => {
    // Search filter
    const matchesSearch = searchQuery === '' || 
      prompt.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prompt.content.toLowerCase().includes(searchQuery.toLowerCase());

    // Model filter
    const matchesModel = selectedModels.length === 0 || 
      prompt.models.some(model => selectedModels.includes(model));

    // Topic filter
    const matchesTopic = selectedTopics.length === 0 || 
      prompt.topics.some(topic => selectedTopics.includes(topic));

    return matchesSearch && matchesModel && matchesTopic;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onNavigateToCreate={onNavigateToCreate}
        onShowAuth={onShowAuth}
      />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <FilterSection
          selectedModels={selectedModels}
          selectedTopics={selectedTopics}
          onModelsChange={setSelectedModels}
          onTopicsChange={setSelectedTopics}
        />
        
        <PromptFeed 
          prompts={filteredPrompts}
          onNavigateToDetail={onNavigateToDetail}
          onNavigateToRemix={onNavigateToRemix}
        />
      </main>
    </div>
  );
}