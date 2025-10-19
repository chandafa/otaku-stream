"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Play, ChevronDown } from "lucide-react"
import type { OtakuDesuEpisode } from "@/lib/otakudesu-api"

interface WatchSidebarProps {
  animeSlug: string
  currentEpisode: number
  episodes?: OtakuDesuEpisode[]
  animeTitle?: string
  totalEpisodes?: number
}

export function WatchSidebar({
  animeSlug,
  currentEpisode,
  episodes = [],
  animeTitle = "Anime",
  totalEpisodes = 0,
}: WatchSidebarProps) {
  const [isExpanded, setIsExpanded] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")

  const filteredEpisodes = episodes.filter((ep) => {
    const epNum = String(ep.number)
    const title = (ep.title || "").toLowerCase()
    const query = searchQuery.toLowerCase()
    return epNum.includes(query) || title.includes(query)
  })

  return (
    <div className="space-y-4 sticky top-24">
      {/* Anime Info Card */}
      <div className="bg-card border border-border rounded-lg p-4">
        <h3 className="font-semibold mb-2 line-clamp-2">{animeTitle}</h3>
        <div className="space-y-2 text-sm text-muted-foreground">
          <p>
            <span className="text-foreground font-medium">{totalEpisodes}</span> Episodes
          </p>
        </div>
      </div>

      {/* Episodes List */}
      <div className="bg-card border border-border rounded-lg p-4">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full flex items-center justify-between mb-4 hover:text-primary transition-colors"
        >
          <h3 className="font-semibold">Episodes</h3>
          <ChevronDown className={`h-4 w-4 transition-transform ${isExpanded ? "rotate-180" : ""}`} />
        </button>

        {isExpanded && (
          <>
            <input
              type="text"
              placeholder="Search episodes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-3 py-2 mb-3 bg-muted border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />

            <div className="space-y-2 max-h-96 overflow-y-auto">
              {filteredEpisodes.length === 0 ? (
                <p className="text-xs text-muted-foreground text-center py-4">No episodes found</p>
              ) : (
                filteredEpisodes.map((episode) => (
                  <Link key={episode.id || episode.number} href={`/watch/${animeSlug}/${episode.number}`}>
                    <div
                      className={`p-3 rounded-lg transition-all cursor-pointer ${
                        currentEpisode === Number(episode.number)
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted hover:bg-muted/80"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {currentEpisode === Number(episode.number) && <Play className="h-3 w-3" />}
                        <span className="text-sm font-medium">EP {episode.number}</span>
                      </div>
                      <p className="text-xs opacity-75 line-clamp-1">{episode.title || "No Title"}</p>
                    </div>
                  </Link>
                ))
              )}
            </div>
          </>
        )}
      </div>

      {/* Share Button */}
      <Button variant="outline" className="w-full border-primary/50 hover:bg-primary/10 bg-transparent">
        Share Episode
      </Button>
    </div>
  )
}
