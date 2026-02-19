'use client'

import { useState, useEffect, useCallback } from 'react'
import { Search, Star, TrendingUp, TrendingDown, RefreshCw } from 'lucide-react'
import { Button, Input, Card, Tabs, TabsList, TabsTrigger, TabsContent, ScrollArea } from '@/components/ui'
import { StockCard, StockListItem, MoversCard } from './stock-card'
import { cn, formatCurrency, formatPercent, formatNumber } from '@/lib/utils'
import { useWatchlistStore } from '@/lib/stores'
import { searchSymbol, getStockQuote, getTopMovers } from '@/lib/api/stocks'
import type { StockData, StockMover } from '@/types'

interface StockSearchProps {
  onSelect?: (symbol: string) => void
}

export function StockSearch({ onSelect }: StockSearchProps) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Array<{ symbol: string; name: string }>>([])
  const [isSearching, setIsSearching] = useState(false)

  useEffect(() => {
    const search = async () => {
      if (query.length < 2) {
        setResults([])
        return
      }

      setIsSearching(true)
      const data = await searchSymbol(query)
      setResults(data.slice(0, 10))
      setIsSearching(false)
    }

    const timeout = setTimeout(search, 300)
    return () => clearTimeout(timeout)
  }, [query])

  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
      <Input
        placeholder="Search stocks..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="pl-10"
      />

      {results.length > 0 && (
        <Card className="absolute top-full left-0 right-0 mt-2 z-50 max-h-64 overflow-auto">
          {results.map((result) => (
            <button
              key={result.symbol}
              className="w-full flex items-center justify-between p-3 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-left"
              onClick={() => {
                onSelect?.(result.symbol)
                setQuery('')
                setResults([])
              }}
            >
              <div>
                <p className="font-medium">{result.symbol}</p>
                <p className="text-sm text-zinc-500">{result.name}</p>
              </div>
              <Star className="h-4 w-4 text-zinc-400" />
            </button>
          ))}
        </Card>
      )}
    </div>
  )
}

interface WatchlistProps {
  symbols?: string[]
}

