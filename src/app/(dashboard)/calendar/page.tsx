'use client'

import { FinanceCalendar } from '@/components/stocks'
import { useState, useEffect } from 'react'
import type { CalendarEvent } from '@/types'
import { getEarningsCalendar, getIPOCalendar } from '@/lib/api/stocks'

const mockEvents: CalendarEvent[] = [
  {
    id: '1',
    title: 'AAPL Earnings',
    date: '2026-02-20',
    type: 'earnings',
    symbols: ['AAPL'],
    importance: 'high',
    description: 'Q1 2026 Earnings Report',
  },
  {
    id: '2',
    title: 'MSFT Earnings',
    date: '2026-02-22',
    type: 'earnings',
    symbols: ['MSFT'],
    importance: 'high',
    description: 'Q2 2026 Earnings Report',
  },
  {
    id: '3',
    title: 'FOMC Meeting',
    date: '2026-02-25',
    type: 'economic',
    importance: 'high',
    description: 'Federal Reserve interest rate decision',
  },
  {
    id: '4',
    title: 'NVDA Dividend',
    date: '2026-02-28',
    type: 'dividend',
    symbols: ['NVDA'],
    importance: 'medium',
    description: 'Quarterly dividend payment',
  },
]

export default function CalendarPage() {
  const [events, setEvents] = useState<CalendarEvent[]>(mockEvents)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const [earnings, ipos] = await Promise.all([
          getEarningsCalendar(),
          getIPOCalendar(),
        ])
        
        const allEvents = [...mockEvents, ...earnings, ...ipos].slice(0, 20)
        setEvents(allEvents)
      } catch (error) {
        console.error('Failed to fetch calendar events:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchEvents()
  }, [])

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Financial Calendar</h1>
      <FinanceCalendar events={events} />
    </div>
  )
}
