'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import { ScrollArea } from '@/components/ui'
import { ChatInput } from './chat-input'
import { ChatMessage } from './chat-message'
import { ChatWelcome } from './chat-welcome'
import { useChatStore, useAuthStore } from '@/lib/stores'
import type { Message, Chat, Source } from '@/types'
import { v4 as uuidv4 } from 'uuid'

interface ChatContainerProps {
  initialChat?: Chat
  initialMessages?: Message[]
}

export function ChatContainer({ initialChat, initialMessages = [] }: ChatContainerProps) {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [isLoading, setIsLoading] = useState(false)
  const [streamingContent, setStreamingContent] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const { currentChatId, setChatId, mode } = useChatStore()
  const { user } = useAuthStore()

  useEffect(() => {
    if (initialMessages.length > 0) {
      setMessages(initialMessages)
    }
  }, [initialMessages])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, streamingContent])

  const sendMessage = useCallback(async (content: string) => {
    const userMessage: Message = {
      id: uuidv4(),
      chat_id: currentChatId || uuidv4(),
      role: 'user',
      content,
      created_at: new Date().toISOString(),
    }

    setMessages((prev) => [...prev, userMessage])
    setIsLoading(true)
    setStreamingContent('')

    if (!currentChatId) {
      setChatId(userMessage.chat_id)
    }

    try {
      const chatMessages = [...messages, userMessage].map((m) => ({
        role: m.role as 'user' | 'assistant',
        content: m.content,
      }))

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: chatMessages,
          mode,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to get response')
      }

      const reader = response.body?.getReader()
      const decoder = new TextDecoder()
      let fullContent = ''

      if (reader) {
        while (true) {
          const { done, value } = await reader.read()
          if (done) break
          
          const chunk = decoder.decode(value, { stream: true })
          fullContent += chunk
          setStreamingContent(fullContent)
        }
      }

      const assistantMessage: Message = {
        id: uuidv4(),
        chat_id: userMessage.chat_id,
        role: 'assistant',
        content: fullContent,
        sources: mode === 'search' ? generateMockSources() : undefined,
        created_at: new Date().toISOString(),
      }

      setMessages((prev) => [...prev, assistantMessage])
      setStreamingContent('')
    } catch (error) {
      console.error('Error sending message:', error)
      const errorMessage: Message = {
        id: uuidv4(),
        chat_id: userMessage.chat_id,
        role: 'assistant',
        content: 'Sorry, I encountered an error processing your request. Please make sure Ollama is running (ollama serve) and try again.',
        created_at: new Date().toISOString(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }, [messages, currentChatId, mode, setChatId])

  const handlePromptSelect = (prompt: string) => {
    sendMessage(prompt)
  }

  const hasMessages = messages.length > 0 || streamingContent.length > 0

  return (
    <div className="flex flex-col h-full">
      <ScrollArea className="flex-1">
        {!hasMessages ? (
          <ChatWelcome onPromptSelect={handlePromptSelect} />
        ) : (
          <div className="max-w-3xl mx-auto">
            {messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}
            {streamingContent && (
              <ChatMessage
                message={{
                  id: 'streaming',
                  chat_id: currentChatId || '',
                  role: 'assistant',
                  content: streamingContent,
                  created_at: new Date().toISOString(),
                }}
                isStreaming
              />
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </ScrollArea>

      <ChatInput onSend={sendMessage} isLoading={isLoading} />
    </div>
  )
}

function generateMockSources(): Source[] {
  return [
    {
      title: 'Yahoo Finance',
      url: 'https://finance.yahoo.com',
      snippet: 'Market data and financial news',
    },
    {
      title: 'SEC Filings',
      url: 'https://sec.gov',
      snippet: 'Official regulatory filings',
    },
  ]
}
