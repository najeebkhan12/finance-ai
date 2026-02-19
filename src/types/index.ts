export interface User {
  id: string
  email: string
  full_name?: string
  avatar_url?: string
  subscription_tier: 'free' | 'pro' | 'enterprise'
  subscription_status?: 'active' | 'canceled' | 'past_due'
  stripe_customer_id?: string
  created_at: string
  updated_at: string
}

export interface Chat {
  id: string
  user_id: string
  title: string
  mode: 'finance' | 'search'
  created_at: string
  updated_at: string
}

export interface Message {
  id: string
  chat_id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  sources?: Source[]
  created_at: string
}

export interface Source {
  title: string
  url: string
  snippet?: string
}

export interface WatchlistItem {
  id: string
  user_id: string
  symbol: string
  notes?: string
  created_at: string
}

export interface StockData {
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
  open: number
  high: number
  low: number
  volume: number
  previousClose: number
  timestamp: string
}

export interface StockMover {
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
  volume: number
  type: 'gainer' | 'loser'
}

export interface CalendarEvent {
  id: string
  title: string
  description?: string
  date: string
  time?: string
  type: 'earnings' | 'dividend' | 'ipo' | 'economic' | 'split'
  symbols?: string[]
  importance: 'high' | 'medium' | 'low'
}

export interface CommunityChannel {
  id: string
  name: string
  description?: string
  type: 'text' | 'video'
  created_by: string
  is_live?: boolean
  created_at: string
}

export interface CommunityMessage {
  id: string
  channel_id: string
  user_id: string
  user_name: string
  user_avatar?: string
  content: string
  created_at: string
}

export interface Document {
  id: string
  user_id: string
  filename: string
  file_type: string
  file_size: number
  content?: string
  embedding_status: 'pending' | 'completed' | 'failed'
  created_at: string
}

export interface PromptTemplate {
  id: string
  name: string
  description: string
  prompt: string
  category: string
  is_public: boolean
  created_by?: string
  created_at: string
}

export interface SubscriptionPlan {
  id: string
  name: string
  price: number
  interval: 'month' | 'year'
  features: string[]
  limits: {
    messagesPerDay: number
    documents: number
    watchlistItems: number
  }
}

export type Theme = 'light' | 'dark' | 'system'
