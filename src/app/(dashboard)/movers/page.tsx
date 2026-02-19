'use client'

import { MarketMovers, StockSearch } from '@/components/stocks'
import { useState } from 'react'

export default function MoversPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Market Movers</h1>
        <div className="w-64">
          <StockSearch />
        </div>
      </div>

      <MarketMovers />
    </div>
  )
}
