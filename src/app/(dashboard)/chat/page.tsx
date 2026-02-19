'use client'

import { ChatContainer, ChatHistory } from '@/components/chat'
import { ScrollArea } from '@/components/ui'
import { useChatStore, useAuthStore } from '@/lib/stores'
import { useState, useEffect } from 'react'
import type { Chat } from '@/types'

const mockChats: Chat[] = [
  {
    id: '1',
    user_id: 'user1',
    title: 'AAPL Analysis',
    mode: 'finance',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '2',
    user_id: 'user1',
    title: 'Market Outlook 2026',
    mode: 'finance',
    created_at: new Date(Date.now() - 86400000).toISOString(),
    updated_at: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: '3',
    user_id: 'user1',
    title: 'Tech Stocks Comparison',
    mode: 'search',
    created_at: new Date(Date.now() - 172800000).toISOString(),
    updated_at: new Date(Date.now() - 172800000).toISOString(),
  },
]

export default function ChatPage() {
  const { currentChatId, setChatId } = useChatStore()
  const { user } = useAuthStore()
  const [chats, setChats] = useState<Chat[]>(mockChats)

  const handleNewChat = () => {
    setChatId(null)
  }

  const handleSelectChat = (chatId: string) => {
    setChatId(chatId)
  }

  const handleDeleteChat = (chatId: string) => {
    setChats((prev) => prev.filter((c) => c.id !== chatId))
    if (currentChatId === chatId) {
      setChatId(null)
    }
  }

  return (
    <div className="flex h-[calc(100vh-4rem)] gap-4">
      <div className="hidden md:block w-64 border-r border-zinc-200 dark:border-zinc-800">
        <ChatHistory
          chats={chats}
          currentChatId={currentChatId}
          onSelectChat={handleSelectChat}
          onNewChat={handleNewChat}
          onDeleteChat={handleDeleteChat}
        />
      </div>
      <div className="flex-1 min-w-0">
        <ChatContainer />
      </div>
    </div>
  )
}
