import { useState } from 'react';
import { aiModels, topics, mockPrompts } from '../data/mock';
import { PromptVariable } from '../types';
import { Plus, X, ArrowLeft, Save, Eye } from 'lucide-react';

interface CreatePromptPageProps {
  onNavigate: (page: string, promptId?: string) => void;
  remixFromId?: string;
}

export function CreatePromptPage({ onNavigate, remixFromId }: CreatePromptPageProps) {
  const remixSource = remixFromId ? mockPrompts.find(p => p.id === remixFromId) : undefined;

  const [title, setTitle] = useState(remixSource?.title || '');
  const [description, setDescription] = useState(remixSource?.description || '');
  const [content, setContent] = useState(remixSource?.content || '');
  const [selectedModels, setSelectedModels] = useState<string[]>(remixSource?.models || []);
  const [selectedTopics, setSelectedTopics] = useState<string[]>(remixSource?.topics || []);
  const [variables, setVariables] = useState<PromptVariable[]>(remixSource?.variables || []);
  const [showPreview, setShowPreview] = useState(false);

  const [newVarName, setNewVarName] = useState('');
  const [newVarPlaceholder, setNewVarPlaceholder] = useState('');
  const [newVarDefault, setNewVarDefault] = useState('');

  const toggleModel = (modelId: string) => {
    setSelectedModels(prev =>
      prev.includes(modelId) ? prev.filter(id => id !== modelId) : [...prev, modelId]
    );
  };

  const toggleTopic = (topicId: string) => {
    setSelectedTopics(prev =>
      prev.includes(topicId) ? prev.filter(id => id !== topicId) : [...prev, topicId]
    );
  };

  const addVariable = () => {
    if (!newVarName.trim()) return;

    const newVar: PromptVariable = {
      name: newVarName.trim(),
      placeholder: newVarPlaceholder.trim() || undefined,
      defaultValue: newVarDefault.trim() || undefined,
    };

    setVariables(prev => [...prev, newVar]);
    setNewVarName('');
    setNewVarPlaceholder('');
    setNewVarDefault('');
  };

  const removeVariable = (index: number) => {
    setVariables(prev => prev.filter((_, i) => i !== index));
  };

  const insertVariable = (varName: string) => {
    const cursorPos = (document.getElementById('content-textarea') as HTMLTextAreaElement)
      ?.selectionStart || content.length;
    const newContent =
      content.slice(0, cursorPos) + `{{${varName}}}` + content.slice(cursorPos);
    setContent(newContent);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In real app, this would save to database
    console.log('Saving prompt:', {
      title,
      description,
      content,
      selectedModels,
      selectedTopics,
      variables,
      remixFromId,
    });
    onNavigate('home');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Cancel</span>
          </button>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => setShowPreview(!showPreview)}
              className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Eye className="w-4 h-4" />
              <span>{showPreview ? 'Hide Preview' : 'Show Preview'}</span>
            </button>
          </div>
        </div>

        {remixSource && (
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-6">
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <Plus className="w-5 h-5 text-purple-600" />
              </div>
              <div className="flex-1">
                <div className="font-medium text-purple-900 mb-1">
                  Remixing: {remixSource.title}
                </div>
                <div className="text-sm text-purple-700">
                  Make your improvements and save as a new prompt. The original author will be
                  credited.
                </div>
              </div>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Main Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-6">
              {remixSource ? 'Remix Prompt' : 'Create New Prompt'}
            </h1>

            {/* Title */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="e.g., Advanced Code Reviewer with Security Focus"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            {/* Description */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <input
                type="text"
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder="Brief description of what this prompt does..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            {/* Models */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                AI Models <span className="text-red-500">*</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {aiModels.map(model => (
                  <button
                    key={model.id}
                    type="button"
                    onClick={() => toggleModel(model.id)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                      selectedModels.includes(model.id)
                        ? 'text-white shadow-md'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                    style={{
                      backgroundColor: selectedModels.includes(model.id)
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
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Topics <span className="text-red-500">*</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {topics.map(topic => (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => toggleTopic(topic.id)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                      selectedTopics.includes(topic.id)
                        ? 'text-white shadow-md'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                    style={{
                      backgroundColor: selectedTopics.includes(topic.id)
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

          {/* Variables Section */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Variables</h2>
            <p className="text-sm text-gray-600 mb-4">
              Define variables that users can customize. Use {`{{variable_name}}`} in your prompt
              content.
            </p>

            {/* Existing Variables */}
            {variables.length > 0 && (
              <div className="space-y-2 mb-4">
                {variables.map((variable, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{`{{${variable.name}}}`}</div>
                      <div className="text-sm text-gray-600">
                        {variable.placeholder && `Placeholder: ${variable.placeholder}`}
                        {variable.defaultValue &&
                          ` • Default: ${variable.defaultValue}`}
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        type="button"
                        onClick={() => insertVariable(variable.name)}
                        className="text-sm text-purple-600 hover:text-purple-700 font-medium"
                      >
                        Insert
                      </button>
                      <button
                        type="button"
                        onClick={() => removeVariable(index)}
                        className="text-gray-400 hover:text-red-500"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Add Variable Form */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <input
                type="text"
                value={newVarName}
                onChange={e => setNewVarName(e.target.value)}
                placeholder="Variable name"
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <input
                type="text"
                value={newVarPlaceholder}
                onChange={e => setNewVarPlaceholder(e.target.value)}
                placeholder="Placeholder (optional)"
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={newVarDefault}
                  onChange={e => setNewVarDefault(e.target.value)}
                  placeholder="Default (optional)"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <button
                  type="button"
                  onClick={addVariable}
                  className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center space-x-1"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add</span>
                </button>
              </div>
            </div>
          </div>

          {/* Prompt Content */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Prompt Content <span className="text-red-500">*</span>
            </label>
            <textarea
              id="content-textarea"
              value={content}
              onChange={e => setContent(e.target.value)}
              placeholder="Enter your prompt here... Use {{variable_name}} for variables."
              required
              rows={12}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 font-mono text-sm"
            />

            {/* Preview */}
            {showPreview && (
              <div className="mt-4 p-4 bg-gray-900 text-gray-100 rounded-lg">
                <div className="text-xs text-gray-400 mb-2">Preview:</div>
                <pre className="whitespace-pre-wrap font-mono text-sm">{content}</pre>
              </div>
            )}
          </div>

          {/* Submit */}
          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center space-x-2 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              <Save className="w-5 h-5" />
              <span>{remixSource ? 'Save Remix' : 'Create Prompt'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
