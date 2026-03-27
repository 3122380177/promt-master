import { useState, useMemo } from 'react';
import { mockPrompts, aiModels, topics } from '../data/mock';
import { PromptCard } from '../components/PromptCard';
import { Search, X, Filter as FilterIcon } from 'lucide-react';
import { Filter } from '../types';

interface SearchPageProps {
  onNavigate: (page: string, promptId?: string) => void;
}

export function SearchPage({ onNavigate }: SearchPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<Filter>({
    models: [],
    topics: [],
    search: '',
  });
  const [showFilters, setShowFilters] = useState(false);

  const toggleModel = (modelId: string) => {
    setFilter(prev => ({
      ...prev,
      models: prev.models.includes(modelId)
        ? prev.models.filter(id => id !== modelId)
        : [...prev.models, modelId],
    }));
  };

  const toggleTopic = (topicId: string) => {
    setFilter(prev => ({
      ...prev,
      topics: prev.topics.includes(topicId)
        ? prev.topics.filter(id => id !== topicId)
        : [...prev.topics, topicId],
    }));
  };

  const clearFilters = () => {
    setFilter({ models: [], topics: [], search: '' });
    setSearchQuery('');
  };

  // Search and filter
  const results = useMemo(() => {
    let filtered = mockPrompts;

    // Search by query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        p =>
          p.title.toLowerCase().includes(query) ||
          p.description?.toLowerCase().includes(query) ||
          p.content.toLowerCase().includes(query) ||
          p.author.displayName.toLowerCase().includes(query)
      );
    }

    // Filter by models
    if (filter.models.length > 0) {
      filtered = filtered.filter(prompt =>
        filter.models.some(modelId => prompt.models.includes(modelId))
      );
    }

    // Filter by topics
    if (filter.topics.length > 0) {
      filtered = filtered.filter(prompt =>
        filter.topics.some(topicId => prompt.topics.includes(topicId))
      );
    }

    return filtered;
  }, [searchQuery, filter]);

  const hasActiveFilters =
    filter.models.length > 0 || filter.topics.length > 0 || searchQuery.trim() !== '';

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Header */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Search Prompts</h1>

          {/* Search Bar */}
          <div className="relative mb-4">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search by title, content, author..."
              className="w-full pl-12 pr-12 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-lg"
              autoFocus
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Filter Toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2 text-gray-700 hover:text-gray-900"
          >
            <FilterIcon className="w-4 h-4" />
            <span className="font-medium">
              {showFilters ? 'Hide Filters' : 'Show Filters'}
            </span>
            {hasActiveFilters && (
              <span className="px-2 py-0.5 bg-purple-100 text-purple-700 text-xs rounded-full font-medium">
                Active
              </span>
            )}
          </button>

          {/* Filters */}
          {showFilters && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Models */}
                <div>
                  <div className="text-sm font-medium text-gray-700 mb-3">AI Models</div>
                  <div className="flex flex-wrap gap-2">
                    {aiModels.map(model => (
                      <button
                        key={model.id}
                        onClick={() => toggleModel(model.id)}
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                          filter.models.includes(model.id)
                            ? 'text-white shadow-md'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                        style={{
                          backgroundColor: filter.models.includes(model.id)
                            ? model.color
                            : undefined,
                        }}
                      >
                        {model.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Topics */}
                <div>
                  <div className="text-sm font-medium text-gray-700 mb-3">Topics</div>
                  <div className="flex flex-wrap gap-2">
                    {topics.map(topic => (
                      <button
                        key={topic.id}
                        onClick={() => toggleTopic(topic.id)}
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                          filter.topics.includes(topic.id)
                            ? 'text-white shadow-md'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                        style={{
                          backgroundColor: filter.topics.includes(topic.id)
                            ? topic.color
                            : undefined,
                        }}
                      >
                        {topic.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {hasActiveFilters && (
                <div className="mt-4">
                  <button
                    onClick={clearFilters}
                    className="text-sm text-purple-600 hover:text-purple-700 font-medium"
                  >
                    Clear all filters
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Results */}
        <div className="mb-4 flex items-center justify-between">
          <div className="text-gray-600">
            {results.length} result{results.length !== 1 ? 's' : ''} found
          </div>
        </div>

        {/* Results List */}
        <div className="space-y-4">
          {results.length > 0 ? (
            results.map(prompt => (
              <PromptCard key={prompt.id} prompt={prompt} onNavigate={onNavigate} />
            ))
          ) : (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
              <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500 mb-2">No prompts found</p>
              <p className="text-sm text-gray-400">
                Try adjusting your search terms or filters
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
