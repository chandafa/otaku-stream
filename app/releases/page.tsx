"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Settings } from "lucide-react"
import { MobileNav } from "@/components/layout/mobile-nav"
import { DateSelector } from "@/components/releases/date-selector"
import { ReleaseCard } from "@/components/releases/release-card"
import { ReleaseEmptyState } from "@/components/releases/empty-state"

const releaseSchedule = [
  {
    id: "1",
    title: "One Piece",
    image: "/one-piece-anime.jpg",
    episodes: 1080,
    releaseTime: "00:30",
    slug: "one-piece",
    dayOfWeek: 1, // Monday
  },
  {
    id: "2",
    title: "Jujutsu Kaisen Season 2",
    image: "/jujutsu-kaisen-anime.jpg",
    episodes: 12,
    releaseTime: "12:00",
    slug: "jujutsu-kaisen",
    dayOfWeek: 1, // Monday
  },
  {
    id: "3",
    title: "The Rising of The Shield Hero",
    image: "/shield-hero-anime.jpg",
    episodes: 20,
    releaseTime: "20:30",
    slug: "shield-hero",
    dayOfWeek: 1, // Monday
  },
  {
    id: "4",
    title: "Date a Live Season IV",
    image: "/date-a-live-anime.jpg",
    episodes: 12,
    releaseTime: "22:00",
    slug: "date-a-live",
    dayOfWeek: 1, // Monday
  },
  {
    id: "5",
    title: "Demon Slayer",
    image: "/demon-slayer-anime.jpg",
    episodes: 50,
    releaseTime: "19:00",
    slug: "demon-slayer",
    dayOfWeek: 0, // Sunday
  },
  {
    id: "6",
    title: "Attack on Titan",
    image: "/attack-on-titan-anime.jpg",
    episodes: 75,
    releaseTime: "18:00",
    slug: "attack-on-titan",
    dayOfWeek: 2, // Tuesday
  },
]

export default function ReleasesPage() {
  const [selectedDate, setSelectedDate] = useState(new Date())

  const releasesForDate = useMemo(() => {
    const dayOfWeek = selectedDate.getDay()
    return releaseSchedule
      .filter((release) => release.dayOfWeek === dayOfWeek)
      .sort((a, b) => {
        const timeA = Number.parseInt(a.releaseTime.replace(":", ""))
        const timeB = Number.parseInt(b.releaseTime.replace(":", ""))
        return timeA - timeB
      })
  }, [selectedDate])

  const currentTime = new Date().toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  })

  const isToday = selectedDate.toDateString() === new Date().toDateString()

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-0">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background border-b border-border">
        <div className="flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="icon" className="h-10 w-10">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <h1 className="text-xl font-bold">Release Calendar</h1>
          </div>
          <Button variant="ghost" size="icon" className="h-10 w-10">
            <Settings className="h-5 w-5" />
          </Button>
        </div>

        {/* Date Selector */}
        <DateSelector selectedDate={selectedDate} onDateChange={setSelectedDate} />
      </div>

      {/* Content */}
      <main className="mx-auto max-w-2xl px-4 py-6">
        {releasesForDate.length === 0 ? (
          <ReleaseEmptyState />
        ) : (
          <div>
            {/* Current time indicator */}
            {isToday && (
              <div className="flex items-center gap-3 mb-6 px-4">
                <div className="flex-1 h-px bg-primary" />
                <span className="text-sm font-semibold text-primary whitespace-nowrap">
                  Current Time - {currentTime}
                </span>
                <div className="flex-1 h-px bg-primary" />
              </div>
            )}

            {/* Release list */}
            <div className="space-y-2">
              {releasesForDate.map((release) => (
                <ReleaseCard
                  key={release.id}
                  id={release.id}
                  title={release.title}
                  image={release.image}
                  episodes={release.episodes}
                  releaseTime={release.releaseTime}
                  slug={release.slug}
                />
              ))}
            </div>
          </div>
        )}
      </main>

      <MobileNav />
    </div>
  )
}
