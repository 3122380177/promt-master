# 🧩 Design System Components Reference

Complete reference for the project's design system components. AI MUST use these components to ensure UI consistency.

---

## Import Patterns

```tsx
// Layout Components
import { Container, Grid, VStack, HStack } from '@/components/ds';

// Display Components
import { Card, CardHeader, CardBody, CardFooter } from '@/components/ds/Card';
import { Badge } from '@/components/ds/Badge';
import { UserAvatar } from '@/components/ds/UserAvatar';
import { Stat, StatGroup } from '@/components/ds/Stat';
import { Divider } from '@/components/ds/Divider';

// Interactive Components
import { Icon, IconButton } from '@/components/ds';
import { Menu, MenuItem, MenuSeparator, MenuLabel } from '@/components/ds/Menu';
import { SearchInput } from '@/components/ds/SearchInput';
import { TagInput } from '@/components/ds/TagInput';
import { Toggle } from '@/components/ds/Toggle';

// Feedback Components
import { EmptyState } from '@/components/ds/EmptyState';
import { LoadingSpinner } from '@/components/ds/LoadingSpinner';
import { Alert } from '@/components/ds/Alert';
import { ProgressBar } from '@/components/ds/ProgressBar';

// Icons from lucide-react
import { Heart, Bookmark, Share, Copy, GitFork, TrendingUp, Search, Filter } from 'lucide-react';
```

---

## Layout Components

### 1. Container

Page wrapper with max-width constraints.

```tsx
<Container size="lg" padding="md">
  {/* Content */}
</Container>
```

**Props:**
- `size`: 'sm' | 'md' | 'lg' | 'xl' | 'full'
- `padding`: 'none' | 'sm' | 'md' | 'lg'
- `as`: HTML element type (default: 'div')

---

### 2. Grid

Responsive grid layout system.

```tsx
// Manual columns
<Grid cols={3} gap="md" colsMd={2} colsSm={1}>
  {items.map(item => <div key={item.id}>{item}</div>)}
</Grid>

// Auto-responsive
<Grid responsive="auto-fit" minItemWidth="250px" gap="md">
  {items.map(item => <div key={item.id}>{item}</div>)}
</Grid>
```

**Props:**
- `cols`: 1 | 2 | 3 | 4 | 5 | 6 | 12
- `gap`: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl'
- `responsive`: 'auto-fit' | 'auto-fill' | 'manual'
- `colsSm/colsMd/colsLg`: Responsive breakpoints

---

### 3. Stack (VStack / HStack)

Flexbox-based layout for stacking items.

```tsx
<VStack spacing="md" align="center">
  <div>Item 1</div>
  <div>Item 2</div>
</VStack>

<HStack spacing="sm" justify="between">
  <div>Left</div>
  <div>Right</div>
</HStack>
```

**Props:**
- `spacing`: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl'
- `align`: 'start' | 'center' | 'end' | 'stretch'
- `justify`: 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly'
- `wrap`: boolean

---

## Display Components

### 4. Card

Container with elevation and borders.

```tsx
<Card variant="elevated" padding="lg" hoverable>
  <CardHeader>
    <h3>Title</h3>
  </CardHeader>
  <CardBody>
    <p>Content here</p>
  </CardBody>
  <CardFooter>
    <Button>Action</Button>
  </CardFooter>
</Card>
```

**Props:**
- `variant`: 'default' | 'elevated' | 'outlined' | 'ghost'
- `padding`: 'none' | 'sm' | 'md' | 'lg'
- `hoverable`: boolean
- `onClick`: function

---

### 5. Badge

Tags and labels component.

```tsx
<Badge variant="model">GPT-4</Badge>
<Badge variant="topic" onRemove={() => {}}>Marketing</Badge>
<Badge variant="level" icon={<Star />}>Expert</Badge>
```

**Variants:**
- `model` (blue) - AI models, tools, platforms
- `topic` (purple) - Categories, subjects, use cases
- `status` (green) - Active states, success indicators
- `level` (amber) - User ranks (Novice, Expert, Master, Grandmaster)
- `discovery` (emerald) - Featured, trending, new content
- `success/warning/error` - Semantic colors

