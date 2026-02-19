export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          full_name: string | null
          avatar_url: string | null
          subscription_tier: 'free' | 'pro' | 'enterprise'
          subscription_status: 'active' | 'canceled' | 'past_due' | null
          stripe_customer_id: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          avatar_url?: string | null
          subscription_tier?: 'free' | 'pro' | 'enterprise'
          subscription_status?: 'active' | 'canceled' | 'past_due' | null
          stripe_customer_id?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          avatar_url?: string | null
          subscription_tier?: 'free' | 'pro' | 'enterprise'
          subscription_status?: 'active' | 'canceled' | 'past_due' | null
          stripe_customer_id?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      chats: {
        Row: {
          id: string
          user_id: string
          title: string
          mode: 'finance' | 'search'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          title: string
          mode?: 'finance' | 'search'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          title?: string
          mode?: 'finance' | 'search'
          created_at?: string
          updated_at?: string
        }
      }
      messages: {
        Row: {
          id: string
          chat_id: string
          role: 'user' | 'assistant' | 'system'
          content: string
          sources: Json[] | null
          created_at: string
        }
        Insert: {
          id?: string
          chat_id: string
          role: 'user' | 'assistant' | 'system'
          content: string
          sources?: Json[] | null
          created_at?: string
        }
        Update: {
          id?: string
          chat_id?: string
          role?: 'user' | 'assistant' | 'system'
          content?: string
          sources?: Json[] | null
          created_at?: string
        }
      }
      watchlist: {
        Row: {
          id: string
          user_id: string
          symbol: string
          notes: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          symbol: string
          notes?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          symbol?: string
          notes?: string | null
          created_at?: string
        }
      }
      documents: {
        Row: {
          id: string
          user_id: string
          filename: string
          file_type: string
          file_size: number
          content: string | null
          embedding_status: 'pending' | 'completed' | 'failed'
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          filename: string
          file_type: string
          file_size: number
          content?: string | null
          embedding_status?: 'pending' | 'completed' | 'failed'
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          filename?: string
          file_type?: string
          file_size?: number
          content?: string | null
          embedding_status?: 'pending' | 'completed' | 'failed'
          created_at?: string
        }
      }
      community_channels: {
        Row: {
          id: string
          name: string
          description: string | null
          type: 'text' | 'video'
          created_by: string
          is_live: boolean
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          description?: string | null
          type?: 'text' | 'video'
          created_by: string
          is_live?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          description?: string | null
          type?: 'text' | 'video'
          created_by?: string
          is_live?: boolean
          created_at?: string
        }
      }
      community_messages: {
        Row: {
          id: string
          channel_id: string
          user_id: string
          user_name: string
          user_avatar: string | null
          content: string
          created_at: string
        }
        Insert: {
          id?: string
          channel_id: string
          user_id: string
          user_name: string
          user_avatar?: string | null
          content: string
          created_at?: string
        }
        Update: {
          id?: string
          channel_id?: string
          user_id?: string
          user_name?: string
          user_avatar?: string | null
          content?: string
          created_at?: string
        }
      }
      prompt_templates: {
        Row: {
          id: string
          name: string
          description: string
          prompt: string
          category: string
          is_public: boolean
          created_by: string | null
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          description: string
          prompt: string
          category: string
          is_public?: boolean
          created_by?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          description?: string
          prompt?: string
          category?: string
          is_public?: boolean
          created_by?: string | null
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}
