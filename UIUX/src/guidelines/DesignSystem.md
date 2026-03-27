# Design System Documentation

Design system cho Prompt Library với các component có thể tái sử dụng, được xây dựng trên Tailwind CSS và Radix UI.

## Core Principles

1. **Consistency** - Tất cả components tuân theo cùng design tokens và patterns
2. **Accessibility** - ARIA labels, keyboard navigation, và focus states
3. **Responsive** - Mobile-first approach với breakpoints hợp lý
4. **Reusability** - Components có thể compose và extend dễ dàng
5. **Type Safety** - Full TypeScript support với typed props

## Design Tokens

### Colors
Được định nghĩa trong `/styles/globals.css`:
- Primary: `#030213` (Dark blue)
- Secondary: Light gray tones
- Accent: Purple và Blue shades
- Destructive: Red `#d4183d`

### Spacing Scale
- `xs`: 2px (0.5rem)
- `sm`: 4px (1rem)
- `md`: 8px (2rem)
- `lg`: 12px (3rem)
- `xl`: 16px (4rem)

### Border Radius
- Default: `10px` (var(--radius))
- Small: `6px`
- Large: `14px`

## Components Overview

### Layout Components

#### Container
Wrapper component với max-width constraints
```tsx
import { Container } from './components/ds/Container';

<Container size="lg" padding="md">
  {/* Content */}
</Container>
```

**Props:**
- `size`: 'sm' | 'md' | 'lg' | 'xl' | 'full'
- `padding`: 'none' | 'sm' | 'md' | 'lg'
- `as`: HTML element type

#### Grid
Responsive grid layout system
```tsx
import { Grid } from './components/ds/Grid';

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

#### Stack (HStack / VStack)
Flexbox-based layout cho stacking items
```tsx
import { VStack, HStack } from './components/ds/Stack';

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

### Display Components

#### Card
Container với elevation và borders
```tsx
import { Card, CardHeader, CardBody, CardFooter } from './components/ds/Card';

<Card variant="elevated" padding="lg">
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

#### Badge
Tags và labels component
```tsx
import { Badge } from './components/ds/Badge';

<Badge variant="model">GPT-4</Badge>
<Badge variant="topic" onRemove={() => {}}>Marketing</Badge>
<Badge variant="level" icon={<Star />}>Expert</Badge>
```

**Variants:**
- `model`: Blue (cho AI models)
- `topic`: Purple (cho topics)
- `status`: Green (cho status indicators)
- `level`: Amber (cho user levels)
- `discovery`: Emerald (cho discovery items)
- `success/warning/error`: Semantic colors

#### UserAvatar
User avatar với level indicator
```tsx
import { UserAvatar } from './components/ds/UserAvatar';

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

### Interactive Components

#### Icon & IconButton
Icon wrapper và icon-only button
```tsx
import { Icon } from './components/ds/Icon';
import { IconButton } from './components/ds/IconButton';
import { Heart, Share } from 'lucide-react';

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

#### Menu
Dropdown menu component
```tsx
import { Menu, MenuItem, MenuSeparator, MenuLabel } from './components/ds/Menu';
import { User, Settings, LogOut } from 'lucide-react';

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

#### SearchInput
Enhanced search input với clear button
```tsx
import { SearchInput } from './components/ds/SearchInput';

<SearchInput
  value={query}
  onChange={setQuery}
  placeholder="Search prompts..."
  onClear={() => setQuery('')}
  size="md"
/>
```

### Feedback Components

#### EmptyState
Empty state placeholder
```tsx
import { EmptyState } from './components/ds/EmptyState';
import { Search } from 'lucide-react';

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

#### LoadingSpinner
Loading indicator
```tsx
import { LoadingSpinner } from './components/ds/LoadingSpinner';

<LoadingSpinner size="md" text="Loading..." centered />
```

#### Stat & StatGroup
Metrics display component
```tsx
import { Stat, StatGroup } from './components/ds/Stat';
import { Heart, Eye, GitFork } from 'lucide-react';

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

### Utility Components

