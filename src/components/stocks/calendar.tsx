'use client'

import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight, DollarSign, Calendar as CalendarIcon, BarChart3, AlertCircle } from 'lucide-react'
import { Button, Card, ScrollArea } from '@/components/ui'
import { cn, formatDate } from '@/lib/utils'
import type { CalendarEvent } from '@/types'

interface FinanceCalendarProps {
  events?: CalendarEvent[]
  onDateSelect?: (date: Date) => void
}

const eventTypeConfig = {
  earnings: {
    icon: DollarSign,
    color: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    label: 'Earnings',
  },
  dividend: {
    icon: DollarSign,
    color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    label: 'Dividend',
  },
  ipo: {
    icon: BarChart3,
    color: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
    label: 'IPO',
  },
  economic: {
    icon: AlertCircle,
    color: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
    label: 'Economic',
  },
  split: {
    icon: BarChart3,
    color: 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-400',
    label: 'Split',
  },
}

export function FinanceCalendar({ events = [], onDateSelect }: FinanceCalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()
  
  const firstDay = new Date(year, month, 1)
  const lastDay = new Date(year, month + 1, 0)
  const daysInMonth = lastDay.getDate()
  const startDay = firstDay.getDay()

  const prevMonth = () => setCurrentDate(new Date(year, month - 1))
  const nextMonth = () => setCurrentDate(new Date(year, month + 1))
  const goToToday = () => {
    setCurrentDate(new Date())
    setSelectedDate(new Date())
  }

  const getEventsForDate = (day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    return events.filter((e) => e.date === dateStr || e.date.startsWith(dateStr))
  }

  const handleDateClick = (day: number) => {
    const date = new Date(year, month, day)
    setSelectedDate(date)
    onDateSelect?.(date)
  }

  const isToday = (day: number) => {
    const today = new Date()
    return today.getDate() === day && today.getMonth() === month && today.getFullYear() === year
  }

  const isSelected = (day: number) => {
    return selectedDate?.getDate() === day && selectedDate?.getMonth() === month && selectedDate?.getFullYear() === year
  }

  const monthName = currentDate.toLocaleString('default', { month: 'long' })
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Financial Calendar</h2>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={goToToday}>
            Today
          </Button>
          <Button variant="ghost" size="icon" onClick={prevMonth}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="min-w-[120px] text-center font-medium">
            {monthName} {year}
          </span>
          <Button variant="ghost" size="icon" onClick={nextMonth}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <Card className="p-4">
        <div className="grid grid-cols-7 gap-1 mb-2">
          {dayNames.map((day) => (
            <div key={day} className="text-center text-sm font-medium text-zinc-500 py-2">
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: startDay }).map((_, i) => (
            <div key={`empty-${i}`} className="h-20" />
          ))}
          
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1
            const dayEvents = getEventsForDate(day)
            const hasEvents = dayEvents.length > 0

            return (
              <button
                key={day}
                onClick={() => handleDateClick(day)}
                className={cn(
                  'h-20 p-1 rounded-lg text-left transition-colors',
                  'hover:bg-zinc-100 dark:hover:bg-zinc-800',
                  isToday(day) && 'ring-2 ring-blue-500',
                  isSelected(day) && 'bg-blue-50 dark:bg-blue-900/20'
                )}
              >
                <span
                  className={cn(
                    'inline-flex items-center justify-center w-6 h-6 text-sm rounded-full',
                    isToday(day) && 'bg-blue-500 text-white font-medium'
                  )}
                >
                  {day}
                </span>
                {hasEvents && (
                  <div className="mt-1 space-y-0.5 overflow-hidden">
                    {dayEvents.slice(0, 2).map((event, j) => {
                      const config = eventTypeConfig[event.type]
                      return (
                        <div
                          key={j}
                          className={cn('text-xs px-1 py-0.5 rounded truncate', config.color)}
                        >
                          {event.symbols?.[0] || event.title}
                        </div>
                      )
                    })}
                    {dayEvents.length > 2 && (
                      <div className="text-xs text-zinc-400 px-1">
                        +{dayEvents.length - 2} more
                      </div>
                    )}
                  </div>
                )}
              </button>
            )
          })}
        </div>
      </Card>

      {selectedDate && (
        <Card className="p-4">
          <h3 className="font-medium mb-3">
            Events for {formatDate(selectedDate)}
          </h3>
          <div className="space-y-2">
            {getEventsForDate(selectedDate.getDate()).length === 0 ? (
              <p className="text-sm text-zinc-500">No events scheduled</p>
            ) : (
              getEventsForDate(selectedDate.getDate()).map((event) => {
                const config = eventTypeConfig[event.type]
                return (
                  <div
                    key={event.id}
                    className="flex items-start gap-3 p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-lg"
                  >
                    <div className={cn('p-2 rounded-lg', config.color)}>
                      <config.icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-medium">{event.title}</p>
                      {event.description && (
                        <p className="text-sm text-zinc-500 mt-1">{event.description}</p>
                      )}
                      {event.symbols && (
                        <div className="flex gap-1 mt-2">
                          {event.symbols.map((symbol) => (
                            <span
                              key={symbol}
                              className="text-xs px-2 py-0.5 bg-zinc-200 dark:bg-zinc-700 rounded"
                            >
                              {symbol}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )
              })
            )}
          </div>
        </Card>
      )}

      <Card className="p-4">
        <h3 className="font-medium mb-3">Event Types</h3>
        <div className="flex flex-wrap gap-2">
          {Object.entries(eventTypeConfig).map(([key, config]) => (
            <div key={key} className={cn('flex items-center gap-2 px-3 py-1.5 rounded-full text-sm', config.color)}>
              <config.icon className="h-3 w-3" />
              {config.label}
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
