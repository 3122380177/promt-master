import { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Card, CardBody } from '../../components/ds/Card';
import { Container } from '../../components/ds/Container';
import { VStack, HStack } from '../../components/ds/Stack';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ds/Badge';
import { ProgressBar } from '../../components/ds/ProgressBar';
import { Textarea } from '../../components/ui/textarea';
import { Label } from '../../components/ui/label';
import {
  Sparkles,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Layers,
  Target,
  User,
} from 'lucide-react';

interface OnboardingPageProps {
  onComplete: () => void;
}

const AI_MODELS = [
  { id: 'chatgpt', name: 'ChatGPT', description: 'OpenAI GPT models' },
  { id: 'claude', name: 'Claude', description: 'Anthropic Claude' },
  { id: 'gemini', name: 'Gemini', description: 'Google Gemini' },
  { id: 'copilot', name: 'GitHub Copilot', description: 'AI pair programmer' },
  { id: 'midjourney', name: 'Midjourney', description: 'Image generation' },
  { id: 'stable-diffusion', name: 'Stable Diffusion', description: 'Open source images' },
  { id: 'dalle', name: 'DALL-E', description: 'OpenAI image gen' },
];

const TOPICS = [
  { id: 'coding', name: 'Coding', icon: '💻', description: 'Programming & development' },
  { id: 'writing', name: 'Content Writing', icon: '✍️', description: 'Articles, blogs, copy' },
  { id: 'marketing', name: 'Marketing', icon: '📢', description: 'Ads, campaigns, SEO' },
  { id: 'design', name: 'Design', icon: '🎨', description: 'Visual & UI/UX design' },
  { id: 'data', name: 'Data Analysis', icon: '📊', description: 'Analytics & insights' },
  { id: 'education', name: 'Education', icon: '📚', description: 'Learning & teaching' },
  { id: 'productivity', name: 'Productivity', icon: '⚡', description: 'Workflows & efficiency' },
  { id: 'creative', name: 'Creative', icon: '🎭', description: 'Art & storytelling' },
];

