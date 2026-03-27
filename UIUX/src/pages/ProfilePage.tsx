import { useState } from 'react';
import { currentUser, mockPrompts } from '../data/mock';
import { PromptCard } from '../components/PromptCard';
import {
  Award,
  TrendingUp,
  GitBranch,
  Heart,
  FileText,
  Star,
  Trophy,
  Zap,
} from 'lucide-react';

interface ProfilePageProps {
  onNavigate: (page: string, promptId?: string) => void;
}

export function ProfilePage({ onNavigate }: ProfilePageProps) {
  const [activeTab, setActiveTab] = useState<'prompts' | 'remixes' | 'liked'>('prompts');

  const userPrompts = mockPrompts.filter(p => p.author.id === currentUser.id);
  const userRemixes = mockPrompts.filter(
    p => p.author.id === currentUser.id && p.lineage
  );
  const likedPrompts = mockPrompts.slice(0, 3); // Mock data

  const displayPrompts =
    activeTab === 'prompts'
      ? userPrompts
      : activeTab === 'remixes'
      ? userRemixes
      : likedPrompts;

  // Calculate level progress
  const currentLevelPoints = 250; // Points needed for current level
  const nextLevelPoints = 500; // Points needed for next level
  const progressInLevel = currentUser.points % currentLevelPoints;
  const progressPercent = (progressInLevel / (nextLevelPoints - currentLevelPoints)) * 100;

  // Achievements
  const achievements = [
    {
      id: 1,
      name: 'First Prompt',
      description: 'Created your first prompt',
      icon: FileText,
      earned: true,
      color: 'text-blue-600 bg-blue-100',
    },
    {
      id: 2,
      name: 'Remix Master',
      description: 'Created 10 remixes',
      icon: GitBranch,
      earned: true,
      color: 'text-purple-600 bg-purple-100',
    },
    {
      id: 3,
      name: 'Community Favorite',
      description: 'Received 100 likes',
      icon: Heart,
      earned: true,
      color: 'text-red-600 bg-red-100',
    },
    {
      id: 4,
      name: 'Rising Star',
      description: 'Reached level 10',
      icon: Star,
      earned: true,
      color: 'text-amber-600 bg-amber-100',
    },
    {
      id: 5,
      name: 'Prolific Creator',
      description: 'Created 50 prompts',
      icon: Zap,
      earned: false,
      color: 'text-gray-400 bg-gray-100',
    },
    {
      id: 6,
      name: 'Hall of Fame',
      description: 'Reached level 20',
      icon: Trophy,
      earned: false,
      color: 'text-gray-400 bg-gray-100',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <div className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl shadow-lg p-8 text-white mb-8">
          <div className="flex items-start justify-between">
            <div className="flex items-start space-x-6">
              <img
                src={currentUser.avatar}
                alt={currentUser.displayName}
                className="w-24 h-24 rounded-full border-4 border-white shadow-lg"
              />
              <div>
                <h1 className="text-3xl font-bold mb-2">{currentUser.displayName}</h1>
                <p className="text-purple-100 mb-4">@{currentUser.username}</p>

                <div className="flex items-center space-x-6">
                  <div>
                    <div className="text-2xl font-bold">{currentUser.contributions.prompts}</div>
                    <div className="text-sm text-purple-100">Prompts</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{currentUser.contributions.remixes}</div>
                    <div className="text-sm text-purple-100">Remixes</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{currentUser.contributions.likes}</div>
                    <div className="text-sm text-purple-100">Likes Received</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Level Badge */}
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center min-w-[120px]">
              <Award className="w-8 h-8 mx-auto mb-2" />
              <div className="text-3xl font-bold">Level {currentUser.level}</div>
              <div className="text-sm text-purple-100">Expert</div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-purple-100">Level Progress</span>
              <span className="text-sm font-medium">{currentUser.points} points</span>
            </div>
            <div className="bg-white/20 rounded-full h-3 overflow-hidden">
              <div
                className="bg-white h-full rounded-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <div className="text-xs text-purple-100 mt-1">
              {Math.ceil(nextLevelPoints - progressInLevel)} points to Level{' '}
              {currentUser.level + 1}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Tabs */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-6">
              <div className="flex border-b border-gray-200">
                <button
                  onClick={() => setActiveTab('prompts')}
                  className={`flex-1 px-6 py-4 font-medium transition-colors ${
                    activeTab === 'prompts'
                      ? 'text-purple-600 border-b-2 border-purple-600'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  My Prompts ({userPrompts.length})
                </button>
                <button
                  onClick={() => setActiveTab('remixes')}
                  className={`flex-1 px-6 py-4 font-medium transition-colors ${
                    activeTab === 'remixes'
                      ? 'text-purple-600 border-b-2 border-purple-600'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Remixes ({userRemixes.length})
                </button>
                <button
                  onClick={() => setActiveTab('liked')}
                  className={`flex-1 px-6 py-4 font-medium transition-colors ${
                    activeTab === 'liked'
                      ? 'text-purple-600 border-b-2 border-purple-600'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Liked ({likedPrompts.length})
                </button>
              </div>
            </div>

            {/* Prompts List */}
            <div className="space-y-4">
              {displayPrompts.length > 0 ? (
                displayPrompts.map(prompt => (
                  <PromptCard key={prompt.id} prompt={prompt} onNavigate={onNavigate} />
                ))
              ) : (
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
                  <p className="text-gray-500 mb-4">No prompts found in this category</p>
                  {activeTab === 'prompts' && (
                    <button
                      onClick={() => onNavigate('create')}
                      className="text-purple-600 hover:text-purple-700 font-medium"
                    >
                      Create your first prompt
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-1">
            {/* Stats Card */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
              <h3 className="font-semibold text-gray-900 mb-4">Statistics</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-gray-600">
                    <TrendingUp className="w-5 h-5" />
                    <span>Total Views</span>
                  </div>
                  <span className="font-bold text-gray-900">
                    {userPrompts.reduce((sum, p) => sum + p.stats.views, 0)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-gray-600">
                    <Heart className="w-5 h-5" />
                    <span>Total Likes</span>
                  </div>
                  <span className="font-bold text-gray-900">
                    {userPrompts.reduce((sum, p) => sum + p.stats.likes, 0)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-gray-600">
                    <GitBranch className="w-5 h-5" />
                    <span>Total Remixes</span>
                  </div>
                  <span className="font-bold text-gray-900">
                    {userPrompts.reduce((sum, p) => sum + p.stats.remixes, 0)}
                  </span>
                </div>
              </div>
            </div>

            {/* Achievements */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Achievements</h3>
              <div className="grid grid-cols-3 gap-3">
                {achievements.map(achievement => {
                  const Icon = achievement.icon;
                  return (
                    <div
                      key={achievement.id}
                      className={`p-3 rounded-lg text-center transition-transform hover:scale-105 ${
                        achievement.earned ? achievement.color : 'bg-gray-100'
                      }`}
                      title={achievement.description}
                    >
                      <Icon
                        className={`w-6 h-6 mx-auto ${
                          achievement.earned ? '' : 'text-gray-400'
                        }`}
                      />
                      <div
                        className={`text-xs mt-1 font-medium ${
                          achievement.earned ? '' : 'text-gray-400'
                        }`}
                      >
                        {achievement.name.split(' ')[0]}
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="mt-4 pt-4 border-t border-gray-200 text-sm text-gray-600 text-center">
                {achievements.filter(a => a.earned).length} of {achievements.length} unlocked
              </div>
            </div>

            {/* Rank Info */}
            <div className="mt-6 bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl shadow-sm border-2 border-amber-200 p-6">
              <h3 className="font-semibold text-amber-900 mb-2">Anti-Gaming System</h3>
              <p className="text-sm text-amber-700">
                Points are calculated based on genuine community engagement. Gaming the system
                through artificial interactions is detected and penalized.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
