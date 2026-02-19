'use client'

import { useState, useEffect, useRef } from 'react'
import { Send, Hash, Video, Users, Plus, Mic, MicOff } from 'lucide-react'
import { Button, Input, Card, Avatar, AvatarFallback, AvatarImage, ScrollArea, Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui'
import { cn, formatTime } from '@/lib/utils'
import type { CommunityChannel, CommunityMessage } from '@/types'

const mockChannels: CommunityChannel[] = [
  { id: '1', name: 'general', description: 'General discussions', type: 'text', created_by: 'admin', created_at: new Date().toISOString() },
  { id: '2', name: 'stocks', description: 'Stock discussions', type: 'text', created_by: 'admin', created_at: new Date().toISOString() },
  { id: '3', name: 'crypto', description: 'Crypto discussions', type: 'text', created_by: 'admin', created_at: new Date().toISOString() },
  { id: '4', name: 'Live Trading', description: 'Live trading sessions', type: 'video', created_by: 'admin', is_live: true, created_at: new Date().toISOString() },
]

const mockMessages: CommunityMessage[] = [
  { id: '1', channel_id: '1', user_id: '1', user_name: 'John Doe', content: 'Anyone watching the AAPL earnings today?', created_at: new Date().toISOString() },
  { id: '2', channel_id: '1', user_id: '2', user_name: 'Jane Smith', content: 'Yes! Expecting strong iPhone sales numbers.', created_at: new Date().toISOString() },
  { id: '3', channel_id: '1', user_id: '3', user_name: 'Mike Johnson', content: 'The market sentiment seems bullish overall.', created_at: new Date().toISOString() },
]

export default function CommunityPage() {
  const [channels, setChannels] = useState<CommunityChannel[]>(mockChannels)
  const [selectedChannel, setSelectedChannel] = useState<CommunityChannel>(mockChannels[0])
  const [messages, setMessages] = useState<CommunityMessage[]>(mockMessages)
  const [newMessage, setNewMessage] = useState('')
  const [isStreaming, setIsStreaming] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = () => {
    if (!newMessage.trim()) return

    const message: CommunityMessage = {
      id: Date.now().toString(),
      channel_id: selectedChannel.id,
      user_id: 'current-user',
      user_name: 'You',
      content: newMessage,
      created_at: new Date().toISOString(),
    }

    setMessages((prev) => [...prev, message])
    setNewMessage('')
  }

  const textChannels = channels.filter((c) => c.type === 'text')
  const videoChannels = channels.filter((c) => c.type === 'video')

  return (
    <div className="flex h-[calc(100vh-4rem)] gap-4">
      <div className="w-64 border-r border-zinc-200 dark:border-zinc-800 flex flex-col">
        <div className="p-4 border-b border-zinc-200 dark:border-zinc-800">
          <h2 className="font-semibold flex items-center gap-2">
            <Users className="h-5 w-5" />
            Community
          </h2>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-2">
            <p className="px-2 py-1 text-xs font-medium text-zinc-400 uppercase">Text Channels</p>
            {textChannels.map((channel) => (
              <button
                key={channel.id}
                onClick={() => setSelectedChannel(channel)}
                className={cn(
                  'w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-sm transition-colors',
                  selectedChannel.id === channel.id
                    ? 'bg-zinc-200 dark:bg-zinc-800'
                    : 'hover:bg-zinc-100 dark:hover:bg-zinc-800/50'
                )}
              >
                <Hash className="h-4 w-4 text-zinc-400" />
                {channel.name}
              </button>
            ))}
          </div>

          <div className="p-2 mt-2">
            <p className="px-2 py-1 text-xs font-medium text-zinc-400 uppercase">Live Streams</p>
            {videoChannels.map((channel) => (
              <button
                key={channel.id}
                onClick={() => setSelectedChannel(channel)}
                className={cn(
                  'w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-sm transition-colors',
                  selectedChannel.id === channel.id
                    ? 'bg-zinc-200 dark:bg-zinc-800'
                    : 'hover:bg-zinc-100 dark:hover:bg-zinc-800/50'
                )}
              >
                <Video className="h-4 w-4 text-zinc-400" />
                {channel.name}
                {channel.is_live && (
                  <span className="ml-auto px-1.5 py-0.5 text-xs bg-red-500 text-white rounded-full">
                    LIVE
                  </span>
                )}
              </button>
            ))}
          </div>
        </ScrollArea>

        <div className="p-4 border-t border-zinc-200 dark:border-zinc-800">
          <Button variant="outline" className="w-full justify-start gap-2">
            <Plus className="h-4 w-4" />
            Create Channel
          </Button>
        </div>
      </div>

      <div className="flex-1 flex flex-col min-w-0">
        <div className="h-12 px-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center gap-2">
          {selectedChannel.type === 'text' ? (
            <Hash className="h-5 w-5 text-zinc-400" />
          ) : (
            <Video className="h-5 w-5 text-zinc-400" />
          )}
          <span className="font-medium">{selectedChannel.name}</span>
          <span className="text-sm text-zinc-500 ml-2">{selectedChannel.description}</span>
        </div>

        {selectedChannel.type === 'video' ? (
          <div className="flex-1 flex flex-col">
            <div className="flex-1 bg-zinc-900 relative">
              {selectedChannel.is_live ? (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <Video className="h-16 w-16 text-zinc-600 mx-auto mb-4" />
                    <p className="text-zinc-400">Live stream would appear here</p>
                    <p className="text-sm text-zinc-500 mt-2">Video streaming requires WebRTC integration</p>
                  </div>
                </div>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <Video className="h-16 w-16 text-zinc-600 mx-auto mb-4" />
                    <p className="text-zinc-400">Stream is offline</p>
                  </div>
                </div>
              )}
            </div>

            <div className="h-20 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-3 flex items-center gap-3">
              <Button
                variant={isMuted ? 'destructive' : 'outline'}
                size="icon"
                onClick={() => setIsMuted(!isMuted)}
              >
                {isMuted ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
              </Button>
              <Button variant="destructive" disabled={!selectedChannel.is_live}>
                Go Live
              </Button>
              <span className="text-sm text-zinc-500 ml-auto">
                {selectedChannel.is_live ? '🔴 Live' : 'Stream offline'}
              </span>
            </div>
          </div>
        ) : (
          <>
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {messages
                  .filter((m) => m.channel_id === selectedChannel.id)
                  .map((message) => (
                    <div key={message.id} className="flex gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback>
                          {message.user_name[0].toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-baseline gap-2">
                          <span className="font-medium text-sm">{message.user_name}</span>
                          <span className="text-xs text-zinc-400">
                            {formatTime(message.created_at)}
                          </span>
                        </div>
                        <p className="text-sm mt-1">{message.content}</p>
                      </div>
                    </div>
                  ))}
                <div ref={messagesEndRef} />
              </div>
            </ScrollArea>

            <div className="p-4 border-t border-zinc-200 dark:border-zinc-800">
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  sendMessage()
                }}
                className="flex gap-2"
              >
                <Input
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder={`Message #${selectedChannel.name}`}
                  className="flex-1"
                />
                <Button type="submit" disabled={!newMessage.trim()}>
                  <Send className="h-4 w-4" />
                </Button>
              </form>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
