---
trigger: always_on
---

# 🎨 ENTERPRISE DESIGN SYSTEM & UI RULES

Context: Scalable Web (Next.js) & Mobile (React Native).
Philosophy: Atomic Design, Token-Based, Accessibility-First.

## 1. 📐 FOUNDATIONS & TOKENS

### A. Spacing System (4px Grid)

We strictly follow the 4px grid. NEVER use arbitrary values.

- **Tiny:** `0.5rem` (8px) → `p-2`, `gap-2`
- **Small:** `0.75rem` (12px) → `p-3`, `gap-3`
- **Base:** `1rem` (16px) → `p-4`, `gap-4`
- **Large:** `1.5rem` (24px) → `p-6`, `gap-6`
- **Section:** `2rem` to `4rem` (32px-64px) → Layout padding.

### B. Typography Scale (Typescale)

Do not pick font sizes randomly. Use semantic classes.

- **Display:** `text-4xl` to `text-6xl`, `font-bold`, `tracking-tight` (Hero sections).
- **H1:** `text-3xl`, `font-semibold` (Page Titles).
- **H2:** `text-2xl`, `font-semibold` (Section Headers).
- **H3:** `text-xl`, `font-medium` (Card Titles).
- **Body:** `text-base` (16px), `leading-relaxed` (Readability).
- **Small:** `text-sm`, `text-muted-foreground` (Metadata, Captions).

### C. Z-Index Management (The "Elevation" Layer)

- **Level 1 (Card):** `z-0` (Flat) or `shadow-sm`.
- **Level 2 (Dropdown/Popover):** `z-10`, `shadow-md`.
- **Level 3 (Sticky Header):** `z-40`, `shadow-sm`.
- **Level 4 (Modal/Drawer):** `z-50`, `shadow-lg`, Backdrop `bg-black/80`.
- **Level 5 (Toast/Tooltip):** `z-[100]`.

---

## 2. 🧩 COMPONENT PATTERNS (The "Atomic" Rules)

### A. Buttons & Interactables

Every interactive element MUST define 4 states:

1.  **Default:** Primary color.
2.  **Hover (Web):** Opacity 90% or slightly darker shade.
3.  **Active/Press:** Scale down (`scale-95`) or darker shade.
4.  **Disabled:** `opacity-50`, `cursor-not-allowed`, `pointer-events-none`.
    - _Mobile:_ Use `HitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}` for small icons.

### B. Form Inputs (Strict States)

- **Idle:** `border-input`, `bg-background`.
- **Focus:** `ring-2`, `ring-ring`, `ring-offset-2`, `border-primary`.
- **Error:** `border-destructive`, `text-destructive`, Animation `shake`.
- **Disabled:** `bg-muted`, `text-muted-foreground`.
- _Rule:_ All inputs must have a visible `<Label>` (Web) or Placeholder (Mobile).

### C. Cards & Surfaces

- **Container:** `bg-card`, `text-card-foreground`.
- **Border:** `border-border` (1px solid).
- **Separators:** Use `<Separator />` or `divide-y divide-border`. Never use `<hr>`.

---

## 3. 📱 MOBILE UX DEEP DIVE (React Native)

### A. The "Thumb Zone" Rule

- **Primary Actions:** Place at the BOTTOM (Floating Action Button, Bottom Sheet).
- **Secondary Actions:** Top corners.
- **Destructive Actions:** Require confirmation steps (Alert/Modal).

### B. Keyboard Handling

- **Rule:** ALL input forms must be wrapped in `KeyboardAvoidingView` or `KeyboardAwareScrollView`.
- **Dismiss:** Tap outside to dismiss keyboard (`TouchableWithoutFeedback`).

### C. Gestures & Navigation

- **Back:** Support standard "Swipe to back" gesture.
- **Modals:** Prefer "Bottom Sheet" (swipe down to close) over center Modals for complex forms.

---

## 4. ♿ ACCESSIBILITY (A11Y) - NON-NEGOTIABLE

1.  **Contrast Ratio:** Text must be at least 4.5:1 against background.
2.  **Focus Rings:** NEVER remove outline (`outline-none`) without replacing it with a custom `ring`.
3.  **Screen Readers:**
    - Web: Semantic HTML (`<main>`, `<nav>`, `<button>`).
    - Mobile: `accessibilityLabel`, `accessibilityRole`, `accessibilityHint`.
4.  **Reduced Motion:** Respect user settings. Disable strict animations if `prefers-reduced-motion` is on.

---

## 5. 🎨 DATA VISUALIZATION & DASHBOARDS

For analytics and charts (Recharts / Victory Native):

- **Palette:** Use distinct categorical colors (Blue, Orange, Green, Purple). Do not rely on shades of one color.
- **Tooltips:** Must contrast heavily against the chart (Dark tooltip on light chart).
- **Grid Lines:** Subtle (`stroke-gray-200`, `strokeDasharray="3 3"`).
- **Typography:** Axis labels should be `text-xs` and `text-muted-foreground`.

---

## 6. 🌗 THEME SYSTEM (Dark Mode Logic)

We do not hardcode hex codes. We use **Semantic Tokens**:

| Semantic Name | Light Mode | Dark Mode | Usage                 |
| :------------ | :--------- | :-------- | :-------------------- |
| `background`  | `#ffffff`  | `#09090b` | App background        |
| `foreground`  | `#020817`  | `#f8fafc` | Main text             |
| `card`        | `#ffffff`  | `#020817` | Component background  |
| `popover`     | `#ffffff`  | `#020817` | Dropdowns, Modals     |
| `primary`     | `#0f172a`  | `#f8fafc` | Main Buttons          |
| `muted`       | `#f1f5f9`  | `#1e293b` | Secondary backgrounds |
| `border`      | `#e2e8f0`  | `#1e293b` | Dividers, Borders     |

