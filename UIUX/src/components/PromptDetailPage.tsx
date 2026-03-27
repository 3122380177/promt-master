import { useState } from 'react';
import { ArrowLeft, Heart, Bookmark, Copy, GitFork, Share2, Calendar, TrendingUp } from 'lucide-react';
import { Header } from './Header';
import { mockPrompts } from '../data/mockData';
import { toast } from 'sonner@2.0.3';

interface PromptDetailPageProps {
  promptId: string;
  onNavigateBack: () => void;
  onNavigateToDetail: (promptId: string) => void;
  onNavigateToRemix: (promptId: string) => void;
}

export function PromptDetailPage({ 
  promptId, 
  onNavigateBack, 
  onNavigateToDetail,
  onNavigateToRemix 
}: PromptDetailPageProps) {
  const prompt = mockPrompts.find(p => p.id === promptId);
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [variableValues, setVariableValues] = useState<Record<string, string>>({});

  if (!prompt) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header searchQuery="" onSearchChange={() => {}} showSearch={false} />
        <div className="max-w-4xl mx-auto px-4 py-12 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Prompt not found</h2>
          <button
            onClick={onNavigateBack}
            className="text-blue-600 hover:text-blue-700"
          >
            Return to home
          </button>
        </div>
      </div>
    );
  }

  const handleCopy = () => {
    let finalContent = prompt.content;
    
    prompt.variables?.forEach(variable => {
      const value = variableValues[variable] || `[${variable}]`;
      finalContent = finalContent.replace(`{${variable}}`, value);
    });

    navigator.clipboard.writeText(finalContent);
    toast.success('Prompt copied to clipboard!');
  };

  const handleShare = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url);
    toast.success('Link copied to clipboard!');
  };

  // Find related prompts (remixes of this prompt)
  const remixes = mockPrompts.filter(p => p.parentId === prompt.id || p.rootId === prompt.id);
  const parentPrompt = prompt.parentId ? mockPrompts.find(p => p.id === prompt.parentId) : null;
  const rootPrompt = prompt.rootId && prompt.rootId !== prompt.parentId 
    ? mockPrompts.find(p => p.id === prompt.rootId) 
    : null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header searchQuery="" onSearchChange={() => {}} showSearch={false} />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <button
          onClick={onNavigateBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
          Back to feed
        </button>

        {/* Main Content Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-6">
          {/* Header */}
          <div className="mb-6">
            <div className="flex items-start justify-between mb-3">
              <h1 className="text-3xl font-bold text-gray-900">{prompt.title}</h1>
              {prompt.isDiscovery && (
                <span className="flex items-center gap-1 text-green-600 bg-green-50 px-3 py-1 rounded-full text-sm font-medium">
                  <TrendingUp className="h-4 w-4" />
                  Discovery
                </span>
              )}
            </div>
            
            <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
              <span className="font-medium">by {prompt.author}</span>
              {prompt.authorLevel && (
                <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded text-xs font-medium">
                  {prompt.authorLevel}
                </span>
              )}
              <span className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {prompt.createdAt.toLocaleDateString('vi-VN')}
              </span>
              <span>{prompt.score} pts</span>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {prompt.models.map((model) => (
                <span
                  key={model}
                  className="px-3 py-1.5 bg-blue-50 text-blue-700 text-sm font-medium rounded-full"
                >
                  {model}
                </span>
              ))}
              {prompt.topics.map((topic) => (
                <span
                  key={topic}
                  className="px-3 py-1.5 bg-purple-50 text-purple-700 text-sm font-medium rounded-full"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>

          {/* Prompt Content */}
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-3">Prompt</h2>
            <div className="p-4 bg-gray-50 rounded-lg">
              <pre className="text-gray-800 text-sm whitespace-pre-wrap font-mono">
                {prompt.content}
              </pre>
            </div>
          </div>

          {/* Variable Inputs */}
          {prompt.variables && prompt.variables.length > 0 && (
            <div className="mb-6 p-4 bg-blue-50 rounded-lg">
              <h2 className="text-lg font-semibold text-gray-900 mb-3">Customize Variables</h2>
              <div className="space-y-3">
                {prompt.variables.map((variable) => (
                  <div key={variable}>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      {variable}
                    </label>
                    <input
                      type="text"
                      value={variableValues[variable] || ''}
                      onChange={(e) =>
                        setVariableValues({ ...variableValues, [variable]: e.target.value })
                      }
                      placeholder={`Enter ${variable}...`}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center justify-between pt-6 border-t border-gray-200">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsLiked(!isLiked)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                  isLiked 
                    ? 'bg-red-50 text-red-600' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <Heart className={`h-5 w-5 ${isLiked ? 'fill-current' : ''}`} />
                <span className="font-medium">{prompt.likes + (isLiked ? 1 : 0)}</span>
              </button>

              <button
                onClick={() => setIsBookmarked(!isBookmarked)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                  isBookmarked 
                    ? 'bg-blue-50 text-blue-600' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <Bookmark className={`h-5 w-5 ${isBookmarked ? 'fill-current' : ''}`} />
              </button>

              <button
                onClick={handleShare}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors"
              >
                <Share2 className="h-5 w-5" />
              </button>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => onNavigateToRemix(prompt.id)}
                className="flex items-center gap-2 px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <GitFork className="h-5 w-5" />
                Remix
              </button>
              <button
                onClick={handleCopy}
                className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Copy className="h-5 w-5" />
                Copy Prompt
              </button>
            </div>
          </div>
        </div>

        {/* Lineage Section */}
        {(parentPrompt || rootPrompt) && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <GitFork className="h-5 w-5" />
              Lineage Tree
            </h2>
            
            <div className="space-y-3">
              {rootPrompt && (
                <div className="flex items-center gap-3">
                  <div className="w-1 h-12 bg-gray-300 rounded-full"></div>
                  <div 
                    onClick={() => onNavigateToDetail(rootPrompt.id)}
                    className="flex-1 p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors"
                  >
                    <div className="text-xs text-gray-500 mb-1">Original</div>
                    <div className="font-medium text-gray-900">{rootPrompt.title}</div>
                    <div className="text-xs text-gray-600">by {rootPrompt.author}</div>
                  </div>
                </div>
              )}
              
              {parentPrompt && parentPrompt.id !== rootPrompt?.id && (
                <div className="flex items-center gap-3">
                  <div className="w-1 h-12 bg-blue-300 rounded-full"></div>
                  <div 
                    onClick={() => onNavigateToDetail(parentPrompt.id)}
                    className="flex-1 p-3 bg-blue-50 rounded-lg cursor-pointer hover:bg-blue-100 transition-colors"
                  >
                    <div className="text-xs text-blue-600 mb-1">Parent</div>
                    <div className="font-medium text-gray-900">{parentPrompt.title}</div>
                    <div className="text-xs text-gray-600">by {parentPrompt.author}</div>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-3">
                <div className="w-1 h-12 bg-purple-500 rounded-full"></div>
                <div className="flex-1 p-3 bg-purple-50 rounded-lg">
                  <div className="text-xs text-purple-600 mb-1">Current</div>
                  <div className="font-medium text-gray-900">{prompt.title}</div>
                  <div className="text-xs text-gray-600">by {prompt.author}</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Remixes Section */}
        {remixes.length > 0 && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Remixes ({remixes.length})
            </h2>
            
            <div className="space-y-3">
              {remixes.map((remix) => (
                <div
                  key={remix.id}
                  onClick={() => onNavigateToDetail(remix.id)}
                  className="p-4 border border-gray-200 rounded-lg cursor-pointer hover:border-blue-300 hover:bg-blue-50 transition-colors"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-medium text-gray-900">{remix.title}</h3>
                    <span className="text-sm text-gray-600">{remix.score} pts</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <span>by {remix.author}</span>
                    <span>•</span>
                    <span>{remix.likes} likes</span>
                    <span>•</span>
                    <span>{remix.createdAt.toLocaleDateString('vi-VN')}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
