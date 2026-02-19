'use client'

import Link from 'next/link'
import { Bell, Search, Menu, Sparkles } from 'lucide-react'
import { Button, Input, Avatar, AvatarFallback, AvatarImage } from '@/components/ui'
import { useAuthStore, useUIStore } from '@/lib/stores'

export function Header() {
  const { user } = useAuthStore()
  const { toggleSidebar } = useUIStore()

  return (
    <header className="sticky top-0 z-30 h-16 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
      <div className="flex h-full items-center justify-between px-4">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={toggleSidebar} className="lg:hidden">
            <Menu className="h-5 w-5" />
          </Button>
          <Link href="/" className="flex items-center gap-2 lg:hidden">
            <Sparkles className="h-6 w-6 text-blue-600" />
            <span className="font-semibold">FinanceAI</span>
          </Link>
        </div>

        <div className="hidden md:flex flex-1 max-w-md mx-4">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <Input
              placeholder="Search stocks, news, or ask a question..."
              className="pl-10 bg-zinc-50 dark:bg-zinc-900"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon">
            <Bell className="h-5 w-5" />
          </Button>
          {user ? (
            <Avatar className="h-8 w-8">
              <AvatarImage src={user.avatar_url} alt={user.full_name || user.email} />
              <AvatarFallback>{user.email?.[0]?.toUpperCase() || 'U'}</AvatarFallback>
            </Avatar>
          ) : (
            <Link href="/login">
              <Button size="sm">Sign In</Button>
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}
