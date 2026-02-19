import { NextRequest, NextResponse } from 'next/server'
import { getTopMovers, getEarningsCalendar, getIPOCalendar } from '@/lib/api/stocks'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const action = searchParams.get('action')

  try {
    switch (action) {
      case 'movers':
        const movers = await getTopMovers()
        return NextResponse.json(movers)

      case 'earnings':
        const symbol = searchParams.get('symbol')
        const earnings = await getEarningsCalendar(symbol || undefined)
        return NextResponse.json(earnings)

      case 'ipo':
        const ipos = await getIPOCalendar()
        return NextResponse.json(ipos)

      case 'calendar':
        const [earningsData, ipoData] = await Promise.all([
          getEarningsCalendar(),
          getIPOCalendar(),
        ])
        return NextResponse.json({
          earnings: earningsData,
          ipos: ipoData,
        })

      default:
        return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
    }
  } catch (error) {
    console.error('Market API error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch market data' },
      { status: 500 }
    )
  }
}