export function OnboardingPage({ onComplete }: OnboardingPageProps) {
  const { user, updateUser, completeOnboarding } = useAuth();
  const [step, setStep] = useState(1);
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [selectedModels, setSelectedModels] = useState<string[]>([]);
  const [bio, setBio] = useState('');

  const totalSteps = 3;
  const progress = (step / totalSteps) * 100;

  const toggleTopic = (topicId: string) => {
    setSelectedTopics(prev =>
      prev.includes(topicId)
        ? prev.filter(id => id !== topicId)
        : [...prev, topicId]
    );
  };

  const toggleModel = (modelId: string) => {
    setSelectedModels(prev =>
      prev.includes(modelId)
        ? prev.filter(id => id !== modelId)
        : [...prev, modelId]
    );
  };

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleComplete = () => {
    // Save onboarding data
    completeOnboarding({
      topics: selectedTopics,
      models: selectedModels,
    });

    if (bio) {
      updateUser({ bio });
    }

    onComplete();
  };

  const canProceed = () => {
    if (step === 1) return selectedTopics.length > 0;
    if (step === 2) return selectedModels.length > 0;
    return true;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 flex items-center justify-center p-4">
      <Container size="md" padding="none">
        <VStack spacing="lg" align="stretch">
          {/* Header */}
          <VStack spacing="md" align="center" className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Welcome, {user?.username}! 👋
              </h1>
              <p className="text-gray-600">
                Let's personalize your experience in just a few steps
              </p>
            </div>
          </VStack>

          {/* Progress */}
          <Card variant="ghost" padding="md">
            <CardBody>
              <VStack spacing="sm" align="stretch">
                <HStack justify="between" align="center">
                  <span className="text-sm font-medium text-gray-600">
                    Step {step} of {totalSteps}
                  </span>
                  <span className="text-sm font-medium text-purple-600">
                    {Math.round(progress)}%
                  </span>
                </HStack>
                <ProgressBar value={progress} variant="primary" size="md" />
              </VStack>
            </CardBody>
          </Card>

          {/* Content Card */}
          <Card variant="elevated" padding="lg">
            <CardBody>
              <VStack spacing="xl" align="stretch">
                {/* Step 1: Topics */}
                {step === 1 && (
                  <VStack spacing="lg" align="stretch">
                    <HStack spacing="md" align="center">
                      <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                        <Target className="w-6 h-6 text-purple-600" />
                      </div>
                      <div className="flex-1">
                        <h2 className="text-2xl font-bold text-gray-900">
                          What are you interested in?
                        </h2>
                        <p className="text-gray-600">
                          Select topics to get personalized recommendations
                        </p>
                      </div>
                    </HStack>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {TOPICS.map(topic => (
                        <button
                          key={topic.id}
                          onClick={() => toggleTopic(topic.id)}
                          className={`
                            relative p-4 rounded-xl border-2 transition-all text-left
                            ${selectedTopics.includes(topic.id)
                              ? 'border-purple-500 bg-purple-50'
                              : 'border-gray-200 bg-white hover:border-gray-300'
                            }
                          `}
                        >
                          <HStack spacing="md" align="start">
                            <div className="text-3xl">{topic.icon}</div>
                            <VStack spacing="xs" align="stretch" className="flex-1">
                              <h3 className="font-semibold text-gray-900">
                                {topic.name}
                              </h3>
                              <p className="text-sm text-gray-600">
                                {topic.description}
                              </p>
                            </VStack>
                            {selectedTopics.includes(topic.id) && (
                              <CheckCircle2 className="w-6 h-6 text-purple-600 flex-shrink-0" />
                            )}
                          </HStack>
                        </button>
                      ))}
                    </div>

                    {selectedTopics.length > 0 && (
                      <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
                        <p className="text-sm text-blue-900">
                          <strong>{selectedTopics.length} topics selected.</strong> Great! You'll see
                          prompts related to these topics in your feed.
                        </p>
                      </div>
                    )}
                  </VStack>
                )}

                {/* Step 2: AI Models */}
                {step === 2 && (
                  <VStack spacing="lg" align="stretch">
                    <HStack spacing="md" align="center">
                      <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                        <Layers className="w-6 h-6 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h2 className="text-2xl font-bold text-gray-900">
                          Which AI models do you use?
                        </h2>
                        <p className="text-gray-600">
                          We'll show you prompts optimized for these models
                        </p>
                      </div>
                    </HStack>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {AI_MODELS.map(model => (
                        <button
                          key={model.id}
                          onClick={() => toggleModel(model.id)}
                          className={`
                            relative p-4 rounded-xl border-2 transition-all text-left
                            ${selectedModels.includes(model.id)
                              ? 'border-blue-500 bg-blue-50'
                              : 'border-gray-200 bg-white hover:border-gray-300'
                            }
                          `}
                        >
                          <HStack spacing="md" align="center">
                            <VStack spacing="xs" align="stretch" className="flex-1">
                              <h3 className="font-semibold text-gray-900">
                                {model.name}
                              </h3>
                              <p className="text-sm text-gray-600">
                                {model.description}
                              </p>
                            </VStack>
                            {selectedModels.includes(model.id) && (
                              <CheckCircle2 className="w-6 h-6 text-blue-600 flex-shrink-0" />
                            )}
                          </HStack>
                        </button>
                      ))}
                    </div>

                    {selectedModels.length > 0 && (
                      <div className="p-4 bg-purple-50 rounded-xl border border-purple-200">
                        <p className="text-sm text-purple-900">
                          <strong>{selectedModels.length} models selected.</strong> You can filter
                          prompts by these models anytime.
                        </p>
                      </div>
                    )}
                  </VStack>
                )}

                {/* Step 3: Profile */}
                {step === 3 && (
                  <VStack spacing="lg" align="stretch">
                    <HStack spacing="md" align="center">
                      <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                        <User className="w-6 h-6 text-green-600" />
                      </div>
                      <div className="flex-1">
                        <h2 className="text-2xl font-bold text-gray-900">
                          Tell us about yourself
                        </h2>
                        <p className="text-gray-600">
                          Add a bio to help others get to know you (optional)
                        </p>
                      </div>
                    </HStack>

                    <VStack spacing="md" align="stretch">
                      <Label htmlFor="bio">Bio</Label>
                      <Textarea
                        id="bio"
                        placeholder="I'm a developer who loves creating prompts for..."
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                        rows={4}
                        maxLength={200}
                      />
                      <div className="flex justify-between items-center">
                        <p className="text-sm text-gray-500">
                          This will appear on your public profile
                        </p>
                        <span className="text-sm text-gray-500">
                          {bio.length}/200
                        </span>
                      </div>
                    </VStack>

                    {/* Summary */}
                    <div className="p-6 bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl border border-purple-200">
                      <VStack spacing="md" align="stretch">
                        <h3 className="font-semibold text-gray-900">Your Preferences</h3>
                        
                        <VStack spacing="sm" align="stretch">
                          <Label className="text-gray-600">Topics</Label>
                          <HStack spacing="xs" wrap>
                            {selectedTopics.map(topicId => {
                              const topic = TOPICS.find(t => t.id === topicId);
                              return (
                                <Badge key={topicId} variant="topic">
                                  {topic?.icon} {topic?.name}
                                </Badge>
                              );
                            })}
                          </HStack>
                        </VStack>

                        <VStack spacing="sm" align="stretch">
                          <Label className="text-gray-600">AI Models</Label>
                          <HStack spacing="xs" wrap>
                            {selectedModels.map(modelId => {
                              const model = AI_MODELS.find(m => m.id === modelId);
                              return (
                                <Badge key={modelId} variant="model">
                                  {model?.name}
                                </Badge>
                              );
                            })}
                          </HStack>
                        </VStack>
                      </VStack>
                    </div>
                  </VStack>
                )}

                {/* Navigation Buttons */}
                <HStack justify="between" align="center">
                  <Button
                    variant="ghost"
                    onClick={handleBack}
                    disabled={step === 1}
                  >
                    <HStack spacing="sm" align="center">
                      <ArrowLeft className="w-4 h-4" />
                      <span>Back</span>
                    </HStack>
                  </Button>

                  {step < totalSteps ? (
                    <Button
                      onClick={handleNext}
                      disabled={!canProceed()}
                      className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                    >
                      <HStack spacing="sm" align="center">
                        <span>Next</span>
                        <ArrowRight className="w-4 h-4" />
                      </HStack>
                    </Button>
                  ) : (
                    <Button
                      onClick={handleComplete}
                      className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                    >
                      <HStack spacing="sm" align="center">
                        <span>Get Started</span>
                        <CheckCircle2 className="w-4 h-4" />
                      </HStack>
                    </Button>
                  )}
                </HStack>
              </VStack>
            </CardBody>
          </Card>

          {/* Skip Option */}
          {step < totalSteps && (
            <div className="text-center">
              <button
                onClick={handleComplete}
                className="text-sm text-gray-500 hover:text-gray-700"
              >
                Skip for now
              </button>
            </div>
          )}
        </VStack>
      </Container>
    </div>
  );
}
