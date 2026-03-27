import { Search, Plus, BookmarkIcon, User, LogOut, Settings, UserCircle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { UserAvatar } from './ds/UserAvatar';
import { Menu, MenuItem, MenuSeparator, MenuLabel } from './ds/Menu';
import { Button } from './ui/button';
import { HStack } from './ds/Stack';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onNavigateToCreate?: () => void;
  onShowAuth?: () => void;
  showSearch?: boolean;
}

export function Header({ 
  searchQuery, 
  onSearchChange, 
  onNavigateToCreate, 
  onShowAuth,
  showSearch = true 
}: HeaderProps) {
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent cursor-pointer">
              PromptHub
            </h1>
          </div>

          {/* Search Bar */}
          {showSearch && (
            <div className="flex-1 max-w-2xl mx-8">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search prompts by title or content..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <>
                {onNavigateToCreate && (
                  <button 
                    onClick={onNavigateToCreate}
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 transition-colors"
                  >
                    <Plus className="h-5 w-5" />
                    <span className="hidden sm:inline">New Prompt</span>
                  </button>
                )}
                
                <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                  <BookmarkIcon className="h-5 w-5" />
                </button>

                {/* User Menu */}
                <Menu
                  trigger={
                    <button className="flex items-center gap-2 hover:bg-gray-100 rounded-lg p-1 transition-colors">
                      <UserAvatar
                        username={user?.username || ''}
                        avatarUrl={user?.avatar}
                        level={user?.level}
                        size="sm"
                        showLevel={false}
                      />
                    </button>
                  }
                >
                  <MenuLabel>
                    <div className="py-2">
                      <div className="font-semibold">{user?.username}</div>
                      <div className="text-xs text-gray-500">{user?.email}</div>
                    </div>
                  </MenuLabel>
                  <MenuSeparator />
                  <MenuItem icon={UserCircle} onSelect={() => {}}>
                    Profile
                  </MenuItem>
                  <MenuItem icon={BookmarkIcon} onSelect={() => {}}>
                    Bookmarks
                  </MenuItem>
                  <MenuItem icon={Settings} onSelect={() => {}}>
                    Settings
                  </MenuItem>
                  <MenuSeparator />
                  <MenuItem icon={LogOut} variant="destructive" onSelect={logout}>
                    Logout
                  </MenuItem>
                </Menu>
              </>
            ) : (
              <>
                <Button
                  variant="ghost"
                  onClick={onShowAuth}
                >
                  Sign In
                </Button>
                <Button
                  className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                  onClick={onShowAuth}
                >
                  <HStack spacing="sm" align="center">
                    <Plus className="h-4 w-4" />
                    <span>Get Started</span>
                  </HStack>
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}