---

### 6. UserAvatar

User avatar with level indicator.

```tsx
<UserAvatar 
  username="John Doe"
  avatarUrl="/avatar.jpg"
  level="Expert"
  size="md"
  showLevel={true}
/>
```

**Props:**
- `size`: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
- `level`: 'Novice' | 'Apprentice' | 'Expert' | 'Master' | 'Grandmaster'
- `showLevel`: boolean

**Level Colors:**
- Novice: Gray
- Apprentice: Blue
- Expert: Purple
- Master: Amber
- Grandmaster: Red

---

### 7. Stat & StatGroup

Metrics display component.

```tsx
<StatGroup>
  <Stat 
    icon={Heart} 
    label="Likes" 
    value={1234}
    trend={{ value: 12, direction: 'up' }}
  />
  <Stat icon={Eye} label="Views" value={5678} />
  <Stat icon={GitFork} label="Remixes" value={89} />
</StatGroup>
```

---

## Interactive Components

### 8. Icon & IconButton

Icon wrapper and icon-only button.

```tsx
<Icon icon={Heart} size="md" filled />

<IconButton 
  icon={Heart}
  label="Like"
  variant="ghost"
  onClick={() => {}}
  active={isLiked}
/>
```

**IconButton Variants:**
- `default`: Gray background
- `ghost`: Transparent with hover
- `outline`: Border outline
- `destructive`: Red for delete actions

**⚠️ CRITICAL:** IconButton MUST have `label` prop for accessibility!

---

### 9. Menu

Dropdown menu component.

```tsx
<Menu trigger={<Button>Options</Button>}>
  <MenuLabel>Account</MenuLabel>
  <MenuItem icon={User} onSelect={() => {}}>
    Profile
  </MenuItem>
  <MenuItem icon={Settings} onSelect={() => {}}>
    Settings
  </MenuItem>
  <MenuSeparator />
  <MenuItem icon={LogOut} variant="destructive" onSelect={() => {}}>
    Logout
  </MenuItem>
</Menu>
```

---

### 10. SearchInput

Enhanced search input with clear button.

```tsx
<SearchInput
  value={query}
  onChange={setQuery}
  placeholder="Search prompts..."
  onClear={() => setQuery('')}
  size="md"
/>
```

---

### 11. TagInput

Multi-select tag input with suggestions.

```tsx
<TagInput
  tags={selectedModels}
  onTagsChange={setSelectedModels}
  variant="model"
  suggestions={allModels}
  maxTags={5}
  placeholder="Select AI models..."
/>
```

---

### 12. Toggle

On/Off switch with label.

```tsx
<Toggle
  checked={isPublic}
  onCheckedChange={setIsPublic}
  label="Make public"
  description="Anyone can view and remix this prompt"
/>
```

---

## Feedback Components

### 13. EmptyState

Empty state placeholder.

```tsx
<EmptyState
  icon={Search}
  title="No prompts found"
  description="Try adjusting your filters"
  action={{
    label: "Clear filters",
    onClick: clearFilters
  }}
/>
```

---

### 14. LoadingSpinner

Loading indicator.

```tsx
<LoadingSpinner size="md" text="Loading..." centered />
```

---

### 15. Alert

Notification component.

```tsx
<Alert variant="success" dismissible onDismiss={() => {}}>
  Prompt saved successfully!
</Alert>

<Alert variant="error">
  Failed to load prompts. Please try again.
</Alert>
```

**Variants:** success, error, info, warning

---

### 16. ProgressBar

Progress tracking component.

```tsx
<ProgressBar
  value={user.currentXP}
  max={user.nextLevelXP}
  label="Progress to next level"
  showPercentage
/>
```

---

### 17. Divider

Separator line with optional label.

```tsx
<Divider />
<Divider label="OR" />
<Divider orientation="vertical" />
```

---

## Common Usage Patterns

