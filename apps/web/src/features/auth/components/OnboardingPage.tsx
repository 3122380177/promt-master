'use client'

import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'

export function OnboardingPage() {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-sm p-8">
          <h1 className="text-3xl font-bold mb-4">Welcome! Let's get started</h1>
          <p className="text-sm text-gray-500 mb-4">
            This page is under construction. Full implementation coming soon.
          </p>
          <Button onClick={() => router.push('/')}>
            Skip for now
          </Button>
        </div>
      </div>
    </div>
  )
}