#### Divider
Separator line với optional label
```tsx
import { Divider } from './components/ds/Divider';

<Divider />
<Divider label="OR" />
<Divider orientation="vertical" />
```

## Usage Patterns

### Composing Components

Components được thiết kế để dễ dàng compose:

```tsx
import { Card, CardBody } from './components/ds/Card';
import { HStack, VStack } from './components/ds/Stack';
import { Badge } from './components/ds/Badge';
import { IconButton } from './components/ds/IconButton';
import { Heart, Share } from 'lucide-react';

function PromptCard({ prompt }) {
  return (
    <Card variant="elevated">
      <CardBody>
        <VStack spacing="md">
          <h3>{prompt.title}</h3>
          
          <HStack spacing="sm" wrap>
            {prompt.models.map(model => (
              <Badge key={model} variant="model">{model}</Badge>
            ))}
          </HStack>
          
          <HStack spacing="sm" justify="between">
            <IconButton icon={Heart} label="Like" />
            <IconButton icon={Share} label="Share" />
          </HStack>
        </VStack>
      </CardBody>
    </Card>
  );
}
```

### Responsive Design

Sử dụng responsive props:

```tsx
// Grid với responsive columns
<Grid 
  cols={1}      // Mobile: 1 column
  colsSm={2}    // Small: 2 columns
  colsMd={3}    // Medium: 3 columns
  colsLg={4}    // Large: 4 columns
  gap="md"
>
  {items}
</Grid>

// Container với responsive padding
<Container size="lg" padding="md">
  {/* Mobile sẽ có padding nhỏ hơn tự động */}
</Container>
```

### Theming & Customization

Tất cả components hỗ trợ `className` prop cho customization:

```tsx
<Badge 
  variant="model" 
  className="hover:scale-105 transition-transform"
>
  GPT-4
</Badge>

<Card className="border-2 border-blue-500">
  Custom styled card
</Card>
```

### Accessibility Best Practices

1. **Icon Buttons** - Luôn có `label` prop cho screen readers
2. **Interactive Elements** - Có proper focus states
3. **Keyboard Navigation** - Hỗ trợ Tab, Enter, Escape
4. **ARIA Attributes** - Được thêm tự động khi cần

```tsx
// Good ✅
<IconButton icon={Heart} label="Like this prompt" />

// Bad ❌
<button><Heart /></button>
```

## Component Checklist

Khi tạo component mới, đảm bảo:

- [ ] TypeScript types cho tất cả props
- [ ] JSDoc comments với usage examples
- [ ] Support `className` prop cho customization
- [ ] Proper default values
- [ ] Accessibility attributes (aria-*, role)
- [ ] Responsive behavior
- [ ] Focus và hover states
- [ ] Support disabled state nếu là interactive component
- [ ] Consistent với design tokens (colors, spacing, radius)

## Icons

Sử dụng `lucide-react` cho tất cả icons. Một số icons phổ biến:

```tsx
import {
  Heart,          // Like/favorite
  Bookmark,       // Save
  Share,          // Share
  Copy,           // Copy to clipboard
  GitFork,        // Remix/fork
  TrendingUp,     // Discovery/trending
  Search,         // Search
  Filter,         // Filter
  User,           // User/profile
  Settings,       // Settings
  ChevronDown,    // Expand
  ChevronUp,      // Collapse
  ExternalLink,   // Open in new
  Plus,           // Create new
  X,              // Close/remove
  Check,          // Success/selected
} from 'lucide-react';
```

## Next Steps

1. **Animation System** - Thêm Motion/Framer Motion cho transitions
2. **Dark Mode** - Implement dark mode support (tokens đã sẵn sàng)
3. **Toast Notifications** - Sử dụng Sonner cho notifications
4. **Form Components** - Tạo form-specific components với validation
5. **Modal/Dialog** - Dialogs cho complex interactions
6. **Tooltip System** - Tooltips cho IconButtons và complex UI

## Questions?

Tham khảo `/components/ds/` directory cho implementation details và examples trong existing components như `PromptCard.tsx`.
