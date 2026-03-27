'use client'

import { aiModels, topics } from '@/lib/data/mock'
import { X } from 'lucide-react'

interface Filter {
  models: string[]
  topics: string[]
  search: string
}

interface MatrixFilterProps {
  filter: Filter
  onChange: (filter: Filter) => void
}

export function MatrixFilter({ filter, onChange }: MatrixFilterProps) {
  const toggleModel = (modelId: string) => {
    const newModels = filter.models.includes(modelId)
      ? filter.models.filter(id => id !== modelId)
      : [...filter.models, modelId]
    onChange({ ...filter, models: newModels })
  }

  const toggleTopic = (topicId: string) => {
    const newTopics = filter.topics.includes(topicId)
      ? filter.topics.filter(id => id !== topicId)
      : [...filter.topics, topicId]
    onChange({ ...filter, topics: newTopics })
  }

  const clearFilters = () => {
    onChange({ models: [], topics: [], search: '' })
  }

  const hasActiveFilters = filter.models.length > 0 || filter.topics.length > 0

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900">Filters</h3>
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="text-sm text-purple-600 hover:text-purple-700 flex items-center space-x-1"
          >
            <X className="w-4 h-4" />
            <span>Clear all</span>
          </button>
        )}
      </div>

      {/* AI Models */}
      <div className="mb-6">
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
                backgroundColor: filter.models.includes(model.id) ? model.color : undefined,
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
                backgroundColor: filter.topics.includes(topic.id) ? topic.color : undefined,
              }}
            >
              {topic.name}
            </button>
          ))}
        </div>
      </div>

      {/* Active filter count */}
      {hasActiveFilters && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="text-sm text-gray-600">
            {filter.models.length > 0 && (
              <span className="font-medium">{filter.models.length} model(s)</span>
            )}
            {filter.models.length > 0 && filter.topics.length > 0 && <span> • </span>}
            {filter.topics.length > 0 && (
              <span className="font-medium">{filter.topics.length} topic(s)</span>
            )}
            <span> selected</span>
          </div>
        </div>
      )}
    </div>
  )
}
