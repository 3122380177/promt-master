import { mockPrompts } from '../data/mock';
import { PromptCard } from '../components/PromptCard';
import { Bookmark } from 'lucide-react';

interface BookmarksPageProps {
  onNavigate: (page: string, promptId?: string) => void;
}

export function BookmarksPage({ onNavigate }: BookmarksPageProps) {
  // Mock bookmarked prompts (in real app, this would come from user data)
  const bookmarkedPrompts = mockPrompts.slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-2">
            <Bookmark className="w-8 h-8 text-purple-600" />
            <h1 className="text-3xl font-bold text-gray-900">Bookmarked Prompts</h1>
          </div>
          <p className="text-gray-600">
            Quick access to your saved prompts for easy reference
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <div className="text-2xl font-bold text-gray-900 mb-1">
              {bookmarkedPrompts.length}
            </div>
            <div className="text-sm text-gray-600">Total Bookmarks</div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <div className="text-2xl font-bold text-gray-900 mb-1">12</div>
            <div className="text-sm text-gray-600">This Month</div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <div className="text-2xl font-bold text-gray-900 mb-1">8</div>
            <div className="text-sm text-gray-600">Most Used</div>
          </div>
        </div>

        {/* Bookmarks List */}
        <div className="space-y-4">
          {bookmarkedPrompts.length > 0 ? (
            bookmarkedPrompts.map(prompt => (
              <PromptCard key={prompt.id} prompt={prompt} onNavigate={onNavigate} />
            ))
          ) : (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
              <Bookmark className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No bookmarks yet
              </h3>
              <p className="text-gray-500 mb-6">
                Start bookmarking prompts to access them quickly
              </p>
              <button
                onClick={() => onNavigate('home')}
                className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
              >
                Explore Prompts
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
