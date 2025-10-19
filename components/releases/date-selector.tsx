"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface DateSelectorProps {
  selectedDate: Date
  onDateChange: (date: Date) => void
}

export function DateSelector({ selectedDate, onDateChange }: DateSelectorProps) {
  const days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(selectedDate)
    date.setDate(date.getDate() - 3 + i)
    return date
  })

  const handlePrevWeek = () => {
    const newDate = new Date(selectedDate)
    newDate.setDate(newDate.getDate() - 7)
    onDateChange(newDate)
  }

  const handleNextWeek = () => {
    const newDate = new Date(selectedDate)
    newDate.setDate(newDate.getDate() + 7)
    onDateChange(newDate)
  }

  const formatDay = (date: Date) => {
    return date.toLocaleDateString("en-US", { weekday: "short" }).slice(0, 3)
  }

  const formatDate = (date: Date) => {
    return date.getDate()
  }

  const isToday = (date: Date) => {
    const today = new Date()
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    )
  }

  const isSelected = (date: Date) => {
    return (
      date.getDate() === selectedDate.getDate() &&
      date.getMonth() === selectedDate.getMonth() &&
      date.getFullYear() === selectedDate.getFullYear()
    )
  }

  return (
    <div className="flex items-center justify-between gap-2 px-4 py-4 overflow-x-auto">
      <Button variant="ghost" size="icon" onClick={handlePrevWeek} className="h-10 w-10 flex-shrink-0">
        <ChevronLeft className="h-4 w-4" />
      </Button>

      <div className="flex gap-2 flex-1 overflow-x-auto pb-2">
        {days.map((date, index) => (
          <button
            key={index}
            onClick={() => onDateChange(date)}
            className={cn(
              "flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-lg min-w-16 transition-all",
              isSelected(date)
                ? "bg-primary text-primary-foreground"
                : "border border-border text-muted-foreground hover:text-foreground",
            )}
          >
            <span className="text-xs font-medium">{formatDay(date)}</span>
            <span className="text-sm font-semibold">{formatDate(date)}</span>
          </button>
        ))}
      </div>

      <Button variant="ghost" size="icon" onClick={handleNextWeek} className="h-10 w-10 flex-shrink-0">
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  )
}
