'use client'

import { useState, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { Prompt } from '@/types'
import { mockPrompts } from '@/lib/data/mock'
import { MatrixFilter } from '@/features/prompts/components/MatrixFilter'
import { PromptCard } from '@/features/prompts/components/PromptCard'
import { Header } from '@/components/layout/Header'
import { TrendingUp, Sparkles } from 'lucide-react'

interface Filter {
  models: string[]
  topics: string[]
  search: string
}

export function HomePage() {
  const router = useRouter()
  const [filter, setFilter] = useState<Filter>({
    models: [],
    topics: [],
    search: '',
  })

  const [sortBy, setSortBy] = useState<'trending' | 'recent'>('trending')

  // Filter prompts
  const filteredPrompts = useMemo(() => {
    let filtered = mockPrompts

    // Filter by models
    if (filter.models.length > 0) {
      filtered = filtered.filter(prompt =>
        filter.models.some(modelId => prompt.models.includes(modelId))
      )
    }

    // Filter by topics
    if (filter.topics.length > 0) {
      filtered = filtered.filter(prompt =>
        filter.topics.some(topicId => prompt.topics.includes(topicId))
      )
    }

    // Sort
    if (sortBy === 'trending') {
      filtered = [...filtered].sort((a, b) => {
        const scoreA = a.stats.likes + a.stats.bookmarks + a.stats.views / 10
        const scoreB = b.stats.likes + b.stats.bookmarks + b.stats.views / 10
        return scoreB - scoreA
      })
    } else {
      filtered = [...filtered].sort((a, b) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )
    }

    return filtered
  }, [filter, sortBy])

  // Discovery slot (every 5th item)
  const promptsWithDiscovery = useMemo(() => {
    const result: (Prompt | { type: 'discovery' })[] = []
    filteredPrompts.forEach((prompt, index) => {
      if (index > 0 && index % 5 === 0) {
        result.push({ type: 'discovery' })
      }
      result.push(prompt)
    })
    return result
  }, [filteredPrompts])

  const handleNavigateToDetail = (promptId: string) => {
    router.push(`/prompts/${promptId}`)
  }

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Discover Quality AI Prompts
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Find, save, and remix prompts for any AI model. Share your knowledge with the community.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar - Filters */}
          <aside className="lg:col-span-1">
            <div className="sticky top-24">
              <MatrixFilter filter={filter} onChange={setFilter} />

              {/* Stats Card */}
              <div className="mt-6 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl shadow-sm p-6 text-white">
                <h3 className="font-semibold mb-3">Community Stats</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-purple-100">Total Prompts</span>
                    <span className="font-bold">1,234</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-purple-100">Active Users</span>
                    <span className="font-bold">5,678</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-purple-100">Remixes Today</span>
                    <span className="font-bold">89</span>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="lg:col-span-3">
            {/* Sort Controls */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setSortBy('trending')}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                    sortBy === 'trending'
                      ? 'bg-purple-100 text-purple-700'
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <TrendingUp className="w-4 h-4" />
                  <span>Trending</span>
                </button>
                <button
                  onClick={() => setSortBy('recent')}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                    sortBy === 'recent'
                      ? 'bg-purple-100 text-purple-700'
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Recent</span>
                </button>
              </div>

              <div className="text-sm text-gray-600">
                {filteredPrompts.length} prompt{filteredPrompts.length !== 1 ? 's' : ''} found
              </div>
            </div>

            {/* Prompts Grid */}
            <div className="space-y-4">
              {promptsWithDiscovery.map((item, index) => {
                if ('type' in item && item.type === 'discovery') {
                  return (
                    <div
                      key={`discovery-${index}`}
                      className="bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-200 rounded-xl p-6"
                    >
                      <div className="flex items-center space-x-3 mb-2">
                        <Sparkles className="w-5 h-5 text-amber-600" />
                        <h3 className="font-semibold text-amber-900">Discovery Slot</h3>
                      </div>
                      <p className="text-sm text-amber-700">
                        This space is reserved for discovering new prompts from emerging creators.
                        Help the community by exploring and supporting new content!
                      </p>
                    </div>
                  )
                }

                const prompt = item as Prompt
                return <PromptCard key={prompt.id} prompt={prompt} onNavigateToDetail={handleNavigateToDetail} />
              })}

              {filteredPrompts.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-gray-500">No prompts found matching your filters.</p>
                  <button
                    onClick={() => setFilter({ models: [], topics: [], search: '' })}
                    className="mt-4 text-purple-600 hover:text-purple-700 font-medium"
                  >
                    Clear filters
                  </button>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
      </div>
    </>
  )
}
