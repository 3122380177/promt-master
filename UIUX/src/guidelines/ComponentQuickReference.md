# Component Quick Reference

Hướng dẫn nhanh về khi nào sử dụng component nào trong Design System.

## Component Selection Guide

### Layout & Structure

| Cần | Component | Example |
|-----|-----------|---------|
| Container với max-width | `Container` | Page wrapper |
| Grid layout | `Grid` | Prompt cards grid, photo gallery |
| Vertical stacking | `VStack` | Form fields, list items |
| Horizontal arrangement | `HStack` | Button groups, inline elements |
| Content card | `Card` | Prompt card, info panel |

### Content Display

| Cần | Component | Example |
|-----|-----------|---------|
| AI Model tag | `Badge variant="model"` | GPT-4, Claude |
| Topic tag | `Badge variant="topic"` | Marketing, Coding |
| Status indicator | `Badge variant="status"` | Active, Pending |
| User level badge | `Badge variant="level"` | Expert, Master |
| Discovery label | `Badge variant="discovery"` | Trending prompts |
| User avatar | `UserAvatar` | Author, commenter |
| Statistics display | `Stat` / `StatGroup` | Likes, views, remixes |
| Horizontal divider | `Divider` | Section separator |
| Divider with text | `Divider label="OR"` | Form sections |

### User Input

| Cần | Component | Example |
|-----|-----------|---------|
| Search box | `SearchInput` | Prompt search |
| Tag/multi-select input | `TagInput` | Select topics/models |
| On/Off toggle | `Toggle` | Settings, preferences |
| Tab navigation | `Tabs` | All/Bookmarks/Created |
| Icon action button | `IconButton` | Like, share, delete |
| Primary action | `Button` | Create, Save, Submit |

### Feedback & States

| Cần | Component | Example |
|-----|-----------|---------|
| No data placeholder | `EmptyState` | No prompts found |
| Loading indicator | `LoadingSpinner` | Fetching data |
| Success message | `Alert variant="success"` | Saved successfully |
| Error message | `Alert variant="error"` | Failed to load |
| Info notification | `Alert variant="info"` | Tips, guidelines |
| Warning | `Alert variant="warning"` | Unsaved changes |
| Progress tracking | `ProgressBar` | XP/Level progress |

### Navigation & Actions

| Cần | Component | Example |
|-----|-----------|---------|
| Dropdown menu | `Menu` | More options, settings |
| Menu items | `MenuItem` | Edit, Delete, Share |

## Common Patterns

### Prompt Card Layout
```tsx
<Card variant="elevated" hoverable>
  <CardBody>
    <VStack spacing="md">
      {/* Header */}
      <HStack justify="between">
        <UserAvatar username={author} level={level} size="sm" />
        <Menu trigger={<IconButton icon={MoreVertical} />}>
          <MenuItem icon={Edit}>Edit</MenuItem>
          <MenuItem icon={Share}>Share</MenuItem>
        </Menu>
      </HStack>

      {/* Tags */}
      <HStack spacing="sm" wrap>
        {models.map(m => <Badge variant="model" key={m}>{m}</Badge>)}
        {topics.map(t => <Badge variant="topic" key={t}>{t}</Badge>)}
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

### Filter Section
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

### User Profile Section
```tsx
<Card>
  <CardBody>
    <VStack spacing="lg">
      <HStack spacing="md">
        <UserAvatar 
          username={user.name}
          avatarUrl={user.avatar}
          level={user.level}
          size="lg"
        />
        <VStack spacing="xs">
          <h3>{user.name}</h3>
          <Badge variant="level">{user.level}</Badge>
        </VStack>
      </HStack>

      <ProgressBar
        value={user.currentXP}
        max={user.nextLevelXP}
        label="Progress to next level"
        showPercentage
      />

      <StatGroup>
        <Stat icon={Heart} label="Likes" value={user.totalLikes} />
        <Stat icon={GitFork} label="Remixes" value={user.totalRemixes} />
      </StatGroup>
    </VStack>
  </CardBody>
