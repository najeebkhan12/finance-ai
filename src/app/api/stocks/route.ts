import { NextRequest, NextResponse } from 'next/server'
import { getStockQuote, getStockOverview, searchSymbol, getIntradayData, getDailyData } from '@/lib/api/stocks'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const action = searchParams.get('action')
  const symbol = searchParams.get('symbol')
  const keywords = searchParams.get('keywords')

  try {
    switch (action) {
      case 'quote':
        if (!symbol) {
          return NextResponse.json({ error: 'Symbol is required' }, { status: 400 })
        }
        const quote = await getStockQuote(symbol)
        return NextResponse.json(quote)

      case 'overview':
        if (!symbol) {
          return NextResponse.json({ error: 'Symbol is required' }, { status: 400 })
        }
        const overview = await getStockOverview(symbol)
        return NextResponse.json(overview)

      case 'intraday':
        if (!symbol) {
          return NextResponse.json({ error: 'Symbol is required' }, { status: 400 })
        }
        const interval = searchParams.get('interval') || '5min'
        const intraday = await getIntradayData(symbol, interval as any)
        return NextResponse.json(intraday)

      case 'daily':
        if (!symbol) {
          return NextResponse.json({ error: 'Symbol is required' }, { status: 400 })
        }
        const outputsize = searchParams.get('outputsize') || 'compact'
        const daily = await getDailyData(symbol, outputsize as any)
        return NextResponse.json(daily)

      case 'search':
        if (!keywords) {
          return NextResponse.json({ error: 'Keywords are required' }, { status: 400 })
        }
        const results = await searchSymbol(keywords)
        return NextResponse.json(results)

      default:
        return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
    }
  } catch (error) {
    console.error('Stocks API error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch stock data' },
      { status: 500 }
    )
  }
}
