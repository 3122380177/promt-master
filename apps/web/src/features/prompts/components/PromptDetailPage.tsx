'use client'

import { useState, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { 
  Heart, 
  Bookmark, 
  Share, 
  Copy, 
  GitFork, 
  Edit, 
  Trash2,
  ArrowLeft,
  Eye,
  TrendingUp
} from 'lucide-react'
import { toast } from 'sonner'

// Design System Components
import { Container } from '@/components/ds/Container'
import { VStack, HStack } from '@/components/ds/Stack'
import { Card, CardBody } from '@/components/ds/Card'
import { Badge } from '@/components/ds/Badge'
import { UserAvatar } from '@/components/ds/UserAvatar'
import { Stat, StatGroup } from '@/components/ds/Stat'
import { IconButton } from '@/components/ds/IconButton'
import { EmptyState } from '@/components/ds/EmptyState'
import { Divider } from '@/components/ds/Divider'
import { Grid } from '@/components/ds/Grid'

// Shadcn UI Components
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

// Data & Types
import { mockPrompts, currentUser } from '@/lib/data/mock'
import { Prompt } from '@/types'
import { PromptCard } from './PromptCard'

interface PromptDetailPageProps {
  promptId: string
}

// Utility functions
function extractVariables(content: string): string[] {
  const regex = /\{\{(\w+)\}\}/g
  const matches = content.matchAll(regex)
  const variables = Array.from(matches, m => m[1])
  return [...new Set(variables)]
}

function fillVariables(content: string, values: Record<string, string>): string {
  let filled = content
  Object.entries(values).forEach(([key, value]) => {
    if (value) {
      const regex = new RegExp(`\\{\\{${key}\\}\\}`, 'g')
      filled = filled.replace(regex, value)
    }
  })
  return filled
}

function formatDate(dateString: string): string {
  const date = new Date(dateString)
  const now = new Date()
  const diffInDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24))
  
  if (diffInDays === 0) return 'Today'
  if (diffInDays === 1) return 'Yesterday'
  if (diffInDays < 7) return `${diffInDays} days ago`
  if (diffInDays < 30) return `${Math.floor(diffInDays / 7)} weeks ago`
  if (diffInDays < 365) return `${Math.floor(diffInDays / 30)} months ago`
  return `${Math.floor(diffInDays / 365)} years ago`
}

