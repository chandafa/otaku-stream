"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Star, Play, Trash2 } from "lucide-react"

interface Anime {
  id: string
  title: string
  image: string
  rating: number
  episodes?: number
  synopsis?: string
  status?: string
}

interface AnimeGridProps {
  anime: Anime[]
  onRemove?: (id: string) => void
}

export function AnimeGrid({ anime, onRemove }: AnimeGridProps) {
  return (
    <div className="grid grid-cols-2 gap-4 md:gap-6">
      {anime.map((item) => (
        <div key={item.id} className="anime-card group">
          {/* Image Container */}
          <div className="relative aspect-[3/4] overflow-hidden rounded-lg mb-3">
            <Image
              src={item.image || "/placeholder.svg"}
              alt={item.title}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-300"
            />

            {/* Overlay on Hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

            {/* Action Buttons */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity gap-2">
              <Link href={`/watch/${item.id}/1`}>
                <Button
                  size="icon"
                  className="rounded-full bg-primary hover:bg-primary/90"
                  style={{ boxShadow: "0 0 20px rgba(34, 197, 94, 0.5)" }}
                >
                  <Play className="h-5 w-5" />
                </Button>
              </Link>
              {onRemove && (
                <Button
                  size="icon"
                  variant="outline"
                  className="rounded-full border-destructive/50 hover:bg-destructive/10 bg-transparent"
                  onClick={() => onRemove(item.id)}
                >
                  <Trash2 className="h-5 w-5 text-destructive" />
                </Button>
              )}
            </div>

            {/* Rating Badge */}
            <div className="absolute top-2 right-2 flex items-center gap-1 bg-background/80 backdrop-blur px-2 py-1 rounded-full">
              <Star className="h-3 w-3 fill-primary text-primary" />
              <span className="text-xs font-semibold">{item.rating}</span>
            </div>
          </div>

          {/* Title */}
          <h3 className="font-semibold text-sm md:text-base group-hover:text-primary transition-colors line-clamp-2">
            {item.title}
          </h3>
        </div>
      ))}
    </div>
  )
}