</Card>
```

### Form with Validation
```tsx
<VStack spacing="md">
  <div>
    <label>Title</label>
    <input className="..." />
  </div>

  <div>
    <label>AI Models</label>
    <TagInput
      tags={models}
      onTagsChange={setModels}
      variant="model"
      maxTags={5}
    />
  </div>

  <Toggle
    checked={isPublic}
    onCheckedChange={setIsPublic}
    label="Make public"
    description="Anyone can view and remix this prompt"
  />

  {error && (
    <Alert variant="error" dismissible onDismiss={() => setError(null)}>
      {error}
    </Alert>
  )}

  <HStack spacing="sm" justify="end">
    <Button variant="outline">Cancel</Button>
    <Button>Create Prompt</Button>
  </HStack>
</VStack>
```

### Loading States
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
  <Grid cols={3} gap="md">
    {prompts.map(p => <PromptCard key={p.id} prompt={p} />)}
  </Grid>
)}
```

### Tab Navigation
```tsx
<Tabs defaultValue="all">
  <TabsList>
    <TabsTrigger value="all">All Prompts</TabsTrigger>
    <TabsTrigger value="bookmarks">Bookmarks</TabsTrigger>
    <TabsTrigger value="created">My Prompts</TabsTrigger>
  </TabsList>

  <TabsContent value="all">
    <Grid cols={3} gap="md">
      {allPrompts.map(p => <PromptCard key={p.id} />)}
    </Grid>
  </TabsContent>

  <TabsContent value="bookmarks">
    {bookmarks.length === 0 ? (
      <EmptyState
        icon={Bookmark}
        title="No bookmarks yet"
        description="Save your favorite prompts to access them later"
      />
    ) : (
      <Grid cols={3} gap="md">
        {bookmarks.map(p => <PromptCard key={p.id} />)}
      </Grid>
    )}
  </TabsContent>

  <TabsContent value="created">
    <Grid cols={3} gap="md">
      {myPrompts.map(p => <PromptCard key={p.id} />)}
    </Grid>
  </TabsContent>
</Tabs>
```

## Spacing Guidelines

Use consistent spacing với Stack components:

- `spacing="xs"` (4px) - Tight layouts, inline elements
- `spacing="sm"` (8px) - Related items (badges, icons)
- `spacing="md"` (16px) - Default spacing for most cases
- `spacing="lg"` (24px) - Section spacing
- `spacing="xl"` (32px) - Major section breaks

## Color Usage

### Badge Variants
- **model** (blue) - AI models, tools, platforms
- **topic** (purple) - Categories, subjects, use cases
- **status** (green) - Active states, success
- **level** (amber) - User ranks, tiers
- **discovery** (emerald) - Featured, trending, new
- **warning** (yellow) - Caution, attention needed
- **error** (red) - Errors, critical states

### Semantic Colors
- Primary actions: Blue (`Button variant="default"`)
- Destructive actions: Red (`Button variant="destructive"`)
- Secondary actions: Gray (`Button variant="outline"`)
- Ghost/subtle: Transparent (`Button variant="ghost"`)

## Accessibility Checklist

✅ IconButton có `label` prop  
✅ Toggle có `label` hoặc `description`  
✅ Menu có keyboard navigation  
✅ Alert có `role="alert"`  
✅ ProgressBar có ARIA attributes  
✅ Focus states visible  
✅ Color contrast đạt WCAG AA  

## Performance Tips

1. **Use Grid auto-fit** cho responsive grids thay vì manual breakpoints
2. **Lazy load images** trong UserAvatar nếu có nhiều avatars
3. **Memoize callbacks** khi pass vào components
4. **Use key prop** đúng cách trong lists
5. **Avoid inline objects** trong props để tránh re-renders

## Do's and Don'ts

### ✅ Do
- Sử dụng design system components
- Maintain consistent spacing
- Follow naming conventions
- Add proper labels cho accessibility
- Use semantic HTML

### ❌ Don't
- Tạo custom styles cho mọi thứ
- Mix spacing scales (e.g., gap-3 với gap-7)
- Inline styles không cần thiết
- Skip accessibility attributes
- Hardcode colors (use CSS variables)

## Questions?

Tham khảo:
- Full documentation: `/guidelines/DesignSystem.md`
- Component demos: `/pages/DesignSystemDemo.tsx`
- Implementation examples: `/components/PromptCard.tsx`
