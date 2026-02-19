'use client'

import { useState, useEffect, useCallback } from 'react'
import { Sparkles, Lightbulb, TrendingUp, BarChart3, HelpCircle } from 'lucide-react'
import { cn } from '@/lib/utils'
import { promptTemplates } from '@/config'
import type { Message } from '@/types'

const starterPrompts = [
  {
    icon: TrendingUp,
    title: 'Analyze AAPL stock',
    prompt: 'Provide a comprehensive analysis of Apple (AAPL) stock including recent performance, key metrics, and market sentiment.',
  },
  {
    icon: BarChart3,
    title: 'Compare tech stocks',
    prompt: 'Compare the major tech stocks: AAPL, MSFT, GOOGL, and AMZN. Which ones are performing best this quarter?',
  },
  {
    icon: Lightbulb,
    title: 'Explain P/E ratio',
    prompt: 'Explain the P/E ratio in simple terms. Why is it important for investors?',
  },
  {
    icon: HelpCircle,
    title: 'What moves markets?',
    prompt: 'What are the main factors that cause stock market movements? How can investors stay informed?',
  },
]

interface ChatWelcomeProps {
  onPromptSelect: (prompt: string) => void
}

export function ChatWelcome({ onPromptSelect }: ChatWelcomeProps) {
  return (
    <div className="flex flex-col items-center justify-center h-full p-8">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600">
          <Sparkles className="h-8 w-8 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold">FinanceAI</h1>
          <p className="text-zinc-500 text-sm">Your intelligent financial assistant</p>
        </div>
      </div>

      <div className="w-full max-w-2xl">
        <p className="text-center text-zinc-600 dark:text-zinc-400 mb-6">
          Try one of these prompts to get started
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {starterPrompts.map((item, i) => (
            <button
              key={i}
              onClick={() => onPromptSelect(item.prompt)}
              className={cn(
                'flex items-start gap-3 p-4 rounded-xl text-left transition-all',
                'bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800',
                'hover:border-blue-300 dark:hover:border-blue-700 hover:shadow-sm',
                'group'
              )}
            >
              <item.icon className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-zinc-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400">
                  {item.title}
                </p>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1 line-clamp-2">
                  {item.prompt}
                </p>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-8">
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-3">Quick templates:</p>
          <div className="flex flex-wrap gap-2">
            {promptTemplates.slice(0, 4).map((template) => (
              <button
                key={template.id}
                onClick={() => onPromptSelect(template.prompt.replace('{symbol}', 'AAPL').replace('{symbols}', 'AAPL, MSFT, GOOGL').replace('{term}', 'market cap'))}
                className="px-3 py-1.5 text-sm rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
              >
                {template.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
