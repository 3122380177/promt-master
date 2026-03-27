import { PromptCard } from './PromptCard';
import { Prompt } from '../types';

interface PromptFeedProps {
  prompts: Prompt[];
  onNavigateToDetail: (promptId: string) => void;
  onNavigateToRemix: (promptId: string) => void;
}

export function PromptFeed({ prompts, onNavigateToDetail, onNavigateToRemix }: PromptFeedProps) {
  if (prompts.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">No prompts found. Try adjusting your filters.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {prompts.map((prompt) => (
        <PromptCard 
          key={prompt.id} 
          prompt={prompt}
          onNavigateToDetail={onNavigateToDetail}
          onNavigateToRemix={onNavigateToRemix}
        />
      ))}
    </div>
  );
}
