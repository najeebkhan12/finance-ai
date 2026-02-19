'use client'

import { Watchlist, StockSearch } from '@/components/stocks'
import { Card } from '@/components/ui'
import { useState } from 'react'

export default function WatchlistPage() {
  const [searchSymbol, setSearchSymbol] = useState<string | null>(null)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Watchlist</h1>
        <div className="w-64">
          <StockSearch onSelect={(symbol) => setSearchSymbol(symbol)} />
        </div>
      </div>

      <Watchlist />
    </div>
  )
}
