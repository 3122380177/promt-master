import { useState } from 'react';
import { ArrowLeft, Plus, X, Info } from 'lucide-react';
import { Header } from './Header';
import { mockPrompts } from '../data/mockData';
import { toast } from 'sonner@2.0.3';

interface CreatePromptPageProps {
  remixSourceId: string | null;
  onNavigateBack: () => void;
}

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

export function CreatePromptPage({ remixSourceId, onNavigateBack }: CreatePromptPageProps) {
  const sourcePrompt = remixSourceId ? mockPrompts.find(p => p.id === remixSourceId) : null;
  
  const [title, setTitle] = useState(sourcePrompt ? `${sourcePrompt.title} (Remix)` : '');
  const [content, setContent] = useState(sourcePrompt?.content || '');
  const [selectedModels, setSelectedModels] = useState<string[]>(sourcePrompt?.models || []);
  const [selectedTopics, setSelectedTopics] = useState<string[]>(sourcePrompt?.topics || []);
  const [variables, setVariables] = useState<string[]>(sourcePrompt?.variables || []);
  const [newVariable, setNewVariable] = useState('');

  const toggleModel = (model: string) => {
    if (selectedModels.includes(model)) {
      setSelectedModels(selectedModels.filter(m => m !== model));
    } else {
      setSelectedModels([...selectedModels, model]);
    }
  };

  const toggleTopic = (topic: string) => {
    if (selectedTopics.includes(topic)) {
      setSelectedTopics(selectedTopics.filter(t => t !== topic));
    } else {
      setSelectedTopics([...selectedTopics, topic]);
    }
  };

  const addVariable = () => {
    if (newVariable.trim() && !variables.includes(newVariable.trim())) {
      setVariables([...variables, newVariable.trim()]);
      setNewVariable('');
    }
  };

  const removeVariable = (variable: string) => {
    setVariables(variables.filter(v => v !== variable));
  };

  const insertVariable = (variable: string) => {
    setContent(content + `{${variable}}`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim()) {
      toast.error('Please enter a title');
      return;
    }
    
    if (!content.trim()) {
      toast.error('Please enter prompt content');
      return;
    }
    
    if (selectedModels.length === 0) {
      toast.error('Please select at least one AI model');
      return;
    }
    
    if (selectedTopics.length === 0) {
      toast.error('Please select at least one topic');
      return;
    }

    toast.success(sourcePrompt ? 'Prompt remixed successfully!' : 'Prompt created successfully!');
    setTimeout(() => {
      onNavigateBack();
    }, 1000);
  };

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
          Cancel
        </button>

        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {sourcePrompt ? 'Remix Prompt' : 'Create New Prompt'}
          </h1>
          {sourcePrompt && (
            <p className="text-gray-600">
              Based on "{sourcePrompt.title}" by {sourcePrompt.author}
            </p>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <label className="block text-sm font-medium text-gray-900 mb-2">
              Prompt Title *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., React Component Generator"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* AI Models */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <label className="block text-sm font-medium text-gray-900 mb-3">
              AI Models * <span className="text-gray-500 font-normal">(Select all that apply)</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {AI_MODELS.map((model) => (
                <button
                  key={model}
                  type="button"
                  onClick={() => toggleModel(model)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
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

          {/* Topics */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <label className="block text-sm font-medium text-gray-900 mb-3">
              Topics * <span className="text-gray-500 font-normal">(Select all that apply)</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {TOPICS.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => toggleTopic(topic)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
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

          {/* Variables */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-start justify-between mb-3">
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-1">
                  Variables (Optional)
                </label>
                <p className="text-sm text-gray-600">
                  Define placeholders for reusable prompts. Use {'{variableName}'} in your prompt.
                </p>
              </div>
              <Info className="h-5 w-5 text-gray-400" />
            </div>

            <div className="flex gap-2 mb-3">
              <input
                type="text"
                value={newVariable}
                onChange={(e) => setNewVariable(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addVariable())}
                placeholder="Variable name (e.g., componentName)"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="button"
                onClick={addVariable}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus className="h-5 w-5" />
              </button>
            </div>

            {variables.length > 0 && (
              <div className="space-y-2">
                <div className="text-sm font-medium text-gray-700">Defined variables:</div>
                <div className="flex flex-wrap gap-2">
                  {variables.map((variable) => (
                    <div
                      key={variable}
                      className="flex items-center gap-2 px-3 py-1.5 bg-green-50 text-green-700 rounded-lg"
                    >
                      <button
                        type="button"
                        onClick={() => insertVariable(variable)}
                        className="text-sm font-medium hover:underline"
                      >
                        {'{' + variable + '}'}
                      </button>
                      <button
                        type="button"
                        onClick={() => removeVariable(variable)}
                        className="text-green-600 hover:text-green-800"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Prompt Content */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <label className="block text-sm font-medium text-gray-900 mb-2">
              Prompt Content *
            </label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write your prompt here... Use {variableName} for variables."
              rows={12}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
              required
            />
            <div className="mt-2 text-sm text-gray-600">
              {content.length} characters
            </div>
          </div>

          {/* Submit Buttons */}
          <div className="flex items-center justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onNavigateBack}
              className="px-6 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              {sourcePrompt ? 'Publish Remix' : 'Publish Prompt'}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
