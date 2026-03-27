# Specs: Prompt Detail Page

## User Story

**As a** user browsing prompts  
**I want to** view full details of a prompt when I click on it  
**So that** I can understand the prompt, test it with variables, see its lineage, and remix it

## Acceptance Criteria

### AC1: View Prompt Details
- [ ] User can see prompt title, content, and author information
- [ ] User can see all metadata (models, topics, stats, created date)
- [ ] User can see discovery badge if prompt is featured
- [ ] Content displays with proper formatting

### AC2: Variable Testing
- [ ] Variables in format {{variable}} are detected and highlighted
- [ ] User can input values for each variable
- [ ] User can see live preview with filled variables
- [ ] User can copy the filled prompt

### AC3: Lineage Tracking
- [ ] If prompt is a remix, show parent prompt card
- [ ] If prompt has root ancestor, show root prompt card
- [ ] User can click to navigate to parent/root prompts

### AC4: View Remixes
- [ ] User can see all remixes of current prompt
- [ ] Remixes display in grid layout
- [ ] Show empty state if no remixes exist

### AC5: Actions
- [ ] User can like/unlike the prompt
- [ ] User can bookmark/unbookmark the prompt
- [ ] User can share the prompt (copy link)
- [ ] User can remix the prompt (navigate to create page)
- [ ] Owner can edit their own prompt
- [ ] Owner can delete their own prompt

### AC6: Error Handling
- [ ] Show 404 state if prompt not found
- [ ] Show loading state while fetching data
- [ ] Show error message if data fetch fails

### AC7: Responsive Design
- [ ] Layout works on mobile (320px+)
- [ ] Layout works on tablet (768px+)
- [ ] Layout works on desktop (1024px+)

## Functional Requirements

### FR1: Data Display
- Display all prompt fields from Prompt interface
- Format dates in human-readable format
- Show author with avatar and level badge
- Display stats with appropriate icons

### FR2: Variable Detection
- Parse content for {{variable}} patterns
- Extract unique variable names
- Provide input fields for each variable
- Update preview in real-time

### FR3: Copy Functionality
- Copy original prompt content
- Copy filled prompt with variable values
- Show toast notification on copy success

### FR4: Navigation
- Back button returns to previous page
- Clicking parent/root cards navigates to those prompts
- Remix button navigates to create page with pre-filled content

### FR5: Ownership
- Detect if current user is prompt owner
- Show edit/delete buttons only for owners
- Require confirmation before delete

## Success Metrics

- User can view and understand any prompt details
- Variable testing works smoothly
- Remix flow is clear and intuitive
- Page loads in < 1 second
- Zero accessibility violations

## Out of Scope

- Real API integration (using mock data)
- Comments section
- Version history
- Analytics tracking
- Social sharing to external platforms
- Prompt rating/review system
