'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Search, Plus, BookmarkIcon, User, LogOut } from 'lucide-react'
import { useAuth } from '@/features/auth/AuthContext'
import { Button } from '@/components/ui/button'

export function Header() {
  const router = useRouter()
  const { user, isAuthenticated, logout } = useAuth()

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Prompt Library
            </span>
          </Link>

          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <>
                <Button variant="ghost" size="sm" onClick={() => router.push('/search')}>
                  <Search className="w-4 h-4 mr-2" />
                  Search
                </Button>
                <Button variant="ghost" size="sm" onClick={() => router.push('/bookmarks')}>
                  <BookmarkIcon className="w-4 h-4 mr-2" />
                  Bookmarks
                </Button>
                <Button variant="default" size="sm" onClick={() => router.push('/create')}>
                  <Plus className="w-4 h-4 mr-2" />
                  Create
                </Button>
                <Button variant="ghost" size="sm" onClick={() => router.push('/profile')}>
                  <User className="w-4 h-4 mr-2" />
                  {user?.username}
                </Button>
                <Button variant="ghost" size="sm" onClick={logout}>
                  <LogOut className="w-4 h-4" />
                </Button>
              </>
            ) : (
              <>
                <Button variant="ghost" size="sm" onClick={() => router.push('/auth/login')}>
                  Sign In
                </Button>
                <Button variant="default" size="sm" onClick={() => router.push('/auth/signup')}>
                  Sign Up
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
