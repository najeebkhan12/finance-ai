import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User, Theme } from '@/types'

interface AuthState {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
  setUser: (user: User | null) => void
  setLoading: (loading: boolean) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isLoading: true,
      isAuthenticated: false,
      setUser: (user) => set({ user, isAuthenticated: !!user, isLoading: false }),
      setLoading: (isLoading) => set({ isLoading }),
      logout: () => set({ user: null, isAuthenticated: false }),
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ user: state.user }),
    }
  )
)

interface ChatState {
  currentChatId: string | null
  mode: 'finance' | 'search'
  isStreaming: boolean
  setChatId: (id: string | null) => void
  setMode: (mode: 'finance' | 'search') => void
  setStreaming: (streaming: boolean) => void
}

export const useChatStore = create<ChatState>()((set) => ({
  currentChatId: null,
  mode: 'finance',
  isStreaming: false,
  setChatId: (currentChatId) => set({ currentChatId }),
  setMode: (mode) => set({ mode }),
  setStreaming: (isStreaming) => set({ isStreaming }),
}))

interface UIState {
  theme: Theme
  sidebarOpen: boolean
  commandPaletteOpen: boolean
  setTheme: (theme: Theme) => void
  setSidebarOpen: (open: boolean) => void
  toggleSidebar: () => void
  setCommandPaletteOpen: (open: boolean) => void
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      theme: 'system',
      sidebarOpen: true,
      commandPaletteOpen: false,
      setTheme: (theme) => set({ theme }),
      setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),
      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
      setCommandPaletteOpen: (commandPaletteOpen) => set({ commandPaletteOpen }),
    }),
    {
      name: 'ui-storage',
    }
  )
)

interface WatchlistState {
  items: string[]
  addSymbol: (symbol: string) => void
  removeSymbol: (symbol: string) => void
  setItems: (items: string[]) => void
}

export const useWatchlistStore = create<WatchlistState>()(
  persist(
    (set) => ({
      items: [],
      addSymbol: (symbol) => set((state) => ({ items: [...state.items, symbol] })),
      removeSymbol: (symbol) => set((state) => ({ items: state.items.filter((s) => s !== symbol) })),
      setItems: (items) => set({ items }),
    }),
    {
      name: 'watchlist-storage',
    }
  )
)