_Action:_ When writing Tailwind, use `bg-background` NOT `bg-white`.

---

## 7. 📦 DESIGN SYSTEM COMPONENTS (Project-Specific)

### A. Core Design Principles

1. **Consistency** - All components follow same design tokens and patterns
2. **Accessibility** - ARIA labels, keyboard navigation, focus states
3. **Responsive** - Mobile-first approach with proper breakpoints
4. **Reusability** - Components can be composed and extended easily
5. **Type Safety** - Full TypeScript support with typed props

### B. Design Tokens

**Colors:**
- Primary: `#030213` (Dark blue)
- Secondary: Light gray tones
- Accent: Purple and Blue shades
- Destructive: Red `#d4183d`

**Spacing Scale:**
- `xs`: 2px (0.5rem)
- `sm`: 4px (1rem)
- `md`: 8px (2rem)
- `lg`: 12px (3rem)
- `xl`: 16px (4rem)

**Border Radius:**
- Default: `10px` (var(--radius))
- Small: `6px`
- Large: `14px`

### C. Component Usage Guidelines

**Layout Components:**
- `Container` - Page wrapper with max-width constraints
- `Grid` - Responsive grid with auto-fit/auto-fill support
- `VStack` / `HStack` - Flexbox stacking with consistent spacing
- `Card` - Content container with elevation variants

**Display Components:**
- `Badge` - Tags with semantic variants (model, topic, status, level, discovery)
- `UserAvatar` - User avatar with level indicator and size variants
- `Stat` / `StatGroup` - Metrics display with icons and trends

**Interactive Components:**
- `Icon` / `IconButton` - Icon wrapper and icon-only buttons with proper labels
- `Menu` - Dropdown menu with keyboard navigation
- `SearchInput` - Enhanced search with clear button
- `TagInput` - Multi-select tag input with suggestions
- `Toggle` - On/Off switch with label and description

**Feedback Components:**
- `EmptyState` - No data placeholder with icon, title, description, and action
- `LoadingSpinner` - Loading indicator with optional text
- `Alert` - Notifications with variants (success, error, info, warning)
- `ProgressBar` - Progress tracking with percentage display

### D. Component Composition Patterns

**Prompt Card Example:**
```tsx
<Card variant="elevated" hoverable>
  <CardBody>
    <VStack spacing="md">
      <HStack justify="between">
        <UserAvatar username={author} level={level} size="sm" />
        <Menu trigger={<IconButton icon={MoreVertical} />}>
          <MenuItem icon={Edit}>Edit</MenuItem>
        </Menu>
      </HStack>
      <HStack spacing="sm" wrap>
        {models.map(m => <Badge variant="model">{m}</Badge>)}
      </HStack>
      <HStack spacing="lg">
        <IconButton icon={Heart} label="Like" active={isLiked} />
      </HStack>
    </VStack>
  </CardBody>
</Card>
```

**Filter Section Pattern:**
```tsx
<VStack spacing="md">
  <SearchInput value={query} onChange={setQuery} />
  <TagInput
    tags={selectedModels}
    onTagsChange={setSelectedModels}
    variant="model"
    suggestions={allModels}
  />
</VStack>
```

### E. Badge Variant Usage

- **model** (blue) - AI models, tools, platforms (GPT-4, Claude)
- **topic** (purple) - Categories, subjects, use cases (Marketing, Coding)
- **status** (green) - Active states, success indicators
- **level** (amber) - User ranks (Novice, Expert, Master, Grandmaster)
- **discovery** (emerald) - Featured, trending, new content
- **warning** (yellow) - Caution, attention needed
- **error** (red) - Errors, critical states

### F. Accessibility Requirements

✅ **MUST HAVE:**
- IconButton with `label` prop for screen readers
- Toggle with `label` or `description`
- Menu with keyboard navigation (Tab, Enter, Escape)
- Alert with `role="alert"`
- ProgressBar with ARIA attributes
- Visible focus states on all interactive elements
- Color contrast meeting WCAG AA standards

### G. Responsive Design Patterns

**Grid with Responsive Columns:**
```tsx
<Grid 
  cols={1}      // Mobile: 1 column
  colsSm={2}    // Small: 2 columns
  colsMd={3}    // Medium: 3 columns
  colsLg={4}    // Large: 4 columns
  gap="md"
>
  {items}
</Grid>
```

**Auto-Responsive Grid:**
```tsx
<Grid 
  responsive="auto-fit" 
  minItemWidth="250px" 
  gap="md"
>
  {items}
</Grid>
```

### H. Performance Best Practices

1. Use Grid `auto-fit` for responsive layouts instead of manual breakpoints
2. Lazy load images in UserAvatar when displaying many avatars
3. Memoize callbacks passed to components
4. Use proper `key` prop in lists
5. Avoid inline objects in props to prevent re-renders

### I. Common Anti-Patterns to Avoid

❌ **DON'T:**
- Create custom styles for everything (use design system)
- Mix spacing scales inconsistently
- Use inline styles unnecessarily
- Skip accessibility attributes
- Hardcode colors (use CSS variables)
- Remove focus outlines without replacement

✅ **DO:**
- Use design system components consistently
- Maintain consistent spacing with Stack components
- Follow naming conventions
- Add proper labels for accessibility
- Use semantic HTML elements
