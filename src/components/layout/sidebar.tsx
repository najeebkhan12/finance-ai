'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  MessageSquare,
  TrendingUp,
  Calendar,
  Users,
  Settings,
  BarChart3,
  FileText,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  LayoutDashboard,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button, Avatar, AvatarFallback, AvatarImage } from '@/components/ui'
import { useUIStore, useAuthStore } from '@/lib/stores'

const navItems = [
  { href: '/chat', icon: MessageSquare, label: 'Chat' },
  { href: '/watchlist', icon: TrendingUp, label: 'Watchlist' },
  { href: '/movers', icon: BarChart3, label: 'Movers' },
  { href: '/calendar', icon: Calendar, label: 'Calendar' },
  { href: '/community', icon: Users, label: 'Community' },
  { href: '/documents', icon: FileText, label: 'Documents' },
]

const adminNavItems = [
  { href: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
]

export function Sidebar() {
  const pathname = usePathname()
  const { sidebarOpen, toggleSidebar } = useUIStore()
  const { user } = useAuthStore()

  const isAdmin = user?.subscription_tier === 'enterprise'

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 z-40 h-screen bg-zinc-50 dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800 transition-all duration-300',
        sidebarOpen ? 'w-64' : 'w-16'
      )}
    >
      <div className="flex h-full flex-col">
        <div className="flex h-16 items-center justify-between px-4 border-b border-zinc-200 dark:border-zinc-800">
          {sidebarOpen && (
            <Link href="/" className="flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-blue-600" />
              <span className="font-semibold text-lg">FinanceAI</span>
            </Link>
          )}
          <Button variant="ghost" size="icon" onClick={toggleSidebar} className="ml-auto">
            {sidebarOpen ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
          </Button>
        </div>

        <nav className="flex-1 space-y-1 p-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                pathname.startsWith(item.href)
                  ? 'bg-zinc-200 dark:bg-zinc-800 text-zinc-900 dark:text-white'
                  : 'text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800'
              )}
            >
              <item.icon className="h-5 w-5 shrink-0" />
              {sidebarOpen && <span>{item.label}</span>}
            </Link>
          ))}

          {isAdmin && (
            <>
              <div className="my-4 border-t border-zinc-200 dark:border-zinc-700" />
              {adminNavItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                    pathname.startsWith(item.href)
                      ? 'bg-zinc-200 dark:bg-zinc-800 text-zinc-900 dark:text-white'
                      : 'text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800'
                  )}
                >
                  <item.icon className="h-5 w-5 shrink-0" />
                  {sidebarOpen && <span>{item.label}</span>}
                </Link>
              ))}
            </>
          )}
        </nav>

        <div className="border-t border-zinc-200 dark:border-zinc-800 p-4">
          <Link
            href="/settings"
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800 transition-colors"
          >
            <Settings className="h-5 w-5" />
            {sidebarOpen && <span>Settings</span>}
          </Link>
        </div>
      </div>
    </aside>
  )
}
