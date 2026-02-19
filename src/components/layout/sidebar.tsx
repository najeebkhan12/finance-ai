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
import { Button, Avatar, AvatarFallback, AvatarImage, ScrollArea } from '@/components/ui'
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
  { href: '/admin', icon: LayoutDashboard, label: 'Admin' },
]

export function Sidebar() {
  const pathname = usePathname()
  const { sidebarOpen, toggleSidebar } = useUIStore()
  const { user } = useAuthStore()

  const isAdmin = user?.subscription_tier === 'enterprise'

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 z-40 h-screen bg-white dark:bg-zinc-950 border-r border-zinc-200 dark:border-zinc-800',
        'transition-all duration-300 ease-in-out',
        sidebarOpen ? 'w-64' : 'w-20'
      )}
    >
      <div className="flex h-full flex-col">
        {/* Header */}
        <div className="flex h-16 items-center px-4 border-b border-zinc-200 dark:border-zinc-800">
          <Link href="/" className="flex items-center gap-3 overflow-hidden">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-600">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <span className={cn(
              'font-semibold text-lg text-zinc-900 dark:text-white whitespace-nowrap transition-opacity',
              sidebarOpen ? 'opacity-100' : 'opacity-0'
            )}>
              FinanceAI
            </span>
          </Link>
          
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={toggleSidebar}
            className="ml-auto h-8 w-8"
          >
            {sidebarOpen ? (
              <ChevronLeft className="h-4 w-4" />
            ) : (
              <ChevronRight className="h-4 w-4" />
            )}
          </Button>
        </div>

        {/* Navigation */}
        <ScrollArea className="flex-1 py-4">
          <nav className="space-y-1 px-3">
            {navItems.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                    'overflow-hidden',
                    isActive
                      ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-400'
                      : 'text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800'
                  )}
                >
                  <item.icon className={cn(
                    'h-5 w-5 shrink-0',
                    isActive ? 'text-blue-600 dark:text-blue-400' : 'text-zinc-400'
                  )} />
                  <span className={cn(
                    'whitespace-nowrap transition-opacity',
                    sidebarOpen ? 'opacity-100' : 'opacity-0'
                  )}>
                    {item.label}
                  </span>
                </Link>
              )
            })}
          </nav>

          {isAdmin && (
            <>
              <div className="my-4 mx-3 border-t border-zinc-200 dark:border-zinc-800" />
              <nav className="space-y-1 px-3">
                {adminNavItems.map((item) => {
                  const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors overflow-hidden',
                        isActive
                          ? 'bg-purple-50 text-purple-700 dark:bg-purple-950/50 dark:text-purple-400'
                          : 'text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800'
                      )}
                    >
                      <item.icon className={cn(
                        'h-5 w-5 shrink-0',
                        isActive ? 'text-purple-600 dark:text-purple-400' : 'text-zinc-400'
                      )} />
                      <span className={cn(
                        'whitespace-nowrap transition-opacity',
                        sidebarOpen ? 'opacity-100' : 'opacity-0'
                      )}>
                        {item.label}
                      </span>
                    </Link>
                  )
                })}
              </nav>
            </>
          )}
        </ScrollArea>

        {/* Footer */}
        <div className="border-t border-zinc-200 dark:border-zinc-800 p-3">
          <Link
            href="/settings"
            className={cn(
              'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors overflow-hidden',
              pathname === '/settings'
                ? 'bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-white'
                : 'text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800'
            )}
          >
            <Settings className="h-5 w-5 shrink-0 text-zinc-400" />
            <span className={cn(
              'whitespace-nowrap transition-opacity',
              sidebarOpen ? 'opacity-100' : 'opacity-0'
            )}>
              Settings
            </span>
          </Link>

          {/* User */}
          <div className={cn(
            'flex items-center gap-3 px-3 py-2 mt-2 rounded-lg bg-zinc-50 dark:bg-zinc-800/50',
            'overflow-hidden'
          )}>
            <Avatar className="h-8 w-8 shrink-0">
              <AvatarImage src={user?.avatar_url} />
              <AvatarFallback className="bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300 text-xs">
                {user?.full_name?.[0] || user?.email?.[0]?.toUpperCase() || 'G'}
              </AvatarFallback>
            </Avatar>
            <div className={cn(
              'flex-1 min-w-0 transition-opacity',
              sidebarOpen ? 'opacity-100' : 'opacity-0'
            )}>
              <p className="text-sm font-medium text-zinc-900 dark:text-white truncate">
                {user?.full_name || 'Guest'}
              </p>
              <p className="text-xs text-zinc-500 truncate">
                {user?.subscription_tier || 'Free'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}
