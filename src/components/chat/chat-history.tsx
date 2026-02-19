'use client'

import { useState, useEffect } from 'react'
import { Plus, MessageSquare, Trash2, MoreHorizontal } from 'lucide-react'
import { Button, ScrollArea } from '@/components/ui'
import { cn } from '@/lib/utils'
import { formatDate } from '@/lib/utils'
import type { Chat } from '@/types'

interface ChatHistoryProps {
  chats: Chat[]
  currentChatId: string | null
  onSelectChat: (chatId: string) => void
  onNewChat: () => void
  onDeleteChat?: (chatId: string) => void
}

function groupChatsByDate(chats: Chat[]) {
  const groups: { [key: string]: Chat[] } = {}
  const today = new Date()
  const yesterday = new Date(today)
  yesterday.setDate(yesterday.getDate() - 1)

  chats.forEach((chat) => {
    const chatDate = new Date(chat.updated_at)
    let key: string

    if (chatDate.toDateString() === today.toDateString()) {
      key = 'Today'
    } else if (chatDate.toDateString() === yesterday.toDateString()) {
      key = 'Yesterday'
    } else {
      key = formatDate(chatDate)
    }

    if (!groups[key]) {
      groups[key] = []
    }
    groups[key].push(chat)
  })

  return groups
}

export function ChatHistory({ chats, currentChatId, onSelectChat, onNewChat, onDeleteChat }: ChatHistoryProps) {
  const [hoveredChat, setHoveredChat] = useState<string | null>(null)
  const groupedChats = groupChatsByDate(chats)

  return (
    <div className="flex flex-col h-full">
      <div className="p-3">
        <Button onClick={onNewChat} variant="outline" className="w-full justify-start gap-2">
          <Plus className="h-4 w-4" />
          New Chat
        </Button>
      </div>

      <ScrollArea className="flex-1">
        <div className="px-2">
          {Object.entries(groupedChats).map(([date, dateChats]) => (
            <div key={date} className="mb-4">
              <p className="px-3 py-2 text-xs font-medium text-zinc-400">{date}</p>
              {dateChats.map((chat) => (
                <div
                  key={chat.id}
                  className={cn(
                    'group flex items-center gap-2 rounded-lg px-3 py-2 text-sm cursor-pointer transition-colors',
                    currentChatId === chat.id
                      ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white'
                      : 'text-zinc-600 hover:bg-zinc-50 dark:text-zinc-400 dark:hover:bg-zinc-800/50'
                  )}
                  onClick={() => onSelectChat(chat.id)}
                  onMouseEnter={() => setHoveredChat(chat.id)}
                  onMouseLeave={() => setHoveredChat(null)}
                >
                  <MessageSquare className="h-4 w-4 shrink-0" />
                  <span className="flex-1 truncate">{chat.title}</span>
                  {hoveredChat === chat.id && onDeleteChat && (
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6 opacity-0 group-hover:opacity-100"
                      onClick={(e) => {
                        e.stopPropagation()
                        onDeleteChat(chat.id)
                      }}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  )
}