export function PromptDetailPage({ promptId }: PromptDetailPageProps) {
  const router = useRouter()
  
  // Find prompt data
  const prompt = useMemo(() => mockPrompts.find(p => p.id === promptId), [promptId])
  
  // State management
  const [isLiked, setIsLiked] = useState(false)
  const [isBookmarked, setIsBookmarked] = useState(false)
  const [variableValues, setVariableValues] = useState<Record<string, string>>({})
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  
  // Extract variables
  const variables = useMemo(() => 
    prompt ? extractVariables(prompt.content) : [], 
    [prompt]
  )
  
  // Get filled content
  const filledContent = useMemo(() => 
    prompt ? fillVariables(prompt.content, variableValues) : '',
    [prompt, variableValues]
  )
  
  // Get lineage
  const parentPrompt = useMemo(() => 
    prompt?.parentId ? mockPrompts.find(p => p.id === prompt.parentId) : null,
    [prompt]
  )
  
  const rootPrompt = useMemo(() => 
    prompt?.rootId && prompt.rootId !== prompt.parentId 
      ? mockPrompts.find(p => p.id === prompt.rootId) 
      : null,
    [prompt]
  )
  
  // Get remixes
  const remixes = useMemo(() => 
    prompt ? mockPrompts.filter(p => p.parentId === prompt.id || p.rootId === prompt.id) : [],
    [prompt]
  )
  
  // Check ownership
  const isOwner = prompt?.author === currentUser.username
  
  // Loading state
  if (!prompt) {
    return (
      <Container size="lg" padding="lg">
        <VStack spacing="lg" align="center">
          <EmptyState
            icon={TrendingUp}
            title="Prompt not found"
            description="The prompt you're looking for doesn't exist or has been removed."
            action={{
              label: 'Back to Home',
              onClick: () => router.push('/')
            }}
          />
        </VStack>
      </Container>
    )
  }

  
  // Action handlers
  const handleLike = () => {
    setIsLiked(!isLiked)
    toast.success(isLiked ? 'Unliked!' : 'Liked!')
  }
  
  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked)
    toast.success(isBookmarked ? 'Removed from bookmarks!' : 'Bookmarked!')
  }
  
  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      toast.success('Link copied to clipboard!')
    } catch (error) {
      toast.error('Failed to copy link')
    }
  }
  
  const handleCopyContent = async () => {
    try {
      await navigator.clipboard.writeText(prompt.content)
      toast.success('Prompt copied to clipboard!')
    } catch (error) {
      toast.error('Failed to copy prompt')
    }
  }
  
  const handleCopyFilled = async () => {
    try {
      await navigator.clipboard.writeText(filledContent)
      toast.success('Filled prompt copied to clipboard!')
    } catch (error) {
      toast.error('Failed to copy filled prompt')
    }
  }
  
  const handleRemix = () => {
    router.push('/create')
  }
  
  const handleEdit = () => {
    toast.info('Edit functionality coming soon!')
  }
  
  const handleDelete = () => {
    setShowDeleteDialog(false)
    toast.success('Prompt deleted successfully!')
    router.push('/')
  }
  
  return (
    <Container size="lg" padding="lg">
      <VStack spacing="lg">
        {/* Header Section */}
        <HStack justify="between" align="center">
          <Button 
            variant="ghost" 
            onClick={() => router.back()}
            className="gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
          <span className="text-sm text-muted-foreground">
            {formatDate(prompt.createdAt)}
          </span>
        </HStack>
        
        {/* Title */}
        <h1 className="text-3xl font-bold">{prompt.title}</h1>
        
        {/* Author Section */}
        <HStack spacing="md" align="center">
          <UserAvatar 
            username={prompt.author}
            level={prompt.authorLevel as any}
            size="md"
            showLevel
          />
          <div>
            <p className="font-medium">{prompt.author}</p>
            {prompt.authorLevel && (
              <p className="text-sm text-muted-foreground">{prompt.authorLevel}</p>
            )}
          </div>
        </HStack>
        
        {/* Actions Bar */}
        <HStack spacing="sm" wrap>
          <IconButton
            icon={Heart}
            label="Like"
            variant="ghost"
            active={isLiked}
            onClick={handleLike}
          />
          <span className="text-sm">{prompt.stats.likes + (isLiked ? 1 : 0)}</span>
          
          <IconButton
            icon={Bookmark}
            label="Bookmark"
            variant="ghost"
            active={isBookmarked}
            onClick={handleBookmark}
          />
          
          <IconButton
            icon={Share}
            label="Share"
            variant="ghost"
            onClick={handleShare}
          />
          
          <Button onClick={handleRemix} className="gap-2">
            <GitFork className="w-4 h-4" />
            Remix
          </Button>
          
          {isOwner && (
            <>
              <Button variant="outline" onClick={handleEdit} className="gap-2">
                <Edit className="w-4 h-4" />
                Edit
              </Button>
              <Button 
                variant="destructive" 
                onClick={() => setShowDeleteDialog(true)}
                className="gap-2"
              >
                <Trash2 className="w-4 h-4" />
                Delete
              </Button>
            </>
          )}
        </HStack>

        
        {/* Metadata Section */}
        <VStack spacing="md">
          {/* Models */}
          <HStack spacing="sm" wrap>
            {prompt.models.map(model => (
              <Badge key={model} variant="model">{model}</Badge>
            ))}
          </HStack>
          
          {/* Topics */}
          <HStack spacing="sm" wrap>
            {prompt.topics.map(topic => (
              <Badge key={topic} variant="topic">{topic}</Badge>
            ))}
          </HStack>
          
          {/* Discovery Badge */}
          {prompt.isDiscovery && (
            <Badge variant="discovery">Featured</Badge>
          )}
          
          {/* Stats */}
          <StatGroup>
            <Stat icon={Heart} label="Likes" value={prompt.stats.likes} />
            <Stat icon={Eye} label="Views" value={prompt.stats.views} />
            <Stat icon={GitFork} label="Remixes" value={prompt.stats.remixes} />
            <Stat icon={Bookmark} label="Bookmarks" value={prompt.stats.bookmarks} />
          </StatGroup>
        </VStack>
        
        <Divider />
        
        {/* Content Card */}
        <Card variant="elevated" padding="lg">
          <CardBody>
            <VStack spacing="md">
              <HStack justify="between" align="center">
                <h2 className="text-xl font-semibold">Prompt Content</h2>
                <IconButton
                  icon={Copy}
                  label="Copy prompt"
                  variant="ghost"
                  onClick={handleCopyContent}
                />
              </HStack>
              
              <pre className="whitespace-pre-wrap font-mono text-sm bg-muted p-4 rounded-lg">
                {prompt.content}
              </pre>
            </VStack>
          </CardBody>
        </Card>

        
        {/* Variables Section */}
        {variables.length > 0 && (
          <>
            <Divider label="Test with Variables" />
            
            <Card variant="elevated" padding="lg">
              <CardBody>
                <VStack spacing="md">
                  <h2 className="text-xl font-semibold">Variables</h2>
                  
                  <Grid cols={2} gap="md" colsSm={1}>
                    {variables.map(variable => (
                      <div key={variable}>
                        <Label htmlFor={variable}>{variable}</Label>
                        <Input
                          id={variable}
                          placeholder={`Enter ${variable}...`}
                          value={variableValues[variable] || ''}
                          onChange={(e) => setVariableValues(prev => ({
                            ...prev,
                            [variable]: e.target.value
                          }))}
                        />
                      </div>
                    ))}
                  </Grid>
                  
                  <div>
                    <HStack justify="between" align="center">
                      <Label>Preview</Label>
                      <IconButton
                        icon={Copy}
                        label="Copy filled prompt"
                        variant="ghost"
                        onClick={handleCopyFilled}
                      />
                    </HStack>
                    <Textarea
                      value={filledContent}
                      readOnly
                      className="min-h-[200px] font-mono text-sm mt-2"
                    />
                  </div>
                </VStack>
              </CardBody>
            </Card>
          </>
        )}

        
        {/* Lineage Section */}
        {(parentPrompt || rootPrompt) && (
          <>
            <Divider label="Lineage" />
            
            <VStack spacing="md">
              {parentPrompt && (
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Remixed from</p>
                  <PromptCard prompt={parentPrompt} />
                </div>
              )}
              
              {rootPrompt && (
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Original prompt</p>
                  <PromptCard prompt={rootPrompt} />
                </div>
              )}
            </VStack>
          </>
        )}
        
        {/* Remixes Section */}
        <Divider label={`Remixes (${remixes.length})`} />
        
        {remixes.length > 0 ? (
          <Grid cols={3} gap="md" colsMd={2} colsSm={1}>
            {remixes.map(remix => (
              <PromptCard key={remix.id} prompt={remix} />
            ))}
          </Grid>
        ) : (
          <EmptyState
            icon={GitFork}
            title="No remixes yet"
            description="Be the first to remix this prompt and make it your own!"
            action={{
              label: 'Remix Now',
              onClick: handleRemix
            }}
          />
        )}
      </VStack>
      
      {/* Delete Confirmation Dialog */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Prompt</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this prompt? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Container>
  )
}
