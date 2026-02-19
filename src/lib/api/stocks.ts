import type { StockData, StockMover, CalendarEvent } from '@/types'

const ALPHA_VANTAGE_KEY = process.env.ALPHA_VANTAGE_API_KEY
const BASE_URL = 'https://www.alphavantage.co/query'

export async function getStockQuote(symbol: string): Promise<StockData | null> {
  try {
    const response = await fetch(
      `${BASE_URL}?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${ALPHA_VANTAGE_KEY}`
    )
    const data = await response.json()
    
    if (data['Error Message'] || data['Note']) {
      console.error('Alpha Vantage error:', data['Error Message'] || data['Note'])
      return null
    }

    const quote = data['Global Quote']
    if (!quote) return null

    return {
      symbol: quote['01. symbol'],
      name: quote['01. symbol'],
      price: parseFloat(quote['05. price']),
      change: parseFloat(quote['09. change']),
      changePercent: parseFloat(quote['10. change percent'].replace('%', '')),
      open: parseFloat(quote['02. open']),
      high: parseFloat(quote['03. high']),
      low: parseFloat(quote['04. low']),
      volume: parseInt(quote['06. volume']),
      previousClose: parseFloat(quote['08. previous close']),
      timestamp: quote['07. latest trading day'],
    }
  } catch (error) {
    console.error('Error fetching stock quote:', error)
    return null
  }
}

export async function getStockOverview(symbol: string) {
  try {
    const response = await fetch(
      `${BASE_URL}?function=OVERVIEW&symbol=${symbol}&apikey=${ALPHA_VANTAGE_KEY}`
    )
    const data = await response.json()
    
    if (data['Error Message'] || !data.Symbol) {
      return null
    }

    return {
      symbol: data.Symbol,
      name: data.Name,
      description: data.Description,
      sector: data.Sector,
      industry: data.Industry,
      marketCap: parseInt(data.MarketCapitalization),
      peRatio: parseFloat(data.PERatio),
      pegRatio: parseFloat(data.PEGRatio),
      dividendYield: parseFloat(data.DividendYield) * 100,
      eps: parseFloat(data.EPS),
      revenue: parseInt(data.RevenueTTM),
      profitMargin: parseFloat(data.ProfitMargin),
      week52High: parseFloat(data['52WeekHigh']),
      week52Low: parseFloat(data['52WeekLow']),
      beta: parseFloat(data.Beta),
      analystTargetPrice: parseFloat(data.AnalystTargetPrice),
    }
  } catch (error) {
    console.error('Error fetching stock overview:', error)
    return null
  }
}

export async function getIntradayData(symbol: string, interval: '1min' | '5min' | '15min' | '30min' | '60min' = '5min') {
  try {
    const response = await fetch(
      `${BASE_URL}?function=TIME_SERIES_INTRADAY&symbol=${symbol}&interval=${interval}&apikey=${ALPHA_VANTAGE_KEY}`
    )
    const data = await response.json()
    
    if (data['Error Message'] || data['Note']) {
      return null
    }

    const timeSeries = data[`Time Series (${interval})`]
    if (!timeSeries) return null

    return Object.entries(timeSeries).map(([timestamp, values]: [string, any]) => ({
      timestamp,
      open: parseFloat(values['1. open']),
      high: parseFloat(values['2. high']),
      low: parseFloat(values['3. low']),
      close: parseFloat(values['4. close']),
      volume: parseInt(values['5. volume']),
    })).reverse()
  } catch (error) {
    console.error('Error fetching intraday data:', error)
    return null
  }
}

export async function getDailyData(symbol: string, outputsize: 'compact' | 'full' = 'compact') {
  try {
    const response = await fetch(
      `${BASE_URL}?function=TIME_SERIES_DAILY&symbol=${symbol}&outputsize=${outputsize}&apikey=${ALPHA_VANTAGE_KEY}`
    )
    const data = await response.json()
    
    if (data['Error Message'] || data['Note']) {
      return null
    }

    const timeSeries = data['Time Series (Daily)']
    if (!timeSeries) return null

    return Object.entries(timeSeries).map(([date, values]: [string, any]) => ({
      date,
      open: parseFloat(values['1. open']),
      high: parseFloat(values['2. high']),
      low: parseFloat(values['3. low']),
      close: parseFloat(values['4. close']),
      volume: parseInt(values['5. volume']),
    })).reverse()
  } catch (error) {
    console.error('Error fetching daily data:', error)
    return null
  }
}

