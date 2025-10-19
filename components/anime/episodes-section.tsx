"use client"

import { useState } from "react"
import Image from "next/image"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface Episode {
  number: number
  title: string
  image: string
}

interface EpisodesSectionProps {
  episodes: Episode[]
}

export function EpisodesSection({ episodes }: EpisodesSectionProps) {
  const [selectedSeason, setSelectedSeason] = useState("Season 2")

  return (
    <section className="py-12 border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold">Episodes</h2>
          <Select value={selectedSeason} onValueChange={setSelectedSeason}>
            <SelectTrigger className="w-40 bg-input border-border">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-card border-border">
              <SelectItem value="Season 1">Season 1</SelectItem>
              <SelectItem value="Season 2">Season 2</SelectItem>
              <SelectItem value="Season 3">Season 3</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Episodes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {episodes.slice(0, 9).map((episode) => (
            <div
              key={episode.number}
              className="group relative rounded-lg overflow-hidden bg-card border border-border hover:border-primary/50 transition-all cursor-pointer"
            >
              <div className="relative h-40 overflow-hidden">
                <Image
                  src={episode.image || "/placeholder.svg"}
                  alt={`Episode ${episode.number}`}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                <div className="absolute bottom-2 left-2 bg-primary/90 px-3 py-1 rounded-full text-sm font-semibold">
                  Episode {episode.number}
                </div>
              </div>
              <div className="p-3">
                <p className="font-semibold line-clamp-1">{episode.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
