"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Play } from "lucide-react"
import type { OtakuDesuEpisode } from "@/lib/otakudesu-api"

interface EpisodeListProps {
  episodes: OtakuDesuEpisode[]
  animeSlug: string
}

export function EpisodeList({ episodes, animeSlug }: EpisodeListProps) {
  if (episodes.length === 0) {
    return (
      <div className="bg-card border border-border rounded-lg p-8 text-center">
        <p className="text-muted-foreground">No episodes available yet.</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold mb-6">Episodes</h2>
      <div className="space-y-3">
        {episodes.map((episode) => (
          <Link key={episode.id || episode.number} href={`/watch/${animeSlug}/${episode.number}`}>
            <div className="group bg-card border border-border rounded-lg p-4 hover:border-primary/50 hover:bg-card/80 transition-all cursor-pointer">
              <div className="flex items-start gap-4">
                {/* Episode Number */}
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                  <span className="font-bold text-primary">EP</span>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="font-semibold group-hover:text-primary transition-colors">
                        Episode {episode.number}: {episode.title || "No Title"}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                        {episode.aired ? `Aired: ${episode.aired}` : "Air date unknown"}
                      </p>
                    </div>
                    <Button
                      size="icon"
                      className="flex-shrink-0 rounded-full bg-primary hover:bg-primary/90 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Play className="h-4 w-4" />
                    </Button>
                  </div>

                  {/* Meta */}
                  <div className="flex gap-4 mt-3 text-xs text-muted-foreground">
                    {episode.filler && (
                      <span className="px-2 py-1 bg-yellow-500/20 text-yellow-400 rounded">Filler</span>
                    )}
                    {episode.recap && <span className="px-2 py-1 bg-blue-500/20 text-blue-400 rounded">Recap</span>}
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