export function Watchlist({ symbols }: WatchlistProps) {
  const { items, addSymbol, removeSymbol, setItems } = useWatchlistStore()
  const [stocks, setStocks] = useState<StockData[]>([])
  const [isLoading, setIsLoading] = useState(false)

  const watchlistSymbols = symbols || items

  const refreshWatchlist = useCallback(async () => {
    if (watchlistSymbols.length === 0) return

    setIsLoading(true)
    const stockData = await Promise.all(
      watchlistSymbols.map((symbol) => getStockQuote(symbol))
    )
    setStocks(stockData.filter((s): s is StockData => s !== null))
    setIsLoading(false)
  }, [watchlistSymbols])

  useEffect(() => {
    refreshWatchlist()
  }, [watchlistSymbols.join(',')])

  if (watchlistSymbols.length === 0) {
    return (
      <Card className="p-8 text-center">
        <Star className="h-12 w-12 text-zinc-300 dark:text-zinc-600 mx-auto mb-4" />
        <h3 className="font-medium mb-2">No stocks in watchlist</h3>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Search for stocks and add them to your watchlist
        </p>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Your Watchlist</h2>
        <Button
          variant="ghost"
          size="sm"
          onClick={refreshWatchlist}
          disabled={isLoading}
        >
          <RefreshCw className={cn('h-4 w-4 mr-2', isLoading && 'animate-spin')} />
          Refresh
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {stocks.map((stock) => (
          <StockCard
            key={stock.symbol}
            stock={stock}
            isWatched
            onRemoveFromWatchlist={() => removeSymbol(stock.symbol)}
          />
        ))}
      </div>
    </div>
  )
}

export function MarketMovers() {
  const [movers, setMovers] = useState<{ gainers: StockMover[]; losers: StockMover[] }>({
    gainers: [],
    losers: [],
  })
  const [isLoading, setIsLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('gainers')

  useEffect(() => {
    const fetchMovers = async () => {
      const data = await getTopMovers()
      setMovers(data)
      setIsLoading(false)
    }
    fetchMovers()
  }, [])

  if (isLoading) {
    return (
      <Card className="p-8 text-center">
        <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-4 text-zinc-400" />
        <p className="text-zinc-500">Loading market data...</p>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Market Movers</h2>
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="gainers">
              <TrendingUp className="h-4 w-4 mr-2" />
              Gainers
            </TabsTrigger>
            <TabsTrigger value="losers">
              <TrendingDown className="h-4 w-4 mr-2" />
              Losers
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {(activeTab === 'gainers' ? movers.gainers : movers.losers).map((stock) => (
          <StockCard key={stock.symbol} stock={stock} />
        ))}
      </div>
    </div>
  )
}

interface StockDetailProps {
  symbol: string
}

export function StockDetail({ symbol }: StockDetailProps) {
  const [stock, setStock] = useState<StockData | null>(null)
  const [overview, setOverview] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true)
      const quoteData = await getStockQuote(symbol)
      setStock(quoteData)
      setIsLoading(false)
    }
    fetchData()
  }, [symbol])

  if (isLoading) {
    return (
      <Card className="p-8 text-center">
        <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-4 text-zinc-400" />
        <p className="text-zinc-500">Loading stock data...</p>
      </Card>
    )
  }

  if (!stock) {
    return (
      <Card className="p-8 text-center">
        <p className="text-zinc-500">Stock not found</p>
      </Card>
    )
  }

  const isPositive = stock.changePercent >= 0

  return (
    <Card className="p-6">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold">{stock.symbol}</h2>
          <p className="text-zinc-500">{overview?.name || stock.name}</p>
        </div>
        <div className="text-right">
          <p className="text-3xl font-bold">{formatCurrency(stock.price)}</p>
          <div
            className={cn(
              'flex items-center justify-end gap-1 text-lg font-medium',
              isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
            )}
          >
            {isPositive ? <TrendingUp className="h-5 w-5" /> : <TrendingDown className="h-5 w-5" />}
            <span>{formatCurrency(Math.abs(stock.change))}</span>
            <span>({formatPercent(stock.changePercent)})</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-lg">
          <p className="text-sm text-zinc-500 dark:text-zinc-400">Open</p>
          <p className="font-medium">{formatCurrency(stock.open)}</p>
        </div>
        <div className="p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-lg">
          <p className="text-sm text-zinc-500 dark:text-zinc-400">High</p>
          <p className="font-medium">{formatCurrency(stock.high)}</p>
        </div>
        <div className="p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-lg">
          <p className="text-sm text-zinc-500 dark:text-zinc-400">Low</p>
          <p className="font-medium">{formatCurrency(stock.low)}</p>
        </div>
        <div className="p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-lg">
          <p className="text-sm text-zinc-500 dark:text-zinc-400">Volume</p>
          <p className="font-medium">{formatNumber(stock.volume)}</p>
        </div>
        <div className="p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-lg">
          <p className="text-sm text-zinc-500 dark:text-zinc-400">Prev Close</p>
          <p className="font-medium">{formatCurrency(stock.previousClose)}</p>
        </div>
        {overview?.marketCap && (
          <div className="p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-lg">
            <p className="text-sm text-zinc-500 dark:text-zinc-400">Market Cap</p>
            <p className="font-medium">{formatNumber(overview.marketCap)}</p>
          </div>
        )}
        {overview?.peRatio && (
          <div className="p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-lg">
            <p className="text-sm text-zinc-500 dark:text-zinc-400">P/E Ratio</p>
            <p className="font-medium">{overview.peRatio.toFixed(2)}</p>
          </div>
        )}
        {overview?.dividendYield !== undefined && (
          <div className="p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-lg">
            <p className="text-sm text-zinc-500 dark:text-zinc-400">Div Yield</p>
            <p className="font-medium">{overview.dividendYield.toFixed(2)}%</p>
          </div>
        )}
      </div>
    </Card>
  )
}
