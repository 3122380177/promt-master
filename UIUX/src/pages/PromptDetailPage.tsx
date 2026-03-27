import { useState, useMemo } from 'react';
import { Prompt, PromptVariable } from '../types';
import { mockPrompts, aiModels, topics, getPromptLineage, getPromptRemixes } from '../data/mock';
import {
  Heart,
  Bookmark,
  Copy,
  GitBranch,
  Eye,
  Share2,
  Edit,
  ArrowLeft,
  Check,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

interface PromptDetailPageProps {
  promptId: string;
  onNavigate: (page: string, promptId?: string) => void;
}

export function PromptDetailPage({ promptId, onNavigate }: PromptDetailPageProps) {
  const prompt = mockPrompts.find(p => p.id === promptId);
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showLineage, setShowLineage] = useState(false);
  const [showRemixes, setShowRemixes] = useState(false);

  // Variable values
  const [variableValues, setVariableValues] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    prompt?.variables.forEach(v => {
      initial[v.name] = v.defaultValue || '';
    });
    return initial;
  });

  if (!prompt) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Prompt not found</p>
          <button
            onClick={() => onNavigate('home')}
            className="text-purple-600 hover:text-purple-700 font-medium"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const promptModels = aiModels.filter(m => prompt.models.includes(m.id));
  const promptTopics = topics.filter(t => prompt.topics.includes(t.id));
  const lineage = getPromptLineage(prompt.id);
  const remixes = getPromptRemixes(prompt.id);

  // Replace variables in content
  const processedContent = useMemo(() => {
    let content = prompt.content;
    Object.entries(variableValues).forEach(([name, value]) => {
      content = content.replace(new RegExp(`{{${name}}}`, 'g'), value || `{{${name}}}`);
    });
    return content;
  }, [prompt.content, variableValues]);

  const handleCopy = () => {
    navigator.clipboard.writeText(processedContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRemix = () => {
    // Navigate to create page with prompt as template
    onNavigate('create', prompt.id);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <button
          onClick={() => onNavigate('home')}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Feed</span>
        </button>

        {/* Main Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          {/* Header */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">{prompt.title}</h1>
                {prompt.description && (
                  <p className="text-gray-600">{prompt.description}</p>
                )}
              </div>
              {prompt.lineage && (
                <div className="ml-4 flex items-center space-x-2 text-sm text-purple-600 bg-purple-50 px-3 py-1.5 rounded-lg">
                  <GitBranch className="w-4 h-4" />
                  <span>Remixed</span>
                </div>
              )}
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-4">
              {promptModels.map(model => (
                <span
                  key={model.id}
                  className="px-3 py-1 rounded-lg text-sm font-medium text-white"
                  style={{ backgroundColor: model.color }}
                >
                  {model.name}
                </span>
              ))}
              {promptTopics.map(topic => (
                <span
                  key={topic.id}
                  className="px-3 py-1 rounded-lg text-sm font-medium"
                  style={{
                    backgroundColor: `${topic.color}15`,
                    color: topic.color,
                  }}
                >
                  {topic.name}
                </span>
              ))}
            </div>

            {/* Author & Stats */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <img
                  src={prompt.author.avatar}
                  alt={prompt.author.displayName}
                  className="w-10 h-10 rounded-full"
                />
                <div>
                  <div className="font-medium text-gray-900">{prompt.author.displayName}</div>
                  <div className="text-sm text-gray-500">Level {prompt.author.level}</div>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1 text-gray-500">
                  <Eye className="w-5 h-5" />
                  <span>{prompt.stats.views}</span>
                </div>

                <button
                  onClick={() => setIsLiked(!isLiked)}
                  className={`flex items-center space-x-1 transition-colors ${
                    isLiked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
                  <span>{prompt.stats.likes + (isLiked ? 1 : 0)}</span>
                </button>

                <button
                  onClick={() => setIsBookmarked(!isBookmarked)}
                  className={`flex items-center space-x-1 transition-colors ${
                    isBookmarked ? 'text-purple-600' : 'text-gray-500 hover:text-purple-600'
                  }`}
                >
                  <Bookmark className={`w-5 h-5 ${isBookmarked ? 'fill-current' : ''}`} />
                  <span>{prompt.stats.bookmarks + (isBookmarked ? 1 : 0)}</span>
                </button>

                <button className="text-gray-500 hover:text-gray-700 transition-colors">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Variables Input */}
          {prompt.variables.length > 0 && (
            <div className="p-6 bg-gray-50 border-b border-gray-200">
              <h2 className="font-semibold text-gray-900 mb-4">Customize Variables</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {prompt.variables.map(variable => (
                  <div key={variable.name}>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      {variable.name}
                    </label>
                    <input
                      type="text"
                      value={variableValues[variable.name]}
                      onChange={e =>
                        setVariableValues(prev => ({
                          ...prev,
                          [variable.name]: e.target.value,
                        }))
                      }
                      placeholder={variable.placeholder || `Enter ${variable.name}`}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Prompt Content */}
          <div className="p-6">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold text-gray-900">Prompt</h2>
              <div className="flex items-center space-x-2">
                <button
                  onClick={handleCopy}
                  className="flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy Prompt</span>
                    </>
                  )}
                </button>
                <button
                  onClick={handleRemix}
                  className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <GitBranch className="w-4 h-4" />
                  <span>Remix</span>
                </button>
              </div>
            </div>
            <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto whitespace-pre-wrap font-mono text-sm">
              {processedContent}
            </pre>
          </div>

          {/* Lineage */}
          {lineage.length > 0 && (
            <div className="p-6 border-t border-gray-200">
              <button
                onClick={() => setShowLineage(!showLineage)}
                className="flex items-center justify-between w-full text-left"
              >
                <h2 className="font-semibold text-gray-900">Lineage ({lineage.length})</h2>
                {showLineage ? (
                  <ChevronUp className="w-5 h-5 text-gray-400" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                )}
              </button>

              {showLineage && (
                <div className="mt-4 space-y-3">
                  {lineage.map(ancestorPrompt => (
                    <div
                      key={ancestorPrompt.id}
                      onClick={() => onNavigate('detail', ancestorPrompt.id)}
                      className="p-4 bg-purple-50 rounded-lg cursor-pointer hover:bg-purple-100 transition-colors"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="font-medium text-gray-900 mb-1">
                            {ancestorPrompt.title}
                          </div>
                          <div className="text-sm text-gray-600">
                            by {ancestorPrompt.author.displayName}
                          </div>
                        </div>
                        <div className="text-xs text-purple-600 bg-purple-100 px-2 py-1 rounded">
                          {ancestorPrompt.id === prompt.lineage?.rootId ? 'Root' : 'Parent'}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Remixes */}
          {remixes.length > 0 && (
            <div className="p-6 border-t border-gray-200">
              <button
                onClick={() => setShowRemixes(!showRemixes)}
                className="flex items-center justify-between w-full text-left"
              >
                <h2 className="font-semibold text-gray-900">
                  Remixes ({prompt.stats.remixes})
                </h2>
                {showRemixes ? (
                  <ChevronUp className="w-5 h-5 text-gray-400" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                )}
              </button>

              {showRemixes && (
                <div className="mt-4 space-y-3">
                  {remixes.map(remixPrompt => (
                    <div
                      key={remixPrompt.id}
                      onClick={() => onNavigate('detail', remixPrompt.id)}
                      className="p-4 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="font-medium text-gray-900">{remixPrompt.title}</div>
                        <div className="flex items-center space-x-2 text-sm text-gray-500">
                          <Heart className="w-4 h-4" />
                          <span>{remixPrompt.stats.likes}</span>
                        </div>
                      </div>
                      <div className="text-sm text-gray-600">
                        by {remixPrompt.author.displayName}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
