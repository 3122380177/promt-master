# Design: Prompt Detail Page

## Technical Architecture

### Component Structure

```
PromptDetailPage (Client Component)
├── Container (max-width wrapper)
├── VStack (main layout)
│   ├── Header Section
│   │   ├── Back Button
│   │   ├── Title
│   │   └── Author Info (UserAvatar + level)
│   ├── Actions Bar
│   │   ├── IconButton (Like)
│   │   ├── IconButton (Bookmark)
│   │   ├── IconButton (Share)
│   │   └── Button (Remix - Primary CTA)
│   ├── Metadata Section
│   │   ├── Badge[] (Models)
│   │   ├── Badge[] (Topics)
│   │   ├── Badge (Discovery - conditional)
│   │   └── StatGroup (likes, views, remixes, bookmarks)
│   ├── Content Card
│   │   ├── Prompt Content (with variable highlighting)
│   │   └── Copy Button
│   ├── Variables Section (conditional)
│   │   ├── Input[] (for each variable)
│   │   ├── Preview (filled content)
│   │   └── Copy Filled Button
│   ├── Lineage Section (conditional)
│   │   ├── Parent Prompt Card
│   │   └── Root Prompt Card
│   └── Remixes Section
│       ├── Grid (remix cards)
│       └── EmptyState (if no remixes)
```

### Data Flow

```typescript
// 1. Get prompt ID from route params
const { id } = params

// 2. Fetch prompt data (mock for now)
const prompt = mockPrompts.find(p => p.id === id)

// 3. Handle states
if (!prompt) return <NotFoundState />
if (loading) return <LoadingState />

// 4. Extract variables
const variables = extractVariables(prompt.content)

// 5. Get lineage
const parent = prompt.parentId ? mockPrompts.find(p => p.id === prompt.parentId) : null
const root = prompt.rootId ? mockPrompts.find(p => p.id === prompt.rootId) : null

// 6. Get remixes
const remixes = mockPrompts.filter(p => p.parentId === id || p.rootId === id)
```

### State Management

```typescript
// Local state
const [isLiked, setIsLiked] = useState(false)
const [isBookmarked, setIsBookmarked] = useState(false)
const [variableValues, setVariableValues] = useState<Record<string, string>>({})
const [showDeleteDialog, setShowDeleteDialog] = useState(false)
```

### Design System Components Used

From `.agent/rules/3_QUALITY_GATE/web-components.md`:

**Layout:**
- `Container` - Page wrapper with max-width
- `VStack` - Vertical stacking with consistent spacing
- `HStack` - Horizontal layout for inline items
- `Grid` - Responsive grid for remixes

**Display:**
- `Card` - Content sections
- `Badge` - Models (blue), Topics (purple), Discovery (emerald)
- `UserAvatar` - Author with level indicator
- `Stat` / `StatGroup` - Stats display
- `Divider` - Section separators

**Interactive:**
- `IconButton` - Like, Bookmark, Share actions
- `Button` - Primary actions (Remix, Edit, Delete)
- `Input` - Variable value inputs
- `Textarea` - Preview display

**Feedback:**
- `EmptyState` - No remixes found
- `LoadingSpinner` - Loading state
- `Alert` - Error messages
- `toast` - Copy success notifications

### Variable Detection Algorithm

```typescript
function extractVariables(content: string): string[] {
  const regex = /\{\{(\w+)\}\}/g
  const matches = content.matchAll(regex)
  const variables = Array.from(matches, m => m[1])
  return [...new Set(variables)] // unique only
}

function fillVariables(content: string, values: Record<string, string>): string {
  let filled = content
  Object.entries(values).forEach(([key, value]) => {
    filled = filled.replace(new RegExp(`\\{\\{${key}\\}\\}`, 'g'), value || `{{${key}}}`)
  })
  return filled
}
```

### Responsive Breakpoints

```typescript
// Mobile: < 768px
- Single column layout
- Stack actions vertically
- Full-width cards

// Tablet: 768px - 1024px
- Two-column grid for remixes
- Horizontal action bar

// Desktop: > 1024px
- Three-column grid for remixes
- Sidebar layout (optional future enhancement)
```

## Design Tokens Applied

### Spacing
- Section spacing: `spacing="lg"` (24px)
- Card padding: `padding="lg"` (24px)
- Inline spacing: `spacing="sm"` (12px)
- Grid gap: `gap="md"` (16px)

### Typography
- Title: `text-3xl font-bold`
- Section headers: `text-xl font-semibold`
- Body: `text-base leading-relaxed`
- Metadata: `text-sm text-muted-foreground`

### Colors
- Background: `bg-background`
- Card: `bg-card`
- Border: `border-border`
- Text: `text-foreground`
- Muted: `text-muted-foreground`

### Elevation
- Main card: `variant="elevated"` (shadow-md)
- Hover cards: `hoverable` prop
- Modals: `z-50` with backdrop

## Accessibility Considerations

### ARIA Labels
- All IconButtons have `label` prop
- Inputs have associated labels
- Buttons have descriptive text

### Keyboard Navigation
- Tab order follows visual flow
- Enter/Space activate buttons
- Escape closes dialogs

### Screen Readers
- Semantic HTML structure
- Proper heading hierarchy (h1 → h2 → h3)
- Alt text for avatars
- Status announcements for actions

## Performance Considerations

### Optimization
- Memoize variable extraction
- Debounce variable input changes
- Lazy load remix cards (future)
- Code splitting for dialogs

### Bundle Size
- Use existing design system components
- No additional dependencies needed
- Reuse existing utilities

## Integration Points

### Current (Mock Data)
- Read from `mockPrompts` array
- Simulate user ownership check
- Local state for likes/bookmarks

### Future (API Integration)
- GET `/api/prompts/:id` - Fetch prompt
- GET `/api/prompts/:id/remixes` - Fetch remixes
- POST `/api/prompts/:id/like` - Toggle like
- POST `/api/prompts/:id/bookmark` - Toggle bookmark
- DELETE `/api/prompts/:id` - Delete prompt

## Rules Applied

### From workflow.md
- ✅ Standard Flow (new feature)
- ✅ Phase 0.5: Documentation first
- ✅ Quality gates defined

### From ui-ux.md
- ✅ 4px spacing grid
- ✅ Typography scale
- ✅ Z-index management
- ✅ Semantic tokens
- ✅ Accessibility requirements

### From web-components.md
- ✅ Use design system components
- ✅ Follow component patterns
- ✅ Badge variant usage
- ✅ Responsive grid patterns

### From architect.md (implied)
- ✅ Feature-first structure
- ✅ Client component ('use client')
- ✅ Separation of concerns
