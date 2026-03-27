/**
 * Design System Demo Page
 * 
 * Trang demo showcase tất cả design system components
 * Sử dụng page này như reference khi implement features mới
 */

import {
  Container,
  Grid,
  VStack,
  HStack,
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Badge,
  UserAvatar,
  Icon,
  IconButton,
  Menu,
  MenuItem,
  MenuSeparator,
  SearchInput,
  EmptyState,
  LoadingSpinner,
  Stat,
  StatGroup,
  Divider,
} from '../components/ds';

import {
  Heart,
  Share,
  MoreVertical,
  Edit,
  Trash2,
  Search,
  TrendingUp,
  Eye,
  GitFork,
  Sparkles,
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { useState } from 'react';

export function DesignSystemDemo() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isLiked, setIsLiked] = useState(false);

  return (
    <Container size="xl" padding="lg">
      <VStack spacing="xl">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold mb-2">Design System Demo</h1>
          <p className="text-gray-600">
            Showcase tất cả components trong Prompt Library Design System
          </p>
        </div>

        <Divider />

        {/* Avatars Section */}
        <section>
          <h2 className="text-2xl font-semibold mb-4">User Avatars</h2>
          <Card>
            <CardBody>
              <HStack spacing="lg" align="center" wrap>
                <VStack spacing="sm" align="center">
                  <UserAvatar username="John Doe" size="xs" level="Novice" />
                  <span className="text-xs">XS - Novice</span>
                </VStack>
                <VStack spacing="sm" align="center">
                  <UserAvatar username="Jane Smith" size="sm" level="Apprentice" />
                  <span className="text-xs">SM - Apprentice</span>
                </VStack>
                <VStack spacing="sm" align="center">
                  <UserAvatar username="Bob Wilson" size="md" level="Expert" />
                  <span className="text-xs">MD - Expert</span>
                </VStack>
                <VStack spacing="sm" align="center">
                  <UserAvatar username="Alice Brown" size="lg" level="Master" />
                  <span className="text-xs">LG - Master</span>
                </VStack>
                <VStack spacing="sm" align="center">
                  <UserAvatar username="Charlie Davis" size="xl" level="Grandmaster" />
                  <span className="text-xs">XL - Grandmaster</span>
                </VStack>
              </HStack>
            </CardBody>
          </Card>
        </section>

        {/* Badges Section */}
        <section>
          <h2 className="text-2xl font-semibold mb-4">Badges</h2>
          <Card>
            <CardBody>
              <VStack spacing="md">
                <div>
                  <h4 className="text-sm font-medium mb-2">AI Models</h4>
                  <HStack spacing="sm" wrap>
                    <Badge variant="model">GPT-4</Badge>
                    <Badge variant="model">Claude</Badge>
                    <Badge variant="model">Gemini</Badge>
                    <Badge variant="model" onRemove={() => alert('Removed')}>
                      DALL-E
                    </Badge>
                  </HStack>
                </div>

                <div>
                  <h4 className="text-sm font-medium mb-2">Topics</h4>
                  <HStack spacing="sm" wrap>
                    <Badge variant="topic">Marketing</Badge>
                    <Badge variant="topic">Coding</Badge>
                    <Badge variant="topic">Writing</Badge>
                    <Badge variant="topic">Design</Badge>
                  </HStack>
                </div>

                <div>
                  <h4 className="text-sm font-medium mb-2">Other Variants</h4>
                  <HStack spacing="sm" wrap>
                    <Badge variant="discovery" icon={<TrendingUp className="h-3 w-3" />}>
                      Discovery
                    </Badge>
                    <Badge variant="success">Active</Badge>
                    <Badge variant="warning">Pending</Badge>
                    <Badge variant="error">Deprecated</Badge>
                    <Badge variant="level">Expert</Badge>
                  </HStack>
                </div>
              </VStack>
            </CardBody>
          </Card>
        </section>

        {/* Buttons & Icon Buttons Section */}
        <section>
          <h2 className="text-2xl font-semibold mb-4">Buttons</h2>
          <Grid cols={1} colsMd={2} gap="md">
            <Card>
              <CardHeader>
                <h4 className="font-medium">Standard Buttons</h4>
              </CardHeader>
              <CardBody>
                <VStack spacing="sm">
                  <Button variant="default">Primary Button</Button>
                  <Button variant="secondary">Secondary Button</Button>
                  <Button variant="outline">Outline Button</Button>
                  <Button variant="ghost">Ghost Button</Button>
                  <Button variant="destructive">Destructive Button</Button>
                  <Button variant="link">Link Button</Button>
                </VStack>
              </CardBody>
            </Card>

            <Card>
              <CardHeader>
                <h4 className="font-medium">Icon Buttons</h4>
              </CardHeader>
              <CardBody>
                <VStack spacing="md">
                  <HStack spacing="sm">
                    <IconButton
                      icon={Heart}
                      label="Like"
                      variant="ghost"
                      active={isLiked}
                      onClick={() => setIsLiked(!isLiked)}
                    />
                    <IconButton icon={Share} label="Share" variant="ghost" />
                    <IconButton icon={Edit} label="Edit" variant="outline" />
                    <IconButton icon={Trash2} label="Delete" variant="destructive" />
                  </HStack>

                  <HStack spacing="sm" align="center">
                    <IconButton icon={Heart} label="Like" size="sm" variant="ghost" />
                    <IconButton icon={Heart} label="Like" size="md" variant="ghost" />
                    <IconButton icon={Heart} label="Like" size="lg" variant="ghost" />
                  </HStack>
                </VStack>
              </CardBody>
            </Card>
          </Grid>
        </section>

        {/* Cards Section */}
        <section>
          <h2 className="text-2xl font-semibold mb-4">Cards</h2>
          <Grid cols={1} colsMd={2} colsLg={3} gap="md">
            <Card variant="default">
              <CardHeader>
                <h4 className="font-medium">Default Card</h4>
              </CardHeader>
              <CardBody>
                <p className="text-sm text-gray-600">
                  Standard card với subtle shadow và border
                </p>
              </CardBody>
            </Card>

            <Card variant="elevated">
              <CardHeader>
                <h4 className="font-medium">Elevated Card</h4>
              </CardHeader>
              <CardBody>
                <p className="text-sm text-gray-600">
                  Card với shadow lớn hơn, hover effect
                </p>
              </CardBody>
            </Card>

            <Card variant="outlined">
              <CardHeader>
                <h4 className="font-medium">Outlined Card</h4>
              </CardHeader>
              <CardBody>
                <p className="text-sm text-gray-600">
                  Card với border đậm, không shadow
                </p>
              </CardBody>
            </Card>
          </Grid>
        </section>

        {/* Search Input */}
        <section>
          <h2 className="text-2xl font-semibold mb-4">Search Input</h2>
          <Card>
            <CardBody>
              <VStack spacing="md">
                <SearchInput
                  value={searchQuery}
                  onChange={setSearchQuery}
                  placeholder="Search prompts..."
                  onClear={() => setSearchQuery('')}
                  size="sm"
                />
                <SearchInput
                  value={searchQuery}
                  onChange={setSearchQuery}
                  placeholder="Search prompts..."
                  onClear={() => setSearchQuery('')}
                  size="md"
                />
                <SearchInput
                  value={searchQuery}
                  onChange={setSearchQuery}
                  placeholder="Search prompts..."
                  onClear={() => setSearchQuery('')}
                  size="lg"
                />
              </VStack>
            </CardBody>
          </Card>
        </section>

        {/* Stats */}
        <section>
          <h2 className="text-2xl font-semibold mb-4">Statistics</h2>
          <Card>
            <CardBody>
              <StatGroup>
                <Stat
                  icon={Heart}
                  label="Total Likes"
                  value={12458}
                  trend={{ value: 12, direction: 'up' }}
                />
                <Stat icon={Eye} label="Views" value={45782} />
                <Stat
                  icon={GitFork}
                  label="Remixes"
                  value={3421}
                  trend={{ value: 5, direction: 'down' }}
                />
                <Stat icon={Sparkles} label="Discoveries" value={156} />
              </StatGroup>
            </CardBody>
          </Card>
        </section>

        {/* Menu Dropdown */}
        <section>
          <h2 className="text-2xl font-semibold mb-4">Dropdown Menu</h2>
          <Card>
            <CardBody>
              <Menu trigger={<Button variant="outline">Open Menu</Button>}>
                <MenuItem icon={Edit} onSelect={() => alert('Edit')}>
                  Edit Prompt
                </MenuItem>
                <MenuItem icon={Share} onSelect={() => alert('Share')}>
                  Share
                </MenuItem>
                <MenuSeparator />
                <MenuItem icon={Trash2} variant="destructive" onSelect={() => alert('Delete')}>
                  Delete
                </MenuItem>
              </Menu>
            </CardBody>
          </Card>
        </section>

        {/* Loading States */}
        <section>
          <h2 className="text-2xl font-semibold mb-4">Loading States</h2>
          <Grid cols={1} colsMd={3} gap="md">
            <Card>
              <CardBody>
                <LoadingSpinner size="sm" text="Loading..." />
              </CardBody>
            </Card>
            <Card>
              <CardBody>
                <LoadingSpinner size="md" text="Loading..." />
              </CardBody>
            </Card>
            <Card>
              <CardBody>
                <LoadingSpinner size="lg" text="Loading..." centered />
              </CardBody>
            </Card>
          </Grid>
        </section>

        {/* Empty State */}
        <section>
          <h2 className="text-2xl font-semibold mb-4">Empty State</h2>
          <Card>
            <CardBody>
              <EmptyState
                icon={Search}
                title="No prompts found"
                description="Try adjusting your filters or search query to find what you're looking for"
                action={{
                  label: 'Clear filters',
                  onClick: () => alert('Filters cleared'),
                }}
              />
            </CardBody>
          </Card>
        </section>

        {/* Layout Examples */}
        <section>
          <h2 className="text-2xl font-semibold mb-4">Layout - Grid</h2>
          <Card>
            <CardBody>
              <VStack spacing="md">
                <div>
                  <h4 className="text-sm font-medium mb-2">
                    Auto-fit Grid (responsive)
                  </h4>
                  <Grid responsive="auto-fit" minItemWidth="150px" gap="md">
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <div
                        key={n}
                        className="bg-blue-100 rounded-lg p-4 text-center"
                      >
                        Item {n}
                      </div>
                    ))}
                  </Grid>
                </div>

                <Divider />

                <div>
                  <h4 className="text-sm font-medium mb-2">
                    Manual Grid (3 columns)
                  </h4>
                  <Grid cols={3} gap="md">
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <div
                        key={n}
                        className="bg-purple-100 rounded-lg p-4 text-center"
                      >
                        Item {n}
                      </div>
                    ))}
                  </Grid>
                </div>
              </VStack>
            </CardBody>
          </Card>
        </section>

        {/* Stack Layout */}
        <section>
          <h2 className="text-2xl font-semibold mb-4">Layout - Stack</h2>
          <Grid cols={1} colsMd={2} gap="md">
            <Card>
              <CardHeader>
                <h4 className="font-medium">VStack (Vertical)</h4>
              </CardHeader>
              <CardBody>
                <VStack spacing="md">
                  <div className="bg-blue-100 rounded p-3">Item 1</div>
                  <div className="bg-blue-100 rounded p-3">Item 2</div>
                  <div className="bg-blue-100 rounded p-3">Item 3</div>
                </VStack>
              </CardBody>
            </Card>

            <Card>
              <CardHeader>
                <h4 className="font-medium">HStack (Horizontal)</h4>
              </CardHeader>
              <CardBody>
                <HStack spacing="md">
                  <div className="bg-purple-100 rounded p-3">Item 1</div>
                  <div className="bg-purple-100 rounded p-3">Item 2</div>
                  <div className="bg-purple-100 rounded p-3">Item 3</div>
                </HStack>
              </CardBody>
            </Card>
          </Grid>
        </section>

        {/* Dividers */}
        <section>
          <h2 className="text-2xl font-semibold mb-4">Dividers</h2>
          <Card>
            <CardBody>
              <VStack spacing="md">
                <div>Basic Divider</div>
                <Divider />
                <div>Divider with Label</div>
                <Divider label="OR" />
                <div>Content after divider</div>
              </VStack>
            </CardBody>
          </Card>
        </section>
      </VStack>
    </Container>
  );
}
