import { useState } from 'react';
import { Heart, Bookmark, Copy, GitFork, TrendingUp, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import { Prompt } from '../types';
import { toast } from 'sonner@2.0.3';

interface PromptCardProps {
  prompt: Prompt;
  onNavigateToDetail: (promptId: string) => void;
  onNavigateToRemix: (promptId: string) => void;
}

export function PromptCard({ prompt, onNavigateToDetail, onNavigateToRemix }: PromptCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [variableValues, setVariableValues] = useState<Record<string, string>>({});

  const handleCopy = () => {
    let finalContent = prompt.content;
    
    // Replace variables with user input
    prompt.variables?.forEach(variable => {
      const value = variableValues[variable] || `[${variable}]`;
      finalContent = finalContent.replace(`{${variable}}`, value);
    });

    navigator.clipboard.writeText(finalContent);
    toast.success('Prompt copied to clipboard!');
  };

  const handleRemix = () => {
    onNavigateToRemix(prompt.id);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 
            onClick={() => onNavigateToDetail(prompt.id)}
            className="font-semibold text-gray-900 mb-1 cursor-pointer hover:text-blue-600 transition-colors"
          >
            {prompt.title}
          </h3>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span>by {prompt.author}</span>
            <span>•</span>
            <span>{prompt.score} pts</span>
            {prompt.isDiscovery && (
              <>
                <span>•</span>
                <span className="flex items-center gap-1 text-green-600">
                  <TrendingUp className="h-3 w-3" />
                  Discovery
                </span>
              </>
            )}
          </div>
        </div>
        <button 
          onClick={() => onNavigateToDetail(prompt.id)}
          className="text-gray-400 hover:text-gray-600"
        >
          <ExternalLink className="h-5 w-5" />
        </button>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-3">
        {prompt.models.map((model) => (
          <span
            key={model}
            className="px-2 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded"
          >
            {model}
          </span>
        ))}
        {prompt.topics.map((topic) => (
          <span
            key={topic}
            className="px-2 py-1 bg-purple-50 text-purple-700 text-xs font-medium rounded"
          >
            {topic}
          </span>
        ))}
      </div>

      {/* Content Preview */}
      <div className="mb-4">
        <p className="text-gray-700 text-sm line-clamp-3">
          {prompt.content}
        </p>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-blue-600 text-sm mt-1 hover:text-blue-700 flex items-center gap-1"
        >
          {isExpanded ? (
            <>
              Show less <ChevronUp className="h-4 w-4" />
            </>
          ) : (
            <>
              Show more <ChevronDown className="h-4 w-4" />
            </>
          )}
        </button>
      </div>

      {/* Expanded Content */}
      {isExpanded && (
        <div className="mb-4 p-4 bg-gray-50 rounded-lg">
          <p className="text-gray-800 text-sm whitespace-pre-wrap mb-4">
            {prompt.content}
          </p>

          {/* Variable Inputs */}
          {prompt.variables && prompt.variables.length > 0 && (
            <div className="space-y-3 mb-4 border-t border-gray-200 pt-4">
              <h4 className="font-medium text-sm text-gray-900">Fill in variables:</h4>
              {prompt.variables.map((variable) => (
                <div key={variable}>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    {variable}
                  </label>
                  <input
                    type="text"
                    value={variableValues[variable] || ''}
                    onChange={(e) =>
                      setVariableValues({ ...variableValues, [variable]: e.target.value })
                    }
                    placeholder={`Enter ${variable}...`}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              ))}
            </div>
          )}

          {/* Lineage */}
          {prompt.parentId && (
            <div className="text-xs text-gray-600 border-t border-gray-200 pt-3">
              <div className="flex items-center gap-1">
                <GitFork className="h-3 w-3" />
                <span>Remixed from: <span className="text-blue-600 hover:underline cursor-pointer">{prompt.parentTitle}</span></span>
              </div>
              {prompt.rootId && prompt.rootId !== prompt.parentId && (
                <div className="mt-1">
                  <span>Original: <span className="text-blue-600 hover:underline cursor-pointer">{prompt.rootTitle}</span></span>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center justify-between pt-3 border-t border-gray-200">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsLiked(!isLiked)}
            className={`flex items-center gap-1 text-sm transition-colors ${
              isLiked ? 'text-red-600' : 'text-gray-600 hover:text-red-600'
            }`}
          >
            <Heart className={`h-4 w-4 ${isLiked ? 'fill-current' : ''}`} />
            <span>{prompt.likes + (isLiked ? 1 : 0)}</span>
          </button>

          <button
            onClick={() => setIsBookmarked(!isBookmarked)}
            className={`flex items-center gap-1 text-sm transition-colors ${
              isBookmarked ? 'text-blue-600' : 'text-gray-600 hover:text-blue-600'
            }`}
          >
            <Bookmark className={`h-4 w-4 ${isBookmarked ? 'fill-current' : ''}`} />
          </button>

          <button className="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900">
            <GitFork className="h-4 w-4" />
            <span>{prompt.remixes}</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleRemix}
            className="px-3 py-1.5 text-sm text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
          >
            Remix
          </button>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 px-3 py-1.5 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            <Copy className="h-4 w-4" />
            Copy
          </button>
        </div>
      </div>
    </div>
  );
}