export async function getTopMovers(): Promise<{ gainers: StockMover[]; losers: StockMover[] }> {
  try {
    const response = await fetch(`${BASE_URL}?function=TOP_GAINERS_LOSERS&apikey=${ALPHA_VANTAGE_KEY}`)
    
    const data = await response.json()
    
    const gainers: StockMover[] = (data.top_gainers || []).slice(0, 10).map((item: any) => ({
      symbol: item.ticker,
      name: item.ticker,
      price: parseFloat(item.price),
      change: parseFloat(item.change_amount),
      changePercent: parseFloat(item.change_percentage.replace('%', '')),
      volume: parseInt(item.volume),
      type: 'gainer' as const,
    }))
    
    const losers: StockMover[] = (data.top_losers || []).slice(0, 10).map((item: any) => ({
      symbol: item.ticker,
      name: item.ticker,
      price: parseFloat(item.price),
      change: parseFloat(item.change_amount),
      changePercent: parseFloat(item.change_percentage.replace('%', '')),
      volume: parseInt(item.volume),
      type: 'loser' as const,
    }))

    return { gainers, losers }
  } catch (error) {
    console.error('Error fetching top movers:', error)
    return { gainers: [], losers: [] }
  }
}

export async function getCompanyNews(symbol: string, limit = 10) {
  try {
    const response = await fetch(
      `${BASE_URL}?function=NEWS_SENTIMENT&tickers=${symbol}&limit=${limit}&apikey=${ALPHA_VANTAGE_KEY}`
    )
    const data = await response.json()
    
    if (data['Error Message'] || !data.feed) {
      return []
    }

    return data.feed.map((item: any) => ({
      title: item.title,
      url: item.url,
      source: item.source,
      publishedAt: item.time_published,
      summary: item.summary,
      sentiment: item.overall_sentiment_label,
      bannerImage: item.banner_image,
    }))
  } catch (error) {
    console.error('Error fetching company news:', error)
    return []
  }
}

export async function searchSymbol(keywords: string) {
  try {
    const response = await fetch(
      `${BASE_URL}?function=SYMBOL_SEARCH&keywords=${keywords}&apikey=${ALPHA_VANTAGE_KEY}`
    )
    const data = await response.json()
    
    if (data['Error Message'] || !data.bestMatches) {
      return []
    }

    return data.bestMatches.map((item: any) => ({
      symbol: item['1. symbol'],
      name: item['2. name'],
      type: item['3. type'],
      region: item['4. region'],
      currency: item['8. currency'],
    }))
  } catch (error) {
    console.error('Error searching symbols:', error)
    return []
  }
}

export async function getEarningsCalendar(symbol?: string): Promise<CalendarEvent[]> {
  try {
    const url = symbol
      ? `${BASE_URL}?function=EARNINGS_CALENDAR&symbol=${symbol}&apikey=${ALPHA_VANTAGE_KEY}`
      : `${BASE_URL}?function=EARNINGS_CALENDAR&horizon=3month&apikey=${ALPHA_VANTAGE_KEY}`
    
    const response = await fetch(url)
    const data = await response.json()
    
    if (!data.earnings) {
      return []
    }

    return data.earnings.map((item: any) => ({
      id: `${item.symbol}-${item.fiscalDateEnding}`,
      title: `${item.symbol} Earnings`,
      date: item.reportDate || item.fiscalDateEnding,
      type: 'earnings' as const,
      symbols: [item.symbol],
      importance: 'high' as const,
      description: `Fiscal quarter ending ${item.fiscalDateEnding}`,
    }))
  } catch (error) {
    console.error('Error fetching earnings calendar:', error)
    return []
  }
}

export async function getIPOCalendar(): Promise<CalendarEvent[]> {
  try {
    const response = await fetch(
      `${BASE_URL}?function=IPO_CALENDAR&apikey=${ALPHA_VANTAGE_KEY}`
    )
    const data = await response.json()
    
    if (!data.ipos) {
      return []
    }

    return data.ipos.map((item: any) => ({
      id: `ipo-${item.symbol}`,
      title: `${item.name} IPO`,
      date: item.ipoDate,
      type: 'ipo' as const,
      symbols: [item.symbol],
      importance: 'medium' as const,
      description: `Price range: ${item.priceRangeLow} - ${item.priceRangeHigh}`,
    }))
  } catch (error) {
    console.error('Error fetching IPO calendar:', error)
    return []
  }
}