### Prompt Card Pattern

```tsx
<Card variant="elevated" hoverable>
  <CardBody>
    <VStack spacing="md">
      {/* Header */}
      <HStack justify="between">
        <UserAvatar username={author} level={level} size="sm" />
        <Menu trigger={<IconButton icon={MoreVertical} label="More options" />}>
          <MenuItem icon={Edit}>Edit</MenuItem>
          <MenuItem icon={Share}>Share</MenuItem>
        </Menu>
      </HStack>

      {/* Title */}
      <h3>{prompt.title}</h3>

      {/* Tags */}
      <HStack spacing="sm" wrap>
        {models.map(m => <Badge key={m} variant="model">{m}</Badge>)}
        {topics.map(t => <Badge key={t} variant="topic">{t}</Badge>)}
      </HStack>

      {/* Stats */}
      <HStack spacing="lg">
        <IconButton icon={Heart} label="Like" active={isLiked} />
        <span>{likes}</span>
      </HStack>
    </VStack>
  </CardBody>
</Card>
```

### Filter Section Pattern

```tsx
<VStack spacing="md">
  <SearchInput 
    value={query}
    onChange={setQuery}
    placeholder="Search prompts..."
  />
  
  <div>
    <label>AI Models</label>
    <TagInput
      tags={selectedModels}
      onTagsChange={setSelectedModels}
      variant="model"
      suggestions={allModels}
    />
  </div>
  
  <div>
    <label>Topics</label>
    <TagInput
      tags={selectedTopics}
      onTagsChange={setSelectedTopics}
      variant="topic"
      suggestions={allTopics}
    />
  </div>
</VStack>
```

### Loading States Pattern

```tsx
{isLoading ? (
  <LoadingSpinner size="lg" text="Loading prompts..." centered />
) : prompts.length === 0 ? (
  <EmptyState
    icon={Search}
    title="No prompts found"
    description="Try different filters or create a new prompt"
    action={{ label: "Create Prompt", onClick: onCreate }}
  />
) : (
  <Grid cols={3} gap="md" colsMd={2} colsSm={1}>
    {prompts.map(p => <PromptCard key={p.id} prompt={p} />)}
  </Grid>
)}
```

---

## ⚠️ Rules for AI

1. **ALWAYS use design system components** instead of creating custom ones
2. **DO NOT define new styles** for patterns that already exist
3. **Import from component paths** as shown above
4. **MUST add `label` prop** to all IconButton components
5. **Use semantic variants** for Badge (model, topic, status, level, discovery)
6. **Follow spacing guidelines** with Stack components (xs, sm, md, lg, xl)
7. **Use Grid responsive props** instead of manual media queries
8. **Maintain accessibility** - proper ARIA labels, keyboard navigation, focus states

---

## 📍 Component Locations

All components are in `apps/web/src/components/ds/` or `UIUX/src/components/ds/`

| Component | File |
|-----------|------|
| Container | `Container.tsx` |
| Grid | `Grid.tsx` |
| Stack | `Stack.tsx` |
| Card | `Card.tsx` |
| Badge | `Badge.tsx` |
| UserAvatar | `UserAvatar.tsx` |
| Stat | `Stat.tsx` |
| Icon | `Icon.tsx` |
| IconButton | `IconButton.tsx` |
| Menu | `Menu.tsx` |
| SearchInput | `SearchInput.tsx` |
| TagInput | `TagInput.tsx` |
| Toggle | `Toggle.tsx` |
| EmptyState | `EmptyState.tsx` |
| LoadingSpinner | `LoadingSpinner.tsx` |
| Alert | `Alert.tsx` |
| ProgressBar | `ProgressBar.tsx` |
| Divider | `Divider.tsx` |

---

## 📚 Additional Resources

- Full Design System Documentation: `UIUX/src/guidelines/DesignSystem.md`
- Component Quick Reference: `UIUX/src/guidelines/ComponentQuickReference.md`
- Design System Demo: `UIUX/src/pages/DesignSystemDemo.tsx`
