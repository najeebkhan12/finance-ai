'use client'

import Link from 'next/link'
import { Bell, Search, Sparkles } from 'lucide-react'
import { Button, Input, Avatar, AvatarFallback, AvatarImage } from '@/components/ui'
import { useAuthStore } from '@/lib/stores'

export function Header() {
  const { user } = useAuthStore()

  return (
    <header className="sticky top-0 z-20 h-16 border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-sm">
      <div className="flex h-full items-center justify-between px-6">
        <div className="flex items-center gap-4">
          {/* Mobile logo - hidden on desktop since sidebar shows it */}
          <Link href="/" className="flex items-center gap-2 hidden">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-600">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <span className="font-semibold text-zinc-900 dark:text-white">FinanceAI</span>
          </Link>
        </div>

        <div className="flex-1 max-w-xl mx-8">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <Input
              name="search"
              id="search"
              type="search"
              autoComplete="off"
              placeholder="Search stocks, news, or ask a question..."
              className="pl-10 h-10 bg-zinc-100 dark:bg-zinc-900 border-0 focus-visible:ring-2 focus-visible:ring-blue-500"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="h-9 w-9">
            <Bell className="h-5 w-5 text-zinc-500" />
          </Button>
          
          {user ? (
            <Link href="/settings">
              <Avatar className="h-9 w-9 cursor-pointer ring-2 ring-transparent hover:ring-blue-500 transition-all">
                <AvatarImage src={user.avatar_url} alt={user.full_name || user.email} />
                <AvatarFallback className="bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300">
                  {user.email?.[0]?.toUpperCase() || 'U'}
                </AvatarFallback>
              </Avatar>
            </Link>
          ) : (
            <Link href="/login">
              <Button size="sm" className="h-9">
                Sign In
              </Button>
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}
