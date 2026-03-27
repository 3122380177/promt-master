import { Filter } from 'lucide-react';

const AI_MODELS = [
  'ChatGPT',
  'Claude',
  'Gemini',
  'Midjourney',
  'Stable Diffusion',
  'GitHub Copilot',
];

const TOPICS = [
  'Coding',
  'Content Writing',
  'Marketing',
  'Design',
  'Productivity',
  'Learning',
  'Data Analysis',
  'Creative',
];

interface FilterSectionProps {
  selectedModels: string[];
  selectedTopics: string[];
  onModelsChange: (models: string[]) => void;
  onTopicsChange: (topics: string[]) => void;
}

export function FilterSection({
  selectedModels,
  selectedTopics,
  onModelsChange,
  onTopicsChange,
}: FilterSectionProps) {
  const toggleModel = (model: string) => {
    if (selectedModels.includes(model)) {
      onModelsChange(selectedModels.filter(m => m !== model));
    } else {
      onModelsChange([...selectedModels, model]);
    }
  };

  const toggleTopic = (topic: string) => {
    if (selectedTopics.includes(topic)) {
      onTopicsChange(selectedTopics.filter(t => t !== topic));
    } else {
      onTopicsChange([...selectedTopics, topic]);
    }
  };

  const clearAllFilters = () => {
    onModelsChange([]);
    onTopicsChange([]);
  };

  const hasActiveFilters = selectedModels.length > 0 || selectedTopics.length > 0;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Filter className="h-5 w-5 text-gray-600" />
          <h2 className="font-semibold text-gray-900">Matrix Filters</h2>
        </div>
        {hasActiveFilters && (
          <button
            onClick={clearAllFilters}
            className="text-sm text-blue-600 hover:text-blue-700"
          >
            Clear all
          </button>
        )}
      </div>

      {/* AI Models Filter */}
      <div className="mb-4">
        <h3 className="text-sm font-medium text-gray-700 mb-2">AI Models</h3>
        <div className="flex flex-wrap gap-2">
          {AI_MODELS.map((model) => (
            <button
              key={model}
              onClick={() => toggleModel(model)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                selectedModels.includes(model)
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {model}
            </button>
          ))}
        </div>
      </div>

      {/* Topics Filter */}
      <div>
        <h3 className="text-sm font-medium text-gray-700 mb-2">Topics</h3>
        <div className="flex flex-wrap gap-2">
          {TOPICS.map((topic) => (
            <button
              key={topic}
              onClick={() => toggleTopic(topic)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                selectedTopics.includes(topic)
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {topic}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
