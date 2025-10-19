"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"
import type { Episode } from "@/lib/anime-data"

interface EpisodeNavigationProps {
  animeId: string
  currentEpisode: number
  nextEpisode?: Episode
  prevEpisode?: Episode
  totalEpisodes: number
}

export function EpisodeNavigation({
  animeId,
  currentEpisode,
  nextEpisode,
  prevEpisode,
  totalEpisodes,
}: EpisodeNavigationProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Navigation</h2>

      {/* Episode Progress */}
      <div className="bg-card border border-border rounded-lg p-4">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm text-muted-foreground">Episode Progress</span>
          <span className="text-sm font-semibold">
            {currentEpisode} / {totalEpisodes}
          </span>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div
            className="bg-primary h-full rounded-full transition-all"
            style={{ width: `${(currentEpisode / totalEpisodes) * 100}%` }}
          />
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="grid grid-cols-2 gap-4">
        {prevEpisode ? (
          <Link href={`/watch/${animeId}/${prevEpisode.number}`}>
            <Button variant="outline" className="w-full border-primary/50 hover:bg-primary/10 bg-transparent gap-2">
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>
          </Link>
        ) : (
          <Button variant="outline" disabled className="w-full opacity-50 bg-transparent">
            <ChevronLeft className="h-4 w-4" />
            Previous
          </Button>
        )}

        {nextEpisode ? (
          <Link href={`/watch/${animeId}/${nextEpisode.number}`}>
            <Button
              className="w-full bg-primary hover:bg-primary/90 gap-2 shadow-lg"
              style={{ boxShadow: "0 0 20px rgba(168, 85, 247, 0.5), 0 0 40px rgba(168, 85, 247, 0.3)" }}
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          </Link>
        ) : (
          <Button disabled className="w-full opacity-50">
            Next
            <ChevronRight className="h-4 w-4" />
          </Button>
        )}
      </div>

      {/* Auto-play Next */}
      <div className="bg-card border border-border rounded-lg p-4">
        <label className="flex items-center gap-3 cursor-pointer">
          <input type="checkbox" defaultChecked className="w-4 h-4 rounded" />
          <span className="text-sm">Auto-play next episode</span>
        </label>
      </div>
    </div>
  )
}
