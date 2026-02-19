'use client'

import { useState, useRef, useEffect } from 'react'
import { Send, Sparkles, Search, MessageSquare, Loader2 } from 'lucide-react'
import { Button, Input, Switch, cn } from '@/components/ui'
import { useChatStore, useAuthStore } from '@/lib/stores'
import type { Message } from '@/types'

interface ChatInputProps {
  onSend: (message: string) => void
  isLoading?: boolean
  placeholder?: string
}

export function ChatInput({ onSend, isLoading, placeholder }: ChatInputProps) {
  const [input, setInput] = useState('')
  const { mode, setMode } = useChatStore()
  const inputRef = useRef<HTMLInputElement>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (input.trim() && !isLoading) {
      onSend(input.trim())
      setInput('')
    }
  }

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  return (
    <div className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4">
      <div className="mx-auto max-w-3xl">
        <div className="mb-3 flex items-center gap-4">
          <div className="flex items-center gap-2">
            <MessageSquare className="h-4 w-4 text-zinc-400" />
            <span className="text-sm text-zinc-600 dark:text-zinc-400">Finance Mode</span>
            <Switch
              checked={mode === 'search'}
              onCheckedChange={(checked) => setMode(checked ? 'search' : 'finance')}
            />
            <Search className="h-4 w-4 text-zinc-400" />
            <span className="text-sm text-zinc-600 dark:text-zinc-400">Search Mode</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="relative">
          <Input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={placeholder || 'Ask about stocks, markets, or financial concepts...'}
            className="pr-24 h-12 text-base"
            disabled={isLoading}
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-2">
            {mode === 'search' && <Search className="h-4 w-4 text-blue-500" />}
            {mode === 'finance' && <Sparkles className="h-4 w-4 text-blue-500" />}
            <Button type="submit" size="sm" disabled={!input.trim() || isLoading}>
              {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            </Button>
          </div>
        </form>

        <p className="mt-2 text-xs text-center text-zinc-400">
          FinanceAI provides educational information only. Not financial advice.
        </p>
      </div>
    </div>
  )
}
