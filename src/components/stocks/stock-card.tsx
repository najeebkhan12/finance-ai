'use client'

import { TrendingUp, TrendingDown, Minus, Star, Plus, X } from 'lucide-react'
import { cn, formatCurrency, formatPercent, formatNumber } from '@/lib/utils'
import { Button, Card } from '@/components/ui'
import type { StockData, StockMover } from '@/types'

interface StockCardProps {
  stock: StockData | StockMover
  onAddToWatchlist?: () => void
  onRemoveFromWatchlist?: () => void
  isWatched?: boolean
  onClick?: () => void
}

export function StockCard({ stock, onAddToWatchlist, onRemoveFromWatchlist, isWatched, onClick }: StockCardProps) {
  const isPositive = stock.changePercent >= 0
  const isNeutral = stock.changePercent === 0

  return (
    <Card
      className={cn(
        'p-4 transition-all',
        onClick && 'cursor-pointer hover:border-blue-300 dark:hover:border-blue-700'
      )}
      onClick={onClick}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-lg">{stock.symbol}</h3>
            {'name' in stock && stock.name !== stock.symbol && (
              <span className="text-sm text-zinc-500 dark:text-zinc-400 truncate">
                {stock.name}
              </span>
            )}
          </div>
          
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold">{formatCurrency(stock.price)}</span>
            <div
              className={cn(
                'flex items-center gap-1 text-sm font-medium',
                isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400',
                isNeutral && 'text-zinc-500'
              )}
            >
              {isNeutral ? (
                <Minus className="h-4 w-4" />
              ) : isPositive ? (
                <TrendingUp className="h-4 w-4" />
              ) : (
                <TrendingDown className="h-4 w-4" />
              )}
              <span>{formatCurrency(Math.abs(stock.change))}</span>
              <span>({formatPercent(stock.changePercent)})</span>
            </div>
          </div>

          {'volume' in stock && (
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              Vol: {formatNumber(stock.volume)}
            </p>
          )}
        </div>

        {(onAddToWatchlist || onRemoveFromWatchlist) && (
          <Button
            variant="ghost"
            size="icon"
            onClick={(e) => {
              e.stopPropagation()
              isWatched ? onRemoveFromWatchlist?.() : onAddToWatchlist?.()
            }}
          >
            {isWatched ? (
              <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
            ) : (
              <Star className="h-5 w-5 text-zinc-400" />
            )}
          </Button>
        )}
      </div>
    </Card>
  )
}

interface StockListItemProps extends StockCardProps {}

export function StockListItem({ stock, onAddToWatchlist, onRemoveFromWatchlist, isWatched, onClick }: StockListItemProps) {
  const isPositive = stock.changePercent >= 0

  return (
    <div
      className={cn(
        'flex items-center justify-between p-3 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors',
        onClick && 'cursor-pointer'
      )}
      onClick={onClick}
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center font-semibold text-sm">
          {stock.symbol.slice(0, 2)}
        </div>
        <div>
          <p className="font-medium">{stock.symbol}</p>
          {'name' in stock && stock.name !== stock.symbol && (
            <p className="text-sm text-zinc-500 dark:text-zinc-400">{stock.name}</p>
          )}
        </div>
      </div>

      <div className="text-right">
        <p className="font-medium">{formatCurrency(stock.price)}</p>
        <p
          className={cn(
            'text-sm font-medium',
            isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
          )}
        >
          {formatPercent(stock.changePercent)}
        </p>
      </div>

      {(onAddToWatchlist || onRemoveFromWatchlist) && (
        <Button
          variant="ghost"
          size="icon"
          onClick={(e) => {
            e.stopPropagation()
            isWatched ? onRemoveFromWatchlist?.() : onAddToWatchlist?.()
          }}
        >
          {isWatched ? (
            <X className="h-4 w-4 text-zinc-400" />
          ) : (
            <Plus className="h-4 w-4 text-zinc-400" />
          )}
        </Button>
      )}
    </div>
  )
}

interface MoversCardProps {
  movers: StockMover[]
  type: 'gainers' | 'losers'
}

export function MoversCard({ movers, type }: MoversCardProps) {
  const isGainers = type === 'gainers'

  return (
    <Card className="p-4">
      <div className="flex items-center gap-2 mb-4">
        {isGainers ? (
          <TrendingUp className="h-5 w-5 text-green-500" />
        ) : (
          <TrendingDown className="h-5 w-5 text-red-500" />
        )}
        <h3 className="font-semibold">
          Top {isGainers ? 'Gainers' : 'Losers'}
        </h3>
      </div>

      <div className="space-y-2">
        {movers.slice(0, 5).map((stock, i) => (
          <div
            key={stock.symbol}
            className="flex items-center justify-between py-2 border-b border-zinc-100 dark:border-zinc-800 last:border-0"
          >
            <div className="flex items-center gap-2">
              <span className="text-xs text-zinc-400 w-4">{i + 1}.</span>
              <span className="font-medium">{stock.symbol}</span>
            </div>
            <div className="text-right">
              <p className="text-sm">{formatCurrency(stock.price)}</p>
              <p
                className={cn(
                  'text-xs font-medium',
                  isGainers ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                )}
              >
                {formatPercent(stock.changePercent)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
