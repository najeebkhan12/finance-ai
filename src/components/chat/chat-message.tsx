'use client'

import { useRef, useEffect } from 'react'
import { User, Sparkles, ExternalLink } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Avatar, AvatarFallback } from '@/components/ui'
import type { Message, Source } from '@/types'

interface ChatMessageProps {
  message: Message
  isStreaming?: boolean
}

function MarkdownRenderer({ content }: { content: string }) {
  const formatContent = (text: string) => {
    const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\$\d+\.\d+|\$[A-Z]{1,5})/g)
    
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i}>{part.slice(2, -2)}</strong>
      }
      if (part.startsWith('*') && part.endsWith('*') && !part.startsWith('**')) {
        return <em key={i}>{part.slice(1, -1)}</em>
      }
      if (part.startsWith('`') && part.endsWith('`')) {
        return (
          <code key={i} className="bg-zinc-100 dark:bg-zinc-800 px-1 py-0.5 rounded text-sm font-mono">
            {part.slice(1, -1)}
          </code>
        )
      }
      if (part.startsWith('$') && /^[\d.]+$/.test(part.slice(1))) {
        return <span key={i} className="text-green-600 dark:text-green-400 font-medium">{part}</span>
      }
      if (part.startsWith('$') && /^[A-Z]{1,5}$/.test(part.slice(1))) {
        return <span key={i} className="text-blue-600 dark:text-blue-400 font-medium">{part}</span>
      }
      return part
    })
  }

  const lines = content.split('\n')
  
  return (
    <div className="prose prose-sm dark:prose-invert max-w-none">
      {lines.map((line, i) => {
        if (line.startsWith('### ')) {
          return <h3 key={i} className="text-lg font-semibold mt-4 mb-2">{line.slice(4)}</h3>
        }
        if (line.startsWith('## ')) {
          return <h2 key={i} className="text-xl font-semibold mt-4 mb-2">{line.slice(3)}</h2>
        }
        if (line.startsWith('# ')) {
          return <h1 key={i} className="text-2xl font-bold mt-4 mb-2">{line.slice(2)}</h1>
        }
        if (line.startsWith('- ')) {
          return <li key={i} className="ml-4">{formatContent(line.slice(2))}</li>
        }
        if (line.match(/^\d+\. /)) {
          return <li key={i} className="ml-4 list-decimal">{formatContent(line.replace(/^\d+\. /, ''))}</li>
        }
        if (line === '---') {
          return <hr key={i} className="my-4 border-zinc-200 dark:border-zinc-700" />
        }
        if (line.trim() === '') {
          return <br key={i} />
        }
        return <p key={i} className="mb-2 last:mb-0">{formatContent(line)}</p>
      })}
    </div>
  )
}

function SourceList({ sources }: { sources: Source[] }) {
  if (!sources || sources.length === 0) return null

  return (
    <div className="mt-3 pt-3 border-t border-zinc-200 dark:border-zinc-700">
      <p className="text-xs font-medium text-zinc-500 mb-2">Sources:</p>
      <div className="flex flex-wrap gap-2">
        {sources.map((source, i) => (
          <a
            key={i}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs text-blue-600 dark:text-blue-400 hover:underline"
          >
            <span className="font-medium">[{i + 1}]</span>
            {source.title}
            <ExternalLink className="h-3 w-3" />
          </a>
        ))}
      </div>
    </div>
  )
}

export function ChatMessage({ message, isStreaming }: ChatMessageProps) {
  const isUser = message.role === 'user'
  const messageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (isStreaming && messageRef.current) {
      messageRef.current.scrollIntoView({ behavior: 'smooth', block: 'end' })
    }
  }, [message.content, isStreaming])

  return (
    <div
      ref={messageRef}
      className={cn(
        'flex gap-4 p-4',
        isUser ? 'bg-transparent' : 'bg-zinc-50 dark:bg-zinc-900/50'
      )}
    >
      <Avatar className={cn('h-8 w-8 shrink-0', isUser && 'order-2')}>
        <AvatarFallback
          className={cn(
            isUser
              ? 'bg-blue-600 text-white'
              : 'bg-gradient-to-br from-blue-500 to-purple-600 text-white'
          )}
        >
          {isUser ? <User className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />}
        </AvatarFallback>
      </Avatar>

      <div className={cn('flex-1 min-w-0', isUser && 'order-1 text-right')}>
        <div
          className={cn(
            'inline-block text-left rounded-xl px-4 py-2 max-w-full',
            isUser
              ? 'bg-blue-600 text-white'
              : 'bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700'
          )}
        >
          <div className="text-sm whitespace-pre-wrap">
            {isUser ? (
              message.content
            ) : (
              <MarkdownRenderer content={message.content} />
            )}
          </div>
        </div>
        
        {!isUser && message.sources && <SourceList sources={message.sources} />}
        
        {isStreaming && (
          <span className="inline-block ml-1 animate-pulse text-blue-500">▊</span>
        )}
      </div>
    </div>
  )
}
