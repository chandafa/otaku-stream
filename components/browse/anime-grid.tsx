"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Star, Play } from "lucide-react"
import type { Anime } from "@/lib/anime-data"

interface AnimeGridProps {
  anime: Anime[]
  loading?: boolean
}

export function AnimeGrid({ anime, loading = false }: AnimeGridProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="group h-full flex flex-col rounded-lg overflow-hidden bg-card">
            <div className="relative w-full aspect-[2/3] overflow-hidden rounded-lg mb-3 md:mb-4 bg-muted animate-pulse" />
            <div className="space-y-2 flex-1 flex flex-col px-3 pb-3 md:px-4 md:pb-4">
              <div className="h-4 bg-muted rounded animate-pulse" />
              <div className="h-3 bg-muted rounded animate-pulse w-3/4" />
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (anime.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4">
        <div className="text-center">
          <h3 className="text-2xl font-semibold mb-2">No anime found</h3>
          <p className="text-muted-foreground">Try adjusting your filters or search query.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
      {anime.map((item) => (
        <Link key={item.id} href={`/anime/${item.id}`}>
          <div
            className="group h-full flex flex-col rounded-lg overflow-hidden bg-card transition-all duration-300 hover:scale-105 hover:shadow-lg"
            style={{ boxShadow: "var(--neon-glow-shadow, none)" }}
          >
            {/* Image Container */}
            <div className="relative w-full aspect-[2/3] overflow-hidden rounded-lg mb-3 md:mb-4">
              <Image
                src={item.image || "/placeholder.svg"}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-300"
                loading="lazy"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              {/* Play Button */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Button
                  size="icon"
                  className="rounded-full bg-primary hover:bg-primary/90 h-12 w-12 md:h-14 md:w-14 shadow-lg"
                  style={{ boxShadow: "0 0 20px rgba(168, 85, 247, 0.5), 0 0 40px rgba(168, 85, 247, 0.3)" }}
                >
                  <Play className="h-5 w-5 md:h-6 md:w-6" />
                </Button>
              </div>

              {/* Rating Badge */}
              <div className="absolute top-2 right-2 md:top-3 md:right-3 flex items-center gap-1 bg-background/80 backdrop-blur px-2 md:px-3 py-1 rounded-full">
                <Star className="h-3 w-3 md:h-4 md:w-4 fill-primary text-primary" />
                <span className="text-xs md:text-sm font-semibold">{item.rating}</span>
              </div>
            </div>

            {/* Info */}
            <div className="space-y-1 md:space-y-2 flex-1 flex flex-col px-3 pb-3 md:px-4 md:pb-4">
              <h3 className="font-semibold text-sm md:text-lg group-hover:text-primary transition-colors line-clamp-2">
                {item.title}
              </h3>
              <p className="text-xs md:text-sm text-muted-foreground line-clamp-2 hidden md:block">{item.synopsis}</p>

              {/* Genres */}
              <div className="flex gap-1 flex-wrap pt-1 md:pt-2">
                {item.genre.slice(0, 2).map((g) => (
                  <span
                    key={g}
                    className="text-xs px-1.5 md:px-2 py-0.5 md:py-1 rounded-full bg-muted text-muted-foreground"
                  >
                    {g}
                  </span>
                ))}
              </div>

              {/* Meta */}
              <div className="flex items-center justify-between pt-1 md:pt-2 text-xs md:text-sm mt-auto">
                <span className="text-muted-foreground">{item.episodes} Eps</span>
                <span className="px-1.5 md:px-2 py-0.5 md:py-1 rounded-full bg-primary/20 text-primary">
                  {item.status === "ongoing" ? "Ongoing" : "Done"}
                </span>
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  )
}